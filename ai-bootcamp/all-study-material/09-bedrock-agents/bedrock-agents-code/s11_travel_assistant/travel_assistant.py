"""
travel_assistant.py - Section 11: a multi-agent travel assistant on AgentCore Runtime.

The user asks: "Fancy restaurants in Austin and a pet-friendly Airbnb there?"
Three agents work together ("agents as tools" pattern):

    user --> travel_supervisor            (decides WHO should answer)
               |-- restaurant_agent       --> search_restaurants() --> restaurant.csv
               |-- accommodation_agent    --> search_hotels()      --> hotel.csv
                                          --> search_airbnbs()     --> airbnb.csv
                                                     (all CSV files live in YOUR S3 bucket)

This file runs INSIDE AWS (AgentCore Runtime). deploy_agentcore.py uploads it.
"""

import csv                      # reads CSV text row by row
import json                     # tools return their results as JSON text
import os                       # reads environment variables (S3_BUCKET)
from io import StringIO         # lets csv read a normal string as if it were a file

import boto3                                              # AWS SDK: we use it to read S3
from bedrock_agentcore.runtime import BedrockAgentCoreApp # the /ping + /invocations web server
from strands import Agent, tool
from strands.models import BedrockModel


# The web server AgentCore starts inside each microVM (same idea as Section 10).
app = BedrockAgentCoreApp()

# Name of the bucket that holds the 3 CSV files. deploy_agentcore.py passes it
# to AgentCore as an environment variable, so we never hard-code it here.
S3_BUCKET = os.environ["S3_BUCKET"]

# One S3 client, created once and reused by every tool call.
s3_client = boto3.client("s3")

# Without a model, Strands uses its default (today
# global.anthropic.claude-sonnet-4-6). We name it explicitly so you always know
# which model answers, and use the "us." profile so requests stay in US regions.
model = BedrockModel(model_id="us.anthropic.claude-sonnet-4-6")


def find_rows(s3_key, filters):
    """Return the rows of one CSV file in S3 that match ALL filters, as JSON text.

    s3_key  : which file to read, e.g. "restaurant.csv"
    filters : {column name: wanted value}, e.g. {"City": "Austin", "Fine Dining": "Yes"}
              An EMPTY value means "don't filter on this column".
    """
    # 1. Download the file. Body.read() gives bytes; decode turns them into text.
    response = s3_client.get_object(Bucket=S3_BUCKET, Key=s3_key)
    csv_text = response["Body"].read().decode("utf-8")

    # 2. DictReader uses the header line as keys, so each row becomes a dict:
    #    {"Restaurant Name": "The Velvet Spoon", "City": "Austin", "Fine Dining": "Yes"}
    rows = list(csv.DictReader(StringIO(csv_text)))

    # 3. Keep a row only if EVERY filter is satisfied.
    #    For each (column, value) pair:  "not value"  -> empty filter, always OK
    #                                    otherwise    -> compare, ignoring case and spaces
    #    all(...) is True only when every pair is OK.
    matches = []
    for row in rows:
        if all(
            not value
            or row[column].strip().lower() == value.strip().lower()
            for column, value in filters.items()
        ):
            matches.append(row)

    # 4. Agents read text, so return the list as JSON text. "[]" means no match.
    return json.dumps(matches, indent=2)


# ---------------------------------------------------------------------------
# Tools. @tool turns a normal function into something an agent can call.
# Strands sends the function NAME, the TYPE HINTS and the DOCSTRING to the model;
# that is all the model knows about the tool, so write them carefully.
# The dictionary keys below MUST match the CSV column names exactly.
# ---------------------------------------------------------------------------

@tool
def search_restaurants(city: str, fine_dining: str = "") -> str:
    """Find restaurants in the travel database.

    Args:
        city: City to search in, name only (for example "Austin", not "Austin, TX").
        fine_dining: Optional preference. Use "Yes" or "No".

    Returns:
        Restaurants that match the requested city and fine-dining preference.
    """
    return find_rows("restaurant.csv", {"City": city, "Fine Dining": fine_dining})


@tool
def search_hotels(location: str) -> str:
    """Find hotels in the travel database.

    Args:
        location: City to search in, name only (for example "Phoenix").

    Returns:
        Hotels that match the requested location.
    """
    return find_rows("hotel.csv", {"Location": location})


@tool
def search_airbnbs(location: str, pets: str = "", pool: str = "", sauna: str = "") -> str:
    """Find Airbnbs in the travel database.

    Args:
        location: City to search in, name only (for example "New York").
        pets: Optional pet-friendly preference. Use "Yes" or "No".
        pool: Optional pool preference. Use "Yes" or "No".
        sauna: Optional sauna preference. Use "Yes" or "No".

    Returns:
        Airbnbs that match the requested location and preferences.
    """
    return find_rows(
        "airbnb.csv",
        {"Location": location, "Pets": pets, "Pool": pool, "Sauna": sauna},
    )


# ---------------------------------------------------------------------------
# Specialist agents. Each has its own instructions and only its own tools.
#   name        -> becomes the TOOL NAME the supervisor sees
#   description -> tells the supervisor WHEN to call this agent
# ---------------------------------------------------------------------------

restaurant_agent = Agent(
    name="restaurant_agent",
    description="Finds restaurants by city and fine-dining preference.",
    model=model,
    system_prompt="""
You are the restaurant specialist.
Use search_restaurants for every restaurant request.
Only recommend restaurants returned by the tool.
If there are no matches, say that the database has no matching restaurant.
""",
    tools=[search_restaurants],
)

accommodation_agent = Agent(
    name="accommodation_agent",
    description="Finds hotels and Airbnbs by location and accommodation preferences.",
    model=model,
    system_prompt="""
You are the accommodation specialist.
Use search_hotels for hotel requests and search_airbnbs for Airbnb requests.
If the user asks for both, call both tools.
Only recommend accommodations returned by the tools.
If there are no matches, say that the database has no matching accommodation.
""",
    tools=[search_hotels, search_airbnbs],
)

# The supervisor's "tools" are the two agents above: Agents as Tools.
supervisor_agent = Agent(
    name="travel_supervisor",
    model=model,
    system_prompt="""
You are a travel supervisor coordinating specialist agents.

- Use restaurant_agent for restaurant and dining requests.
- Use accommodation_agent for hotel and Airbnb requests.
- If a request needs both dining and accommodation, call both specialists.
- Combine their results into one concise answer.
- Never invent a listing that a specialist did not return.
""",
    tools=[restaurant_agent, accommodation_agent],
)


@app.entrypoint
def invoke(payload):
    """AgentCore calls this for every request. payload = the JSON the caller sent."""
    user_request = payload.get("prompt", "")

    # Guard: refuse empty or non-text prompts instead of crashing.
    if not isinstance(user_request, str) or not user_request.strip():
        return {"response": "Please provide a non-empty prompt."}

    result = supervisor_agent(user_request.strip())   # the whole multi-agent run
    return {"response": str(result)}                  # str(result) = the final answer text


if __name__ == "__main__":
    app.run()
