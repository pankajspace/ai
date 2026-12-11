/* ==========================================================================
   01-ai-basics — Interactive Animated Demo Walkthrough Data
   Covers: 1) Travel Guide (OpenAI GPT-4o mini)  2) Joke Generator (Groq LPU)
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "01-ai-basics",
    icon: "🧠",
    title: "AI Basics",
    tagline: "Direct OpenAI (GPT-4o mini) and Groq LPU (LLaMA 3.3 70B) chat completions with system personas",
    docLink: {
        href: "theory/llms-prompting.html",
        label: "📖 Theory Guide: LLMs & Prompting",
    },
    demos: [
        {
            id: "travel-guide",
            number: "01",
            title: "✈️ Travel Guide",
            concept:
                "Direct OpenAI Chat Completions (gpt-4o-mini) pairing a witty system persona with a dynamic user city prompt and Pydantic request/response schemas.",
            endpoint: "POST /api/travel",
            explainerHref: "explanation/travel-guide.html",
            actionLabel: "Suggest Activity",
            busyLabel: "Querying OpenAI gpt-4o-mini…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "City + Quick Pick" },
                { kind: "2. Gateway", name: "Flask /api/travel", sub: "Validate + 30/hr Limit" },
                { kind: "3. Prompt", name: "Message Array", sub: "system + user roles" },
                { kind: "4. LLM API", name: "OpenAI GPT-4o mini", sub: "15s timeout HTTPS" },
                { kind: "5. Output", name: "JSON Envelope", sub: "choices[0].message" },
            ],
            scenarios: [
                {
                    label: "Bangalore",
                    chipLabel: "Bangalore",
                    fields: [{ label: "Destination City", value: "Bangalore" }],
                    metrics: [
                        { k: "Provider", v: "OpenAI API" },
                        { k: "Model", v: "gpt-4o-mini" },
                        { k: "Latency", v: "580 ms" },
                        { k: "Token Usage", v: "22 in / 46 out" },
                    ],
                    output:
                        "✈️ Activity suggestion for Bangalore:\n\nGrab a crispy masala dosa and filter coffee at a legendary Cubbon Park-side darshini at 8 AM—because in Bangalore, the morning breeze beats the Silk Board traffic by at least three hours!",
                    steps: [
                        {
                            title: "Select Destination City in UI",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · city = 'Bangalore'",
                            narrative:
                                "The user enters <code>Bangalore</code> (or clicks the <strong>Bangalore</strong> quick-pick chip). Client-side validation enables the <strong>Suggest Activity</strong> button.",
                            payload: `// Browser input state (src/js/main.js)
{
  "inputId": "travelInput",
  "city": "Bangalore",
  "buttonEnabled": true
}`,
                            desc: "User picks or types a city name in the browser card. The frontend trims whitespace and enables submission once a non-empty city is present.",
                        },
                        {
                            title: "POST JSON Request & Rate-Limit Check",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/travel…",
                            statusText: "Sending POST /api/travel and verifying sliding-window quota…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "HTTP POST · SQLite WAL Quota (1/30 hr)",
                            narrative:
                                "Browser sends <code>POST /api/travel</code>. Flask runs <code>enforce_rate_limit()</code> (30 POSTs/hr per IP in SQLite WAL) and validates that <code>city</code> is non-empty.",
                            payload: `POST /api/travel HTTP/1.1
Content-Type: application/json

{
  "city": "Bangalore"
}
# check_rate_limit(ip, max_requests=30, window=3600) -> ALLOWED (29 remaining)`,
                            desc: "Flask's <code>@bp.before_request</code> checks the SQLite sliding-window rate limiter before <code>travel_suggestion()</code> validates the JSON body.",
                        },
                        {
                            title: "Assemble Role-Tagged Chat Messages",
                            layer: "Prompt Builder",
                            uiState: "processing",
                            statusText: "Constructing system persona + user task message array…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "01_chat_openai.py · get_travel_suggestion()",
                            narrative:
                                "<code>get_travel_suggestion('Bangalore')</code> separates <strong>who the model is</strong> (<code>system</code> persona) from <strong>what the user wants</strong> (<code>user</code> instruction).",
                            payload: `client = OpenAI(timeout=15.0)
model = "gpt-4o-mini"
messages = [
  {"role": "system", "content": "You are a witty travel guide."},
  {"role": "user",   "content": "Suggest one thing to do in Bangalore."}
]`,
                            desc: "Separating <code>system</code> persona rules from the dynamic <code>user</code> city string keeps tone consistent across every city.",
                        },
                        {
                            title: "Stateless OpenAI GPT-4o mini Inference",
                            layer: "OpenAI SDK",
                            uiState: "processing",
                            statusText: "Awaiting stateless ChatCompletion from OpenAI gpt-4o-mini…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "HTTPS · api.openai.com/v1/chat/completions",
                            narrative:
                                "<code>client.chat.completions.create()</code> transmits the 2-message array over TLS with a strict <code>15.0s</code> network timeout and receives a structured <code>ChatCompletion</code> object.",
                            payload: `{
  "id": "chatcmpl-A9f2kLp01",
  "model": "gpt-4o-mini-2024-07-18",
  "choices": [{
    "index": 0,
    "finish_reason": "stop",
    "message": {
      "role": "assistant",
      "content": "Grab a crispy masala dosa and filter coffee at a legendary Cubbon Park-side darshini at 8 AM—because in Bangalore, the morning breeze beats the Silk Board traffic by at least three hours!"
    }
  }],
  "usage": { "prompt_tokens": 22, "completion_tokens": 46, "total_tokens": 68 }
}`,
                            desc: "OpenAI performs stateless next-token generation conditioned on both messages and returns candidate <code>choices</code> plus token accounting.",
                        },
                        {
                            title: "Extract Reply & Render in Demo Card",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #travelResult",
                            narrative:
                                "Python safely unwraps <code>response.choices[0].message.content or \"\"</code>, Flask returns HTTP <code>200</code> JSON, and the UI displays the recommendation.",
                            payload: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "city": "Bangalore",
  "suggestion": "Grab a crispy masala dosa and filter coffee at a legendary Cubbon Park-side darshini at 8 AM—because in Bangalore, the morning breeze beats the Silk Board traffic by at least three hours!"
}`,
                            desc: "The backend unwraps <code>choices[0].message.content</code> with a safe empty-string fallback and updates the browser result panel.",
                        },
                    ],
                },
                {
                    label: "Tokyo",
                    chipLabel: "Tokyo",
                    fields: [{ label: "Destination City", value: "Tokyo" }],
                    metrics: [
                        { k: "Provider", v: "OpenAI API" },
                        { k: "Model", v: "gpt-4o-mini" },
                        { k: "Latency", v: "610 ms" },
                        { k: "Token Usage", v: "21 in / 48 out" },
                    ],
                    output:
                        "✈️ Activity suggestion for Tokyo:\n\nDuck into a 6-seat yakitori alley stall in Shinjuku's Omoide Yokocho at dusk, where smoky charcoal skewers and salaryman banter pack more flavor per square meter than anywhere else on Earth.",
                    steps: [
                        {
                            title: "Switch Preset Chip to Tokyo",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · city = 'Tokyo'",
                            narrative:
                                "Clicking the <strong>Tokyo</strong> quick-pick chip updates <code>#travelInput</code> and highlights the active preset.",
                            payload: `{ "city": "Tokyo", "presetChip": "Tokyo" }`,
                            desc: "Preset chip updates the input field immediately without touching the backend.",
                        },
                        {
                            title: "POST /api/travel to Flask",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/travel…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "HTTP POST · Validated",
                            narrative:
                                "Flask validates the JSON payload and confirms the client IP is within the 30-requests/hour sliding window.",
                            payload: `POST /api/travel -> { "city": "Tokyo" }`,
                            desc: "Boundary validation ensures blank inputs return HTTP 400 before any paid LLM call is made.",
                        },
                        {
                            title: "Inject 'Tokyo' into Prompt Template",
                            layer: "Prompt Builder",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Same system persona, new user variable",
                            narrative:
                                "Notice the <code>system</code> persona stays identical while only the <code>user</code> string interpolates <code>Tokyo</code>.",
                            payload: `messages = [
  {"role": "system", "content": "You are a witty travel guide."},
  {"role": "user",   "content": "Suggest one thing to do in Tokyo."}
]`,
                            desc: "Stateless prompt design reuses the exact same behavioral guardrail across any city input.",
                        },
                        {
                            title: "OpenAI Chat Completions Call",
                            layer: "OpenAI SDK",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "gpt-4o-mini · 610 ms",
                            narrative:
                                "Because Chat Completions is stateless, OpenAI has zero memory of the earlier Bangalore query and treats Tokyo as a fresh single-turn request.",
                            payload: `{
  "model": "gpt-4o-mini",
  "finish_reason": "stop",
  "usage": { "prompt_tokens": 21, "completion_tokens": 48 }
}`,
                            desc: "Every HTTP request is independent—no session state is retained on OpenAI's servers.",
                        },
                        {
                            title: "Render Tokyo Travel Activity",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "Flask serializes the Tokyo recommendation and the browser updates <code>#travelResult</code>.",
                            payload: `{
  "city": "Tokyo",
  "suggestion": "Duck into a 6-seat yakitori alley stall in Shinjuku's Omoide Yokocho at dusk..."
}`,
                            desc: "Frontend renders the formatted city recommendation cleanly.",
                        },
                    ],
                },
                {
                    label: "Paris",
                    chipLabel: "Paris",
                    fields: [{ label: "Destination City", value: "Paris" }],
                    metrics: [
                        { k: "Provider", v: "OpenAI API" },
                        { k: "Model", v: "gpt-4o-mini" },
                        { k: "Latency", v: "545 ms" },
                        { k: "Token Usage", v: "21 in / 44 out" },
                    ],
                    output:
                        "✈️ Activity suggestion for Paris:\n\nSkip the two-hour Louvre selfie queue and picnic along Canal Saint-Martin with a warm butter croissant—where even the pigeons judge your pastry flaking technique.",
                    steps: [
                        {
                            title: "Select Paris Preset",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · city = 'Paris'",
                            narrative: "User selects <strong>Paris</strong> in the Travel Guide card.",
                            payload: `{ "city": "Paris" }`,
                            desc: "Frontend prepares the Paris query payload.",
                        },
                        {
                            title: "Flask Route & Quota Verification",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/travel",
                            narrative: "Flask validates <code>city='Paris'</code> and logs the request timestamp in SQLite.",
                            payload: `POST /api/travel -> { "city": "Paris" }`,
                            desc: "Rate-limit and input validation pass.",
                        },
                        {
                            title: "Construct 2-Message Array",
                            layer: "Prompt Builder",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "system + user roles",
                            narrative: "Pairs the witty travel guide persona with <code>Suggest one thing to do in Paris.</code>",
                            payload: `[
  {"role": "system", "content": "You are a witty travel guide."},
  {"role": "user",   "content": "Suggest one thing to do in Paris."}
]`,
                            desc: "Role-tagged message array ready for OpenAI.",
                        },
                        {
                            title: "GPT-4o mini Completion",
                            layer: "OpenAI SDK",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "545 ms inference",
                            narrative: "<code>gpt-4o-mini</code> generates a concise, witty Paris activity suggestion.",
                            payload: `response.choices[0].finish_reason == "stop"`,
                            desc: "Low-cost frontier model completes in ~0.55s.",
                        },
                        {
                            title: "Return & Display Suggestion",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Result rendered inside the Travel Guide card.",
                            payload: `{ "city": "Paris", "suggestion": "Skip the two-hour Louvre selfie queue..." }`,
                            desc: "Final response displayed to the user.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/01_chat_openai.py",
            code: `from openai import OpenAI
import os

def get_travel_suggestion(city: str = "Bangalore") -> str:
    # 1. Initialize OpenAI client with explicit 15s network timeout
    client = OpenAI(timeout=15.0)
    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

    # 2. Separate behavioral persona (system) from user task input (user)
    messages = [
        {"role": "system", "content": "You are a witty travel guide."},
        {"role": "user", "content": f"Suggest one thing to do in {city}."},
    ]

    # 3. Execute stateless Chat Completion and unwrap reply text
    response = client.chat.completions.create(model=model, messages=messages)
    return response.choices[0].message.content or ""`,
            takeaways: [
                "<strong>System vs User Separation:</strong> Placing persona rules in the <code>system</code> role keeps model tone consistent across arbitrary user inputs.",
                "<strong>Stateless API Contract:</strong> Each <code>chat.completions.create()</code> call is independent; no prior city history leaks across requests.",
                "<strong>Production Timeouts:</strong> Always pass <code>timeout=15.0</code> to <code>OpenAI()</code> so upstream network stalls never hang web worker threads.",
            ],
        },
        {
            id: "joke-generator",
            number: "02",
            title: "😂 Joke Generator",
            concept:
                "Ultra-low-latency Groq LPU inference (llama-3.3-70b-versatile) by pointing the standard OpenAI Python SDK at Groq's OpenAI-compatible base_url.",
            endpoint: "POST /api/joke",
            explainerHref: "explanation/joke-generator.html",
            actionLabel: "Generate Joke",
            busyLabel: "Running LLaMA 3.3 70B on Groq LPU…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "Topic input" },
                { kind: "2. Gateway", name: "Flask /api/joke", sub: "Validate + Quota" },
                { kind: "3. SDK Swap", name: "OpenAI Client", sub: "base_url = api.groq.com" },
                { kind: "4. LPU API", name: "Groq LLaMA 3.3 70B", sub: "~500+ tok/s LPU" },
                { kind: "5. Output", name: "JSON Joke", sub: "choices[0].message" },
            ],
            scenarios: [
                {
                    label: "Artificial Intelligence",
                    chipLabel: "AI",
                    fields: [{ label: "Joke Topic", value: "Artificial Intelligence" }],
                    metrics: [
                        { k: "Provider", v: "Groq Cloud LPU" },
                        { k: "Model", v: "llama-3.3-70b-versatile" },
                        { k: "Latency", v: "190 ms" },
                        { k: "Throughput", v: "~540 tok/s" },
                    ],
                    output:
                        "😂 Joke about Artificial Intelligence:\n\nWhy did the neural network go to therapy?\n\nBecause it had way too many hidden layers and couldn't stop overfitting on past mistakes!",
                    steps: [
                        {
                            title: "Choose Joke Topic in UI",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · topic = 'Artificial Intelligence'",
                            narrative:
                                "User selects the <strong>AI</strong> preset chip (<code>Artificial Intelligence</code>) and clicks <strong>Generate Joke</strong>.",
                            payload: `{ "topic": "Artificial Intelligence" }`,
                            desc: "Frontend captures the topic string and enables the Generate Joke button.",
                        },
                        {
                            title: "POST /api/joke to Flask",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/joke…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "HTTP POST · Validated",
                            narrative:
                                "Flask verifies the IP rate limit and dispatches <code>get_groq_joke('Artificial Intelligence')</code> in <code>02_chat_groq.py</code>.",
                            payload: `POST /api/joke HTTP/1.1
{ "topic": "Artificial Intelligence" }`,
                            desc: "Flask route validates the topic and invokes the Groq service module.",
                        },
                        {
                            title: "Re-target OpenAI SDK via base_url",
                            layer: "SDK Adapter",
                            uiState: "processing",
                            statusText: "Pointing OpenAI SDK at https://api.groq.com/openai/v1…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Zero new SDK dependencies!",
                            narrative:
                                "Instead of installing a proprietary SDK, we instantiate <code>OpenAI(api_key=GROQ_API_KEY, base_url='https://api.groq.com/openai/v1')</code>—reusing the exact same client interface!",
                            payload: `client = OpenAI(
  api_key=os.getenv("GROQ_API_KEY"),
  base_url="https://api.groq.com/openai/v1",
  timeout=15.0
)
model = "llama-3.3-70b-versatile"`,
                            desc: "Because Groq implements the OpenAI REST specification, swapping providers requires changing only <code>api_key</code>, <code>base_url</code>, and <code>model</code>.",
                        },
                        {
                            title: "High-Speed LPU Inference (LLaMA 3.3 70B)",
                            layer: "Groq LPU",
                            uiState: "processing",
                            statusText: "Streaming tokens from deterministic SRAM on Groq LPU…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "190 ms total round-trip",
                            narrative:
                                "Groq's Language Processing Unit (LPU) runs the 70-billion-parameter open-weights LLaMA 3.3 model in ~190 ms using high-bandwidth on-chip SRAM.",
                            payload: `{
  "model": "llama-3.3-70b-versatile",
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "Why did the neural network go to therapy?\\n\\nBecause it had way too many hidden layers and couldn't stop overfitting on past mistakes!"
    }
  }],
  "x_groq": { "queue_time": 0.012, "completion_time": 0.071 }
}`,
                            desc: "Groq returns an OpenAI-compatible <code>ChatCompletion</code> JSON payload at ~500+ tokens/sec.",
                        },
                        {
                            title: "Unwrap & Display Joke",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #jokeResult",
                            narrative:
                                "The exact same <code>response.choices[0].message.content</code> accessor extracts the joke and renders it in the UI.",
                            payload: `{
  "topic": "Artificial Intelligence",
  "joke": "Why did the neural network go to therapy?..."
}`,
                            desc: "Identical response parsing works across both closed frontier models (OpenAI) and open-weights models (Groq).",
                        },
                    ],
                },
                {
                    label: "Docker Containers",
                    chipLabel: "Docker",
                    fields: [{ label: "Joke Topic", value: "Docker" }],
                    metrics: [
                        { k: "Provider", v: "Groq Cloud LPU" },
                        { k: "Model", v: "llama-3.3-70b-versatile" },
                        { k: "Latency", v: "175 ms" },
                        { k: "Throughput", v: "~560 tok/s" },
                    ],
                    output:
                        "😂 Joke about Docker:\n\nA developer's spouse asked them to clean up the messy garage.\n\nThey just sealed the door shut, slapped a label saying 'garage:latest' on it, and declared: 'It works on my driveway!'",
                    steps: [
                        {
                            title: "Select Docker Preset Chip",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "topic = 'Docker'",
                            narrative: "User clicks the <strong>Docker</strong> quick-pick chip in the Joke Generator card.",
                            payload: `{ "topic": "Docker" }`,
                            desc: "Preset populates the topic input.",
                        },
                        {
                            title: "POST /api/joke Request",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/joke",
                            narrative: "Flask validates the payload and invokes <code>get_groq_joke('Docker')</code>.",
                            payload: `POST /api/joke -> { "topic": "Docker" }`,
                            desc: "Request passes validation and quota guard.",
                        },
                        {
                            title: "Configure OpenAI SDK for Groq Endpoint",
                            layer: "SDK Adapter",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "base_url = https://api.groq.com/openai/v1",
                            narrative: "Builds the 2-message prompt with <code>You are a funny joke teller.</code> and <code>Tell me a joke about Docker.</code>",
                            payload: `messages = [
  {"role": "system", "content": "You are a funny joke teller."},
  {"role": "user",   "content": "Tell me a joke about Docker."}
]`,
                            desc: "OpenAI client routes HTTPS traffic to Groq's endpoint.",
                        },
                        {
                            title: "LLaMA 3.3 70B LPU Generation",
                            layer: "Groq LPU",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "175 ms round-trip",
                            narrative: "LLaMA 3.3 70B generates the container joke in under 200 milliseconds.",
                            payload: `x_groq: { "completion_tokens": 41, "completion_time": 0.068 }`,
                            desc: "Sub-200ms latency makes 70B open-weights models feel instantaneous in interactive UIs.",
                        },
                        {
                            title: "Render Docker Joke",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Joke rendered inside <code>#jokeResult</code>.",
                            payload: `{ "topic": "Docker", "joke": "A developer's spouse asked them..." }`,
                            desc: "Completed response displayed.",
                        },
                    ],
                },
                {
                    label: "Git Merge Conflicts",
                    chipLabel: "Git",
                    fields: [{ label: "Joke Topic", value: "Git Merge Conflicts" }],
                    metrics: [
                        { k: "Provider", v: "Groq Cloud LPU" },
                        { k: "Model", v: "llama-3.3-70b-versatile" },
                        { k: "Latency", v: "182 ms" },
                        { k: "Throughput", v: "~545 tok/s" },
                    ],
                    output:
                        "😂 Joke about Git Merge Conflicts:\n\n<<<<<<< HEAD\nI have a great Git joke.\n=======\nNo, MY Git joke is way better.\n>>>>>>> feature/comedy\n(Status: Nobody laughed, everyone ran git reset --hard.)",
                    steps: [
                        {
                            title: "Select Git Preset Chip",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "topic = 'Git Merge Conflicts'",
                            narrative: "User clicks the <strong>Git</strong> preset chip.",
                            payload: `{ "topic": "Git Merge Conflicts" }`,
                            desc: "Topic updated to Git Merge Conflicts.",
                        },
                        {
                            title: "Submit to Flask /api/joke",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/joke",
                            narrative: "Flask validates input and calls Groq service.",
                            payload: `POST /api/joke -> { "topic": "Git Merge Conflicts" }`,
                            desc: "Route dispatches to <code>02_chat_groq.py</code>.",
                        },
                        {
                            title: "OpenAI-Compatible Client Dispatch",
                            layer: "SDK Adapter",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "OpenAI(base_url=GROQ_BASE_URL)",
                            narrative: "Formats system and user messages for Groq's OpenAI-compatible API.",
                            payload: `{"role": "user", "content": "Tell me a joke about Git Merge Conflicts."}`,
                            desc: "Provider-agnostic client interface keeps code DRY.",
                        },
                        {
                            title: "Groq LLaMA 3.3 70B Inference",
                            layer: "Groq LPU",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "182 ms latency",
                            narrative: "LLaMA 3.3 70B produces a conflict-marker joke.",
                            payload: `finish_reason: "stop"`,
                            desc: "Ultra-fast LPU execution finishes.",
                        },
                        {
                            title: "Display Generated Joke",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Browser displays the formatted Git joke.",
                            payload: `{ "topic": "Git Merge Conflicts", "joke": "<<<<<<< HEAD..." }`,
                            desc: "Output panel displays the joke.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/02_chat_groq.py",
            code: `from openai import OpenAI
import os

def get_groq_joke(topic: str = "programming") -> str:
    # 1. Reuse the standard OpenAI SDK pointed at Groq's base_url
    client = OpenAI(
        api_key=os.getenv("GROQ_API_KEY"),
        base_url=os.getenv("GROQ_BASE_URL", "https://api.groq.com/openai/v1"),
        timeout=15.0,
    )
    model = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

    # 2. Build role-tagged system + user prompt messages
    messages = [
        {"role": "system", "content": "You are a funny joke teller."},
        {"role": "user", "content": f"Tell me a joke about {topic}."},
    ]

    # 3. Identical .chat.completions.create() call & response parsing!
    response = client.chat.completions.create(model=model, messages=messages)
    return response.choices[0].message.content or ""`,
            takeaways: [
                "<strong>Provider Portability via <code>base_url</code>:</strong> The OpenAI REST spec is an industry standard—swapping from GPT-4o mini to Groq LLaMA 3.3 70B requires zero new SDKs.",
                "<strong>LPU Latency Advantage:</strong> Custom inference hardware (Groq LPU) delivers 70B-parameter open-weights completions in ~180 ms (~500+ tok/s).",
                "<strong>Externalized Env Config:</strong> Keeping <code>GROQ_API_KEY</code>, <code>GROQ_BASE_URL</code>, and <code>GROQ_MODEL</code> in environment variables lets you switch models without code edits.",
            ],
        },
    ],
};
