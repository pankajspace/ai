"""
deploy_agentcore.py - Section 11: put travel_assistant.py on AgentCore Runtime.

Runs ON YOUR LAPTOP. In VS Code: open this file, then click the ▷ "Run Python File"
button (top right), or type in the terminal:   python deploy_agentcore.py

Before you run it:
  1. Create an S3 bucket and upload the 3 CSV files from the data/ folder.
  2. Paste that bucket's name into S3_BUCKET below.

What it does:
  configure() -> writes .bedrock_agentcore.yaml (all deployment settings)
  launch()    -> zips the code + packages, uploads the zip to S3, creates/updates
                 the agent in AgentCore Runtime (no Docker, no container)
  status()    -> asks AWS every 10 s until the agent is READY
  prints the Agent ARN -> you paste it into the Lambda function later
Run it again after any code change: the same agent gets a new VERSION.
"""

import os
import time
from pathlib import Path

# Which saved AWS login to use on your laptop (the profile from `aws configure sso`).
os.environ.setdefault("AWS_PROFILE", "bedrock-course")
os.environ.setdefault("AWS_REGION", "us-west-2")

from bedrock_agentcore_starter_toolkit import Runtime
from boto3.session import Session

# PASTE your bucket name here (S3 console > Buckets > Name column).
S3_BUCKET = "travel-assistant-course-PASTE-YOUR-SUFFIX"

# The toolkit looks for travel_assistant.py and requirements.txt in the CURRENT
# folder, so we move into the folder this script lives in, wherever you run it from.
os.chdir(Path(__file__).resolve().parent)

# Region from your profile; us-west-2 (Oregon) if none is set.
region = Session().region_name or "us-west-2"

agentcore_runtime = Runtime()

agentcore_runtime.configure(
    entrypoint="travel_assistant.py",      # the file with @app.entrypoint
    auto_create_execution_role=True,       # IAM role the agent uses inside AWS (Bedrock + logs, NOT S3!)
    auto_create_s3=True,                   # a toolkit bucket for the code zip (not your CSV bucket)
    requirements_file="requirements.txt",  # packages to install for the agent
    region=region,
    agent_name="travel_assistant_course",  # the name you see in the console (letters, digits and _ only)
    deployment_type="direct_code_deploy",  # upload a zip of the code; Section 10 used a container
    runtime_type="PYTHON_3_12",            # Python version AgentCore runs the code with
)

launch_result = agentcore_runtime.launch(
    auto_update_on_conflict=True,          # agent already exists? update it (new version)
    env_vars={"S3_BUCKET": S3_BUCKET},     # becomes os.environ["S3_BUCKET"] inside travel_assistant.py
)

status_response = agentcore_runtime.status()
status = status_response.endpoint["status"]

finished_statuses = {"READY", "CREATE_FAILED", "DELETE_FAILED", "UPDATE_FAILED"}

while status not in finished_statuses:
    time.sleep(10)
    status_response = agentcore_runtime.status()
    status = status_response.endpoint["status"]
    print(status)

if status != "READY":
    raise RuntimeError(f"AgentCore deployment finished with status: {status}")

print(f"Agent ARN: {launch_result.agent_arn}")
