/* ==========================================================================
   05-ai-aws-strands — Interactive Animated Demo Walkthrough Data
   Covers all 12 AWS Strands Agents & LangGraph Bedrock (Nova Lite) Patterns
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "05-ai-aws-strands",
    icon: "☁️",
    title: "AWS Strands Agents",
    tagline:
        "12 Amazon Bedrock (Nova Lite), LangGraph ReAct, prebuilt tools, stateful class, and async parallel agent patterns",
    docLink: {
        href: "theory/aws-strands.html",
        label: "📖 Theory Guide: AWS Strands & Bedrock Agents",
    },
    demos: [
        /* ==================================================================
           01. Hello World Agent
           ================================================================== */
        {
            id: "hello-world-agent",
            number: "01",
            title: "👋 Hello World Agent",
            concept:
                "Minimal single-turn Amazon Nova Lite agent invocation via the AWS Strands Agents SDK wrapping BedrockModel('amazon.nova-lite-v1:0') in an autonomous agentic loop.",
            endpoint: "POST /api/hello-world-agent",
            explainerHref: "explanation/hello-world-agent.html",
            actionLabel: "Run Hello Agent",
            busyLabel: "Invoking Strands Agent on Bedrock Nova Lite…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "#helloInput prompt" },
                { kind: "2. Gateway", name: "Flask Route", sub: "/api/hello-world-agent" },
                { kind: "3. SDK Loop", name: "Strands Agent", sub: "Agent(model=model)" },
                { kind: "4. Bedrock", name: "Nova Lite Converse", sub: "amazon.nova-lite-v1:0" },
                { kind: "5. Output", name: "AgentResult", sub: "stopReason: end_turn" },
            ],
            scenarios: [
                {
                    label: "Capabilities Check",
                    chipLabel: "What can you do?",
                    fields: [{ label: "Prompt", value: "Hello! What can you do?" }],
                    metrics: [
                        { k: "Framework", v: "AWS Strands SDK" },
                        { k: "Bedrock Model", v: "amazon.nova-lite-v1:0" },
                        { k: "Loop Turns", v: "1 (0 tool calls)" },
                        { k: "Latency", v: "490 ms" },
                    ],
                    output:
                        "Hello! I'm an AI assistant running on Amazon Nova Lite via the AWS Strands Agents SDK.\n\nRight now I'm configured as a zero-tool conversational agent—I can answer questions, summarize concepts, draft code, and reason step by step. Attach @tool functions and I'll autonomously plan and execute actions too!",
                    steps: [
                        {
                            title: "Enter Prompt in Hello World Card",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #helloInput",
                            narrative:
                                "The user enters <code>Hello! What can you do?</code> in the first demo card. Clicking <strong>Run Hello Agent</strong> prepares a JSON payload for the Flask API.",
                            payload: `// Browser input state (src/js/main.js)
{
  "inputId": "helloInput",
  "prompt": "Hello! What can you do?"
}`,
                            desc: "The browser trims whitespace from <code>#helloInput</code> and verifies the prompt is non-empty before dispatching the HTTP request.",
                        },
                        {
                            title: "POST /api/hello-world-agent & Rate Limit",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/hello-world-agent…",
                            statusText: "Checking SQLite WAL 30 req/hr rate limit and routing prompt…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py · enforce_rate_limit()",
                            narrative:
                                "Flask's <code>@bp.before_request</code> verifies the IP quota (30 POSTs/hour) and passes <code>prompt</code> into <code>s_hello.run_hello_world_agent(prompt)</code>.",
                            payload: `POST /api/hello-world-agent HTTP/1.1
Content-Type: application/json

{
  "prompt": "Hello! What can you do?"
}
# SQLite WAL check_rate_limit(max_requests=30, window_seconds=3600) -> ALLOWED`,
                            desc: "Centralized rate limiting protects downstream Amazon Bedrock quota before any foundation model tokens are consumed.",
                        },
                        {
                            title: "Instantiate Strands Agent & BedrockModel",
                            layer: "Strands SDK",
                            uiState: "processing",
                            statusText: "Wrapping BedrockModel('amazon.nova-lite-v1:0') in Strands Agent…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "01_hello_world_agent.py · Agent(model=model)",
                            narrative:
                                "Strands binds <code>BedrockModel(model_id='amazon.nova-lite-v1:0')</code> inside <code>Agent(model=model)</code> and enters the callable loop <code>agent(prompt)</code> with an empty tool registry.",
                            payload: `model_id = os.getenv("BEDROCK_NOVA_LITE", "amazon.nova-lite-v1:0")
model = BedrockModel(model_id=model_id)
agent = Agent(model=model)  # tools=[] (zero-tool baseline)
# Appends {"role": "user", "content": [{"text": "Hello! What can you do?"}]}`,
                            desc: "Even without tools, <code>Agent</code> manages conversation history format, AWS SigV4 signing via <code>boto3</code>, and Bedrock Converse message envelopes.",
                        },
                        {
                            title: "Amazon Bedrock Converse API Inference",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Streaming Converse response from amazon.nova-lite-v1:0…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "bedrock-runtime · us-east-1 · Converse",
                            narrative:
                                "Strands invokes Amazon Bedrock's unified <code>Converse</code> API. Nova Lite generates an assistant message with <code>stopReason: \"end_turn\"</code> (no <code>toolUse</code> blocks requested).",
                            payload: `{
  "output": {
    "message": {
      "role": "assistant",
      "content": [{
        "text": "Hello! I'm an AI assistant running on Amazon Nova Lite via the AWS Strands Agents SDK..."
      }]
    }
  },
  "stopReason": "end_turn",
  "usage": { "inputTokens": 11, "outputTokens": 61, "totalTokens": 72 }
}`,
                            desc: "Because <code>stopReason</code> is <code>end_turn</code> rather than <code>tool_use</code>, the Strands agentic loop terminates cleanly after a single Bedrock round-trip.",
                        },
                        {
                            title: "Unwrap AgentResult & Render Reply",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #helloResult",
                            narrative:
                                "<code>str(response)</code> serializes the <code>AgentResult</code> assistant text, Flask returns HTTP <code>200</code> JSON with <code>response</code> and <code>result</code>, and the UI displays the answer.",
                            payload: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "prompt": "Hello! What can you do?",
  "response": "Hello! I'm an AI assistant running on Amazon Nova Lite via the AWS Strands Agents SDK...",
  "result": "Hello! I'm an AI assistant running on Amazon Nova Lite via the AWS Strands Agents SDK..."
}`,
                            desc: "Three lines of Strands SDK code establish the baseline agent loop that every subsequent tool-enabled demo extends.",
                        },
                    ],
                },
                {
                    label: "AI Agents Fun Fact",
                    chipLabel: "Fun fact",
                    fields: [{ label: "Prompt", value: "Hello! Tell me a fun fact about AI agents." }],
                    metrics: [
                        { k: "Framework", v: "AWS Strands SDK" },
                        { k: "Bedrock Model", v: "amazon.nova-lite-v1:0" },
                        { k: "Loop Turns", v: "1 (end_turn)" },
                        { k: "Tokens", v: "14 in / 54 out" },
                    ],
                    output:
                        "Fun fact: The 'ReAct' (Reason + Act) loop behind modern AI agents was inspired by how humans talk themselves through unfamiliar tasks—alternating silent inner reasoning thoughts with concrete external actions and observations!",
                    steps: [
                        {
                            title: "Select Default Fun-Fact Prompt",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "HelloWorldAgentRequest default",
                            narrative:
                                "User picks the fun-fact prompt matching <code>HelloWorldAgentRequest.prompt</code> in <code>01_hello_world_agent.py</code>.",
                            payload: `{ "prompt": "Hello! Tell me a fun fact about AI agents." }`,
                            desc: "Frontend prepares the new single-turn prompt without holding any client-side session history.",
                        },
                        {
                            title: "Dispatch Request to Flask Service",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/hello-world-agent…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/hello-world-agent",
                            narrative:
                                "Flask validates the JSON body and invokes <code>run_hello_world_agent()</code>.",
                            payload: `POST /api/hello-world-agent -> { "prompt": "Hello! Tell me a fun fact about AI agents." }`,
                            desc: "Empty prompts are rejected with HTTP 400 before instantiating the Strands agent.",
                        },
                        {
                            title: "Fresh Stateless Agent Instance",
                            layer: "Strands SDK",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "agent = Agent(model=model)",
                            narrative:
                                "Creating a fresh <code>Agent(model=model)</code> per HTTP request guarantees isolated <code>agent.messages</code> memory across concurrent web users.",
                            payload: `agent = Agent(model=model)
# agent.messages starts empty [] for this request`,
                            desc: "Per-request <code>Agent</code> instantiation prevents cross-user prompt leakage in multi-tenant web servers.",
                        },
                        {
                            title: "Nova Lite Single-Turn Generation",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "amazon.nova-lite-v1:0 · 465 ms",
                            narrative:
                                "Amazon Nova Lite synthesizes a concise fact about ReAct agents over AWS IAM-authenticated HTTPS.",
                            payload: `{
  "modelId": "amazon.nova-lite-v1:0",
  "stopReason": "end_turn",
  "usage": { "inputTokens": 14, "outputTokens": 54 }
}`,
                            desc: "Nova Lite delivers sub-second inference cost-effectively via IAM credentials instead of static third-party API keys.",
                        },
                        {
                            title: "Return Fun Fact to Demo UI",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "Flask serializes the response dictionary and updates <code>#helloResult</code>.",
                            payload: `{
  "prompt": "Hello! Tell me a fun fact about AI agents.",
  "response": "Fun fact: The 'ReAct' (Reason + Act) loop behind modern AI agents..."
}`,
                            desc: "Browser displays the completed Nova Lite output.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/01_hello_world_agent.py",
            code: `import os
from strands import Agent
from strands.models.bedrock import BedrockModel

# 1. Configure Amazon Nova Lite on Amazon Bedrock
model_id = os.getenv("BEDROCK_NOVA_LITE", os.getenv("BEDROCK_MODEL_ID", "amazon.nova-lite-v1:0"))
model = BedrockModel(model_id=model_id)

def run_hello_world_agent(prompt: str = "Hello! Tell me a fun fact about AI agents.") -> dict:
    # 2. Wrap the foundation model in a Strands Agent instance
    agent = Agent(model=model)

    # 3. Execute natural language prompt through the agentic loop
    response = agent(prompt)
    return {"prompt": prompt, "response": str(response)}`,
            takeaways: [
                "<strong>Model-Driven Loop Ready:</strong> <code>Agent(model=BedrockModel(...))</code> already runs the full Converse loop—adding tools later requires zero loop rewrite.",
                "<strong>AWS IAM Authentication:</strong> <code>BedrockModel</code> authenticates through standard <code>boto3</code> IAM roles/credentials rather than bespoke bearer tokens.",
                "<strong>Per-Request Isolation:</strong> Instantiating <code>Agent(model=model)</code> inside the handler ensures each HTTP caller gets a clean <code>agent.messages</code> buffer.",
            ],
        },

        /* ==================================================================
           02. LangGraph ReAct Agent
           ================================================================== */
        {
            id: "langgraph-agent",
            number: "02",
            title: "🕸️ LangGraph ReAct Agent",
            concept:
                "Explicit StateGraph ReAct cycle using LangGraph's create_react_agent with ChatBedrockConverse (Nova Lite) and a @tool greet(name) function.",
            endpoint: "POST /api/langgraph-agent",
            explainerHref: "explanation/langgraph-agent.html",
            actionLabel: "Run LangGraph",
            busyLabel: "Executing LangGraph StateGraph on Bedrock…",
            nodes: [
                { kind: "1. Input", name: "User Prompt", sub: "messages state list" },
                { kind: "2. Graph Node", name: "Agent Node", sub: "ChatBedrockConverse" },
                { kind: "3. Graph Node", name: "ToolNode", sub: "@tool greet(name)" },
                { kind: "4. Loop Back", name: "Observe & Reason", sub: "ToolMessage -> Agent" },
                { kind: "5. Output", name: "Final Reply", sub: "messages[-1].text + log" },
            ],
            scenarios: [
                {
                    label: "Greet Alice & Bob",
                    chipLabel: "Alice & Bob",
                    fields: [{ label: "Prompt", value: "Please greet Alice and Bob." }],
                    metrics: [
                        { k: "Orchestrator", v: "LangGraph StateGraph" },
                        { k: "Provider", v: "bedrock_converse" },
                        { k: "Tool Calls", v: "2 × greet(name)" },
                        { k: "Graph Hops", v: "agent → tools → agent" },
                    ],
                    output:
                        "I have greeted both Alice and Bob for you!\n\n• Alice: \"Hello, Alice! Welcome to the world of AI agents.\"\n• Bob: \"Hello, Bob! Welcome to the world of AI agents.\"\n\nObserved Tool Calls:\n1. greet -> Hello, Alice! Welcome to the world of AI agents.\n2. greet -> Hello, Bob! Welcome to the world of AI agents.",
                    steps: [
                        {
                            title: "Submit Multi-Person Greeting Prompt",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · 'Please greet Alice and Bob.'",
                            narrative:
                                "The prompt mentions <strong>two entities</strong> (<code>Alice</code> and <code>Bob</code>), allowing us to watch LangGraph's <code>StateGraph</code> route multiple tool calls through its explicit <code>tools</code> node.",
                            payload: `{
  "prompt": "Please greet Alice and Bob."
}`,
                            desc: "Contrasts Strands' implicit model-driven loop with LangGraph's explicit node-and-edge <code>StateGraph</code> execution.",
                        },
                        {
                            title: "Initialize Bedrock Converse & StateGraph",
                            layer: "LangGraph Init",
                            uiState: "submitting",
                            buttonText: "Invoking StateGraph…",
                            statusText: "Entering START -> agent node (ChatBedrockConverse)…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "create_react_agent(model=llm, tools=[greet])",
                            narrative:
                                "<code>_get_agent()</code> lazily initializes <code>init_chat_model('amazon.nova-lite-v1:0', model_provider='bedrock_converse')</code> and invokes the compiled ReAct graph with <code>HumanMessage</code>.",
                            payload: `llm = init_chat_model("amazon.nova-lite-v1:0", model_provider="bedrock_converse", region_name="us-east-1")
agent = create_react_agent(model=llm, tools=[greet])
# Turn 1 AIMessage emits 2 tool_calls:
tool_calls = [
  {"name": "greet", "args": {"name": "Alice"}, "id": "tooluse_01"},
  {"name": "greet", "args": {"name": "Bob"},   "id": "tooluse_02"}
]`,
                            desc: "The <code>agent</code> node inspects bound tool schemas and emits two structured <code>greet</code> tool calls, triggering the conditional edge to <code>tools</code>.",
                        },
                        {
                            title: "Execute @tool greet() Inside ToolNode",
                            layer: "ToolNode Execution",
                            uiState: "processing",
                            statusText: "ToolNode running greet('Alice') and greet('Bob')…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "greet('Alice'), greet('Bob')" },
                            meta: "LangGraph ToolNode · 2 ToolMessages appended",
                            narrative:
                                "LangGraph's conditional router sees non-empty <code>AIMessage.tool_calls</code> and transitions to <code>ToolNode</code>, executing <code>greet('Alice')</code> and <code>greet('Bob')</code>.",
                            payload: `# Appended to GraphState["messages"]:
ToolMessage(name="greet", tool_call_id="tooluse_01",
            content="Hello, Alice! Welcome to the world of AI agents."),
ToolMessage(name="greet", tool_call_id="tooluse_02",
            content="Hello, Bob! Welcome to the world of AI agents.")`,
                            desc: "Each Python return string is wrapped in a typed <code>ToolMessage</code> keyed by <code>tool_call_id</code> and appended to graph state.",
                        },
                        {
                            title: "Cycle Back to Agent Node for Synthesis",
                            layer: "ReAct Observation",
                            uiState: "processing",
                            statusText: "Routing ToolMessages back to ChatBedrockConverse…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Edge: tools -> agent -> END",
                            narrative:
                                "The directed edge routes state back to the <code>agent</code> node. Seeing both greetings satisfied, Nova Lite generates a final natural-language summary with zero new tool calls.",
                            payload: `# Turn 2 AIMessage:
{
  "type": "ai",
  "tool_calls": [],
  "content": "I have greeted both Alice and Bob for you! ..."
}
# Conditional edge sees tool_calls == [] -> routes to END`,
                            desc: "When the model emits no further <code>tool_calls</code>, LangGraph's conditional edge exits to <code>END</code>.",
                        },
                        {
                            title: "Extract Final Text & Tool Call Audit Log",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · tool_calls array included",
                            narrative:
                                "Python filters <code>[f\"{m.name} -> {m.content}\" for m in messages if m.type == \"tool\"]</code> alongside <code>messages[-1].text</code> and returns both to the browser.",
                            payload: `{
  "prompt": "Please greet Alice and Bob.",
  "response": "I have greeted both Alice and Bob for you!...",
  "tool_calls": [
    "greet -> Hello, Alice! Welcome to the world of AI agents.",
    "greet -> Hello, Bob! Welcome to the world of AI agents."
  ]
}`,
                            desc: "Inspecting <code>m.type == 'tool'</code> messages gives full observability into every intermediate ReAct action.",
                        },
                    ],
                },
                {
                    label: "Greet 3 Team Members",
                    chipLabel: "Priya, Dev & Maya",
                    fields: [{ label: "Prompt", value: "Say hello to Priya, Dev, and Maya." }],
                    metrics: [
                        { k: "Orchestrator", v: "LangGraph StateGraph" },
                        { k: "Bedrock Model", v: "amazon.nova-lite-v1:0" },
                        { k: "Tool Calls", v: "3 × greet(name)" },
                        { k: "Cached Graph", v: "_agent Singleton" },
                    ],
                    output:
                        "Everyone has been welcomed!\n\n• Hello, Priya! Welcome to the world of AI agents.\n• Hello, Dev! Welcome to the world of AI agents.\n• Hello, Maya! Welcome to the world of AI agents.",
                    steps: [
                        {
                            title: "Enter 3-Person Greeting Prompt",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "3 entities in natural language",
                            narrative:
                                "User enters <code>Say hello to Priya, Dev, and Maya.</code> without ever naming the <code>greet</code> function explicitly.",
                            payload: `{ "prompt": "Say hello to Priya, Dev, and Maya." }`,
                            desc: "The model maps informal phrasing ('Say hello to...') to the <code>greet</code> tool docstring.",
                        },
                        {
                            title: "Reuse Cached Compiled Graph (_agent)",
                            layer: "LangGraph Init",
                            uiState: "submitting",
                            buttonText: "Invoking cached _agent…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "_get_agent() -> cached StateGraph",
                            narrative:
                                "<code>_get_agent()</code> reuses the compiled <code>StateGraph</code> while passing a fresh <code>{\"messages\": [...]}</code> input dictionary.",
                            payload: `# Cached _agent reused; fresh state passed to invoke():
agent.invoke({"messages": [{"role": "user", "content": "Say hello to Priya, Dev, and Maya."}]})`,
                            desc: "Because LangGraph compiled graphs are stateless unless a checkpointer is attached, singleton reuse is safe and fast.",
                        },
                        {
                            title: "Dispatch 3 greet() Calls in ToolNode",
                            layer: "ToolNode Execution",
                            uiState: "processing",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "3 × greet(Priya, Dev, Maya)" },
                            meta: "3 ToolMessage observations",
                            narrative:
                                "Nova Lite emits 3 tool calls and <code>ToolNode</code> executes <code>greet</code> for <code>Priya</code>, <code>Dev</code>, and <code>Maya</code>.",
                            payload: `greet(name="Priya") -> "Hello, Priya! Welcome to the world of AI agents."
greet(name="Dev")   -> "Hello, Dev! Welcome to the world of AI agents."
greet(name="Maya")  -> "Hello, Maya! Welcome to the world of AI agents."`,
                            desc: "All three observations are appended to the message history before returning control to the model.",
                        },
                        {
                            title: "Observe Tool Outputs & Stop Loop",
                            layer: "ReAct Observation",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "stopReason: end_turn",
                            narrative:
                                "<code>ChatBedrockConverse</code> reads all three <code>ToolMessage</code> blocks and composes the final response.",
                            payload: `messages[-1].type == "ai"  # tool_calls == [] -> END`,
                            desc: "Graph exits cleanly once all three requested greetings are verified in state.",
                        },
                        {
                            title: "Return Response & 3-Entry Tool Log",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "Flask returns the final greeting summary along with all 3 recorded <code>tool_calls</code>.",
                            payload: `{
  "tool_calls": [
    "greet -> Hello, Priya! Welcome to the world of AI agents.",
    "greet -> Hello, Dev! Welcome to the world of AI agents.",
    "greet -> Hello, Maya! Welcome to the world of AI agents."
  ]
}`,
                            desc: "Frontend displays the synthesized welcome list.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/02_hello_world_langgraph.py",
            code: `from langchain.chat_models import init_chat_model
from langchain.tools import tool
from langgraph.prebuilt import create_react_agent

@tool
def greet(name: str) -> str:
    """Greet someone by name."""
    return f"Hello, {name}! Welcome to the world of AI agents."

def run_langgraph_agent(prompt: str = "Please greet Alice and Bob.") -> dict:
    llm = init_chat_model("amazon.nova-lite-v1:0", model_provider="bedrock_converse", region_name="us-east-1")
    agent = create_react_agent(model=llm, tools=[greet])

    # Invoke explicit ReAct StateGraph (agent -> tools -> agent -> END)
    response = agent.invoke({"messages": [{"role": "user", "content": prompt}]})
    messages = response["messages"]
    tool_calls = [f"{m.name} -> {m.content}" for m in messages if m.type == "tool"]
    return {"prompt": prompt, "response": messages[-1].text, "tool_calls": tool_calls}`,
            takeaways: [
                "<strong>Strands vs LangGraph:</strong> Strands optimizes for concise model-driven Python loops, while LangGraph models every transition as an explicit <code>StateGraph</code> node and conditional edge.",
                "<strong>Unified Bedrock Converse:</strong> Both frameworks call the exact same Amazon Bedrock <code>Converse</code> API (<code>amazon.nova-lite-v1:0</code>) underneath.",
                "<strong>Full Message Trace:</strong> LangGraph returns the complete <code>messages</code> state array (<code>HumanMessage</code>, <code>AIMessage</code>, <code>ToolMessage</code>) for deterministic auditing.",
            ],
        },

        /* ==================================================================
           03. Function-to-Tool Health Check
           ================================================================== */
        {
            id: "function-to-tool",
            number: "03",
            title: "⚙️ Function-to-Tool Health Check",
            concept:
                "Strands @tool decorator reflection converting check_server_status(server_url: str), its type hints, and its docstring into a Bedrock toolSpec schema for live HTTP probes.",
            endpoint: "POST /api/function-to-tool",
            explainerHref: "explanation/function-to-tool.html",
            actionLabel: "Run Health Tool",
            busyLabel: "Probing HTTP endpoint via @tool…",
            nodes: [
                { kind: "1. Client", name: "Health Question", sub: "Natural language + URL" },
                { kind: "2. Schema", name: "@tool Reflection", sub: "Signature + Docstring" },
                { kind: "3. Bedrock", name: "Nova Lite Plan", sub: "stopReason: tool_use" },
                { kind: "4. Python I/O", name: "requests.get()", sub: "5s timeout probe" },
                { kind: "5. Synthesis", name: "Diagnostic Reply", sub: "Status + tool_calls" },
            ],
            scenarios: [
                {
                    label: "Live Staging URL (HTTP 200)",
                    chipLabel: "httpbin.org (200 OK)",
                    fields: [
                        {
                            label: "Server Health Question",
                            value: "Is the staging server running? Check https://httpbin.org/get",
                        },
                    ],
                    metrics: [
                        { k: "Tool Invoked", v: "check_server_status" },
                        { k: "HTTP Probe", v: "200 OK (timeout=5s)" },
                        { k: "Bedrock Model", v: "amazon.nova-lite-v1:0" },
                        { k: "Converse Turns", v: "2 (tool_use → end_turn)" },
                    ],
                    output:
                        "Yes, the staging server at https://httpbin.org/get is up and responding normally (HTTP Status Code: 200).\n\nTool Call Trace:\n• check_server_status({'server_url': 'https://httpbin.org/get'})",
                    steps: [
                        {
                            title: "Ask Natural-Language Health Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #fnToolInput",
                            narrative:
                                "User asks <code>Is the staging server running? Check https://httpbin.org/get</code>. Foundation models cannot reach the network on their own—they need an external tool.",
                            payload: `{
  "question": "Is the staging server running? Check https://httpbin.org/get"
}`,
                            desc: "Without a tool, an LLM would have to refuse or hallucinate whether the URL is currently online.",
                        },
                        {
                            title: "Reflect @tool into Bedrock toolSpec JSON",
                            layer: "Schema Reflection",
                            uiState: "submitting",
                            buttonText: "Building toolSpec…",
                            statusText: "Introspecting @tool signature, type hints, and docstring…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "03_function_to_tool.py · @tool decorator",
                            narrative:
                                "Strands inspects three pieces of <code>check_server_status</code>: <strong>decorator</strong> (<code>@tool</code>), <strong>type hints</strong> (<code>server_url: str -&gt; str</code>), and <strong>Args docstring</strong> to build Bedrock's <code>toolConfig</code>.",
                            payload: `{
  "toolSpec": {
    "name": "check_server_status",
    "description": "Check if a server is responding by making an HTTP request.",
    "inputSchema": {
      "json": {
        "type": "object",
        "properties": {
          "server_url": { "type": "string", "description": "The URL of the server to check" }
        },
        "required": ["server_url"]
      }
    }
  }
}`,
                            desc: "The docstring is not just a developer comment—it is the manual Nova Lite reads to decide <em>when</em> and <em>how</em> to call the function.",
                        },
                        {
                            title: "Nova Lite Emits toolUse Block",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Nova Lite extracting server_url argument…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Turn 1 · stopReason = 'tool_use'",
                            narrative:
                                "Nova Lite matches the user's intent against the docstring, extracts <code>https://httpbin.org/get</code>, and pauses generation with <code>stopReason: \"tool_use\"</code>.",
                            payload: `{
  "stopReason": "tool_use",
  "output": {
    "message": {
      "role": "assistant",
      "content": [{
        "toolUse": {
          "toolUseId": "tooluse_9kP2",
          "name": "check_server_status",
          "input": { "server_url": "https://httpbin.org/get" }
        }
      }]
    }
  }
}`,
                            desc: "Bedrock never executes Python code itself; it returns a structured <code>toolUse</code> request for the Strands runtime to fulfill.",
                        },
                        {
                            title: "Execute Live requests.get(timeout=5)",
                            layer: "Python Tool Runtime",
                            uiState: "processing",
                            statusText: "Running requests.get('https://httpbin.org/get', timeout=5)…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "GET httpbin.org -> 200" },
                            meta: "HTTP GET · Status 200",
                            narrative:
                                "Strands invokes <code>check_server_status('https://httpbin.org/get')</code> locally. <code>requests.get(..., timeout=5)</code> receives HTTP <code>200</code> and returns a <code>toolResult</code> block.",
                            payload: `# Python execution result wrapped in Bedrock toolResult:
{
  "role": "user",
  "content": [{
    "toolResult": {
      "toolUseId": "tooluse_9kP2",
      "status": "success",
      "content": [{ "text": "Server is up. Status code: 200" }]
    }
  }]
}`,
                            desc: "The 5-second timeout prevents hung upstream servers from blocking the Flask worker indefinitely.",
                        },
                        {
                            title: "Synthesize Answer & Record toolUse History",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "Turn 2 · stopReason = 'end_turn'",
                            narrative:
                                "Nova Lite reads the <code>toolResult</code> and confirms the staging server is healthy. Python extracts <code>toolUse</code> blocks from <code>agent.messages</code> for UI transparency.",
                            payload: `{
  "question": "Is the staging server running? Check https://httpbin.org/get",
  "response": "Yes, the staging server at https://httpbin.org/get is up and responding normally (HTTP Status Code: 200).",
  "tool_calls": ["check_server_status({'server_url': 'https://httpbin.org/get'})"]
}`,
                            desc: "Inspecting <code>agent.messages</code> confirms the answer came from a live HTTP probe rather than model guesswork.",
                        },
                    ],
                },
                {
                    label: "Unreachable Host (Graceful Catch)",
                    chipLabel: "Unreachable Host",
                    fields: [
                        {
                            label: "Server Health Question",
                            value: "Check whether https://offline-staging.internal.invalid/healthz is responding",
                        },
                    ],
                    metrics: [
                        { k: "Tool Invoked", v: "check_server_status" },
                        { k: "Exception Caught", v: "RequestException" },
                        { k: "Agent Crash?", v: "No (Graceful String)" },
                        { k: "Timeout Guard", v: "5.0 seconds" },
                    ],
                    output:
                        "The server at https://offline-staging.internal.invalid/healthz appears to be down or unreachable. Please verify DNS settings, firewall rules, or service health.\n\nTool Call Trace:\n• check_server_status({'server_url': 'https://offline-staging.internal.invalid/healthz'})",
                    steps: [
                        {
                            title: "Query Offline Internal Endpoint",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Offline domain probe",
                            narrative:
                                "User tests failure resilience by asking the agent to check an unreachable host <code>https://offline-staging.internal.invalid/healthz</code>.",
                            payload: `{ "question": "Check whether https://offline-staging.internal.invalid/healthz is responding" }`,
                            desc: "Production tools must handle network failures cleanly instead of raising uncaught Python tracebacks.",
                        },
                        {
                            title: "Expose check_server_status Schema",
                            layer: "Schema Reflection",
                            uiState: "submitting",
                            buttonText: "POST /api/function-to-tool…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "toolSpec registered",
                            narrative:
                                "Flask validates the question and initializes <code>Agent(model=BedrockModel(model_id), tools=[check_server_status])</code>.",
                            payload: `tools = [check_server_status]  # reflected inputSchema requires server_url: str`,
                            desc: "Type annotations tell Nova Lite to pass a plain URL string rather than a nested object.",
                        },
                        {
                            title: "Model Selects Health-Check Tool",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "toolUse emitted",
                            narrative:
                                "Nova Lite extracts the target URL and requests <code>check_server_status</code>.",
                            payload: `toolUse = {
  "name": "check_server_status",
  "input": { "server_url": "https://offline-staging.internal.invalid/healthz" }
}`,
                            desc: "Intent matching works identically regardless of whether the user says 'Is X running?' or 'Check whether X is responding'.",
                        },
                        {
                            title: "Catch RequestException & Return Diagnostic Text",
                            layer: "Python Tool Runtime",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "Caught RequestException" },
                            meta: "except requests.exceptions.RequestException",
                            narrative:
                                "<code>requests.get()</code> raises <code>ConnectionError</code> (a subclass of <code>RequestException</code>). The <code>except</code> block catches it and returns <code>\"Server is down or unreachable\"</code>.",
                            payload: `try:
    response = requests.get(server_url, timeout=5)
except requests.exceptions.RequestException:
    return "Server is down or unreachable"  # Returned cleanly as toolResult!`,
                            desc: "Returning a diagnostic string lets the LLM reason about the outage instead of aborting the HTTP 500 request.",
                        },
                        {
                            title: "Report Outage Cleanly to User",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Outage explained",
                            narrative:
                                "Nova Lite reads <code>Server is down or unreachable</code> and reports a helpful status summary to the UI.",
                            payload: `{
  "response": "The server at https://offline-staging.internal.invalid/healthz appears to be down or unreachable...",
  "tool_calls": ["check_server_status({'server_url': 'https://offline-staging.internal.invalid/healthz'})"]
}`,
                            desc: "Graceful error strings inside tools turn runtime exceptions into actionable agent responses.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/03_function_to_tool.py",
            code: `import requests
from strands import Agent, tool
from strands.models.bedrock import BedrockModel

@tool                                              # 1. Decorator exposes function to agent
def check_server_status(server_url: str) -> str:   # 2. Type hints define JSON schema types
    """Check if a server is responding by making an HTTP request.

    Args:
        server_url: The URL of the server to check
    """                                            # 3. Docstring teaches LLM when to call it
    try:
        response = requests.get(server_url, timeout=5)
        return f"Server is up. Status code: {response.status_code}"
    except requests.exceptions.RequestException:
        return "Server is down or unreachable"

def run_function_to_tool_agent(question: str) -> dict:
    agent = Agent(model=BedrockModel(model_id="amazon.nova-lite-v1:0"), tools=[check_server_status])
    response = agent(question)
    return {"question": question, "response": str(response)}`,
            takeaways: [
                "<strong>Three Pillars of <code>@tool</code>:</strong> Decorator + Python type hints + Google-style docstring are automatically reflected into Bedrock's JSON Schema <code>toolSpec</code>.",
                "<strong>Docstrings Are Prompts:</strong> Replacing a clear docstring with <code>\"\"\"Does a thing.\"\"\"</code> causes the model to skip or misuse the tool.",
                "<strong>Catch &amp; Describe Errors:</strong> Catching <code>RequestException</code> inside the tool lets the agent report outages gracefully instead of crashing.",
            ],
        },

        /* ==================================================================
           04. Multi-Parameter Tip & Split Agent
           ================================================================== */
        {
            id: "tip-calculator",
            number: "04",
            title: "💳 Multi-Parameter Tip & Split Agent",
            concept:
                "Intent-driven extraction of multiple typed arguments and optional defaults into @tool calculate_tip(bill_amount: float, tip_percentage: float, num_people: int = 1).",
            endpoint: "POST /api/tip-calculator",
            explainerHref: "explanation/tip-calculator.html",
            actionLabel: "Calculate Tip",
            busyLabel: "Extracting typed parameters & computing split…",
            nodes: [
                { kind: "1. Client", name: "Billing Query", sub: "Free-form English" },
                { kind: "2. Schema", name: "Typed Signature", sub: "float, float, int=1" },
                { kind: "3. Bedrock", name: "Slot Extraction", sub: "Nova Lite toolUse" },
                { kind: "4. Python", name: "calculate_tip()", sub: "Exact rounded dict" },
                { kind: "5. Output", name: "Split Summary", sub: "Bill + Tip + Per-Person" },
            ],
            scenarios: [
                {
                    label: "$85 Bill · 20% · 4 Ways",
                    chipLabel: "$85 / 20% / 4 ppl",
                    fields: [
                        {
                            label: "Billing Query",
                            value: "The bill is $85. What's a 20% tip, and how much does each person pay if we're splitting it 4 ways?",
                        },
                    ],
                    metrics: [
                        { k: "Bill + Tip (20%)", v: "$85.00 + $17.00" },
                        { k: "Combined Total", v: "$102.00" },
                        { k: "4-Way Split", v: "$25.50 / person" },
                        { k: "Extracted Types", v: "float, float, int" },
                    ],
                    output:
                        "For an $85.00 bill with a 20% tip split 4 ways:\n\n• Tip Amount (20%): $17.00\n• Total Bill: $102.00\n• Per Person (4 people): $25.50 each\n\nTool Call: calculate_tip({'bill_amount': 85, 'tip_percentage': 20, 'num_people': 4})",
                    steps: [
                        {
                            title: "Enter Conversational Bill-Split Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #tipInput",
                            narrative:
                                "The user enters a conversational sentence containing currency (<code>$85</code>), percentage (<code>20%</code>), and group size (<code>4 ways</code>).",
                            payload: `{
  "query": "The bill is $85. What's a 20% tip, and how much does each person pay if we're splitting it 4 ways?"
}`,
                            desc: "No regex rules or separate form boxes are needed—natural language is parsed directly against the tool schema.",
                        },
                        {
                            title: "Generate Multi-Parameter JSON Schema",
                            layer: "Schema Reflection",
                            uiState: "submitting",
                            buttonText: "POST /api/tip-calculator…",
                            statusText: "Registering required & optional parameters on BedrockModel…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "2 required floats + 1 optional int (default=1)",
                            narrative:
                                "Strands reflects <code>bill_amount: float</code> and <code>tip_percentage: float</code> as <code>required</code>, while <code>num_people: int = 1</code> becomes an optional integer property.",
                            payload: `{
  "properties": {
    "bill_amount":    { "type": "number",  "description": "Total bill amount in dollars" },
    "tip_percentage": { "type": "number",  "description": "Tip percentage (e.g., 15, 18, 20)" },
    "num_people":     { "type": "integer", "description": "Number of people splitting the bill (default: 1)" }
  },
  "required": ["bill_amount", "tip_percentage"]
}`,
                            desc: "Python default values automatically determine which JSON Schema fields are marked <code>required</code> vs optional.",
                        },
                        {
                            title: "Nova Lite Extracts Typed Numeric Slots",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Extracting bill_amount=85, tip_percentage=20, num_people=4…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "stopReason = 'tool_use'",
                            narrative:
                                "Nova Lite strips symbols like <code>$</code> and <code>%</code>, maps <code>\"splitting it 4 ways\"</code> to <code>num_people: 4</code>, and emits a strongly typed <code>toolUse</code> payload.",
                            payload: `{
  "toolUse": {
    "toolUseId": "tooluse_tip01",
    "name": "calculate_tip",
    "input": {
      "bill_amount": 85,
      "tip_percentage": 20,
      "num_people": 4
    }
  }
}`,
                            desc: "Notice the docstring example <code>(e.g., 15, 18, 20)</code> guides the model to pass <code>20</code> rather than <code>0.20</code>.",
                        },
                        {
                            title: "Compute Exact Monetary Breakdown in Python",
                            layer: "Python Tool Runtime",
                            uiState: "processing",
                            statusText: "Computing tip=$17.0, total=$102.0, per_person=$25.5…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "per_person: $25.50" },
                            meta: "04_tip_calculator.py · calculate_tip()",
                            narrative:
                                "Python performs deterministic arithmetic (<code>85 * 0.20 = 17.0</code>, <code>102.0 / 4 = 25.5</code>) and returns a structured dictionary rounded to 2 decimals.",
                            payload: `# Returned dict serialized into toolResult:
{
  "bill": 85.0,
  "tip": 17.0,
  "total": 102.0,
  "per_person": 25.5
}`,
                            desc: "Delegating arithmetic to Python guarantees exact cent-level totals without floating-point token hallucinations.",
                        },
                        {
                            title: "Format Breakdown & Return JSON",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #tipResult",
                            narrative:
                                "Nova Lite formats the dictionary into a friendly itemized receipt and Flask returns both <code>response</code> and <code>tool_calls</code>.",
                            payload: `{
  "response": "For an $85.00 bill with a 20% tip split 4 ways: Tip $17.00, Total $102.00, Per Person $25.50.",
  "tool_calls": ["calculate_tip({'bill_amount': 85, 'tip_percentage': 20, 'num_people': 4})"]
}`,
                            desc: "The browser displays the itemized tip and per-person share.",
                        },
                    ],
                },
                {
                    label: "$142.50 Solo · 18% (Default num_people=1)",
                    chipLabel: "$142.50 Solo (18%)",
                    fields: [
                        {
                            label: "Billing Query",
                            value: "Dinner came to $142.50 and I'd like to leave an 18% tip just for myself.",
                        },
                    ],
                    metrics: [
                        { k: "Bill + Tip (18%)", v: "$142.50 + $25.65" },
                        { k: "Total Due", v: "$168.15" },
                        { k: "Default Applied", v: "num_people = 1" },
                        { k: "Tool Calls", v: "1 × calculate_tip" },
                    ],
                    output:
                        "For a solo dinner bill of $142.50 with an 18% tip:\n\n• Tip Amount (18%): $25.65\n• Total to Pay: $168.15",
                    steps: [
                        {
                            title: "Submit Solo Dining Query",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Optional parameter test",
                            narrative:
                                "User enters a solo dinner query with decimal cents (<code>$142.50</code>) and <code>18%</code> tip, testing optional default handling for <code>num_people: int = 1</code>.",
                            payload: `{ "query": "Dinner came to $142.50 and I'd like to leave an 18% tip just for myself." }`,
                            desc: "Tests decimal float parsing and default parameter fallback.",
                        },
                        {
                            title: "Validate Request in Flask",
                            layer: "Schema Reflection",
                            uiState: "submitting",
                            buttonText: "POST /api/tip-calculator…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/tip-calculator",
                            narrative:
                                "Flask validates the query and initializes the Strands agent with <code>tools=[calculate_tip]</code>.",
                            payload: `POST /api/tip-calculator -> ALLOWED`,
                            desc: "Optional default <code>num_people=1</code> allows the LLM to omit <code>num_people</code> or explicitly pass <code>1</code>.",
                        },
                        {
                            title: "Extract Floats & Optional Default",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "bill_amount=142.5, tip_percentage=18",
                            narrative:
                                "Nova Lite extracts <code>142.5</code> and <code>18</code>, omitting <code>num_people</code> so Python's signature default <code>1</code> takes effect.",
                            payload: `{
  "name": "calculate_tip",
  "input": { "bill_amount": 142.5, "tip_percentage": 18 }
}`,
                            desc: "Python default arguments keep tool calls compact when optional parameters aren't needed.",
                        },
                        {
                            title: "Execute Rounded Tip Math",
                            layer: "Python Tool Runtime",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "tip: $25.65, total: $168.15" },
                            meta: "num_people defaults to 1",
                            narrative:
                                "<code>142.5 * 0.18 = 25.65</code>, giving a total and solo share of <code>$168.15</code>.",
                            payload: `{
  "bill": 142.5,
  "tip": 25.65,
  "total": 168.15,
  "per_person": 168.15
}`,
                            desc: "<code>round(val, 2)</code> avoids IEEE-754 artefacts like <code>25.650000000000002</code>.",
                        },
                        {
                            title: "Return Solo Receipt Breakdown",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "Agent summarizes the $25.65 tip and $168.15 total for the browser UI.",
                            payload: `{
  "response": "For a solo dinner bill of $142.50 with an 18% tip: Tip $25.65, Total $168.15.",
  "tool_calls": ["calculate_tip({'bill_amount': 142.5, 'tip_percentage': 18})"]
}`,
                            desc: "Clean end-to-end execution with default parameter resolution.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/04_tip_calculator.py",
            code: `from strands import Agent, tool
from strands.models.bedrock import BedrockModel

@tool
def calculate_tip(bill_amount: float, tip_percentage: float, num_people: int = 1) -> dict:
    """Calculate tip and split the bill among people.

    Args:
        bill_amount: Total bill amount in dollars
        tip_percentage: Tip percentage (e.g., 15, 18, 20)
        num_people: Number of people splitting the bill (default: 1)
    """
    tip = bill_amount * (tip_percentage / 100)
    total = bill_amount + tip
    return {
        "bill": bill_amount,
        "tip": round(tip, 2),
        "total": round(total, 2),
        "per_person": round(total / num_people, 2),
    }

def run_tip_calculator_agent(query: str) -> dict:
    agent = Agent(model=BedrockModel(model_id="amazon.nova-lite-v1:0"), tools=[calculate_tip])
    return {"query": query, "response": str(agent(query))} `,
            takeaways: [
                "<strong>Intent Over Regex:</strong> The LLM normalizes currency symbols, percentages, and phrases like <em>\"4 ways\"</em> into clean typed primitives.",
                "<strong>Scale Hints in Docstrings:</strong> Documenting <code>(e.g., 15, 18, 20)</code> eliminates ambiguity over whether 20% should be passed as <code>20</code> or <code>0.20</code>.",
                "<strong>Optional Defaults:</strong> Giving <code>num_people: int = 1</code> a default makes the schema flexible for both solo diners and group splits.",
            ],
        },

        /* ==================================================================
           05. Multi-Tool Sales Pipeline
           ================================================================== */
        {
            id: "multi-tool-sales",
            number: "05",
            title: "🏷️ Multi-Tool Sales Pipeline",
            concept:
                "Autonomous multi-tool planning across 3 unordered single-purpose tools: get_sales_data(quarter) → analyze_sales(revenue, deals, quarter) → send_email(to, subject, body).",
            endpoint: "POST /api/multi-tool-sales",
            explainerHref: "explanation/multi-tool-sales.html",
            actionLabel: "Run Sales Chain",
            busyLabel: "Chaining get_sales_data → analyze_sales → send_email…",
            nodes: [
                { kind: "1. Task", name: "User Goal", sub: "Unordered 3-tool pool" },
                { kind: "2. Tool 1", name: "get_sales_data", sub: "$1,250,000 · 47 deals" },
                { kind: "3. Tool 2", name: "analyze_sales", sub: "$26,596 avg deal" },
                { kind: "4. Tool 3", name: "send_email", sub: "Dispatch report" },
                { kind: "5. Output", name: "Pipeline Audit", sub: "Summary + 3 tool_calls" },
            ],
            scenarios: [
                {
                    label: "Full 3-Step Q4 Pipeline + Email",
                    chipLabel: "Q4 Fetch + Analyze + Email",
                    fields: [
                        {
                            label: "Sales Pipeline Task",
                            value: "Pull Q4 sales data, analyze the metrics, and email a summary to team@company.com",
                        },
                    ],
                    metrics: [
                        { k: "Quarterly Revenue", v: "$1,250,000 (47 deals)" },
                        { k: "Avg Deal Size", v: "$26,596" },
                        { k: "Chained Tools", v: "3 Sequential Calls" },
                        { k: "Converse Turns", v: "4 Bedrock Rounds" },
                    ],
                    output:
                        "Done! I pulled Q4 sales data, calculated the key metrics, and emailed the executive summary to team@company.com.\n\n• Metrics: Q4: $1,250,000 revenue, 47 deals, $26,596 avg deal size\n• Delivery: Email sent to team@company.com\n\nTool Chain Executed:\n1. get_sales_data({'quarter': '4'})\n2. analyze_sales({'revenue': 1250000, 'deals': 47, 'quarter': '4'})\n3. send_email({'to': 'team@company.com', 'subject': 'Q4 Sales Summary', ...})",
                    steps: [
                        {
                            title: "Provide High-Level Business Goal",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "3 tools registered in arbitrary order",
                            narrative:
                                "The user asks to pull Q4 data, analyze it, and email the team. In Python, <code>tools=[get_sales_data, analyze_sales, send_email]</code> has <strong>zero hardcoded workflow order</strong>—Nova Lite must discover the data dependencies itself.",
                            payload: `{
  "task": "Pull Q4 sales data, analyze the metrics, and email a summary to team@company.com"
}`,
                            desc: "Because <code>analyze_sales</code> requires <code>revenue</code> and <code>deals</code>, the agent cannot call it until <code>get_sales_data</code> runs first.",
                        },
                        {
                            title: "Step 1 Tool: get_sales_data(quarter='4')",
                            layer: "Tool 1 · Fetch",
                            uiState: "submitting",
                            buttonText: "1/3 Calling get_sales_data…",
                            statusText: "Turn 1: Fetching quarterly revenue and deal count…",
                            nodeStates: ["done", "tool", "idle", "idle", "idle"],
                            meta: "Turn 1 -> get_sales_data('4')",
                            narrative:
                                "Nova Lite sees it lacks revenue figures, so its first action is <code>get_sales_data(quarter='4')</code>, which returns <code>$1,250,000</code> across <code>47</code> deals.",
                            payload: `# Tool 1 Call & Result:
get_sales_data(quarter="4")
-> { "revenue": 1250000, "deals": 47, "quarter": "4" }`,
                            desc: "Raw data enters <code>agent.messages</code> as a <code>toolResult</code> observation for the next reasoning turn.",
                        },
                        {
                            title: "Step 2 Tool: analyze_sales(1250000, 47, '4')",
                            layer: "Tool 2 · Compute",
                            uiState: "processing",
                            buttonText: "2/3 Calling analyze_sales…",
                            statusText: "Turn 2: Piping revenue=1250000, deals=47 into analyze_sales…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "Turn 2 -> Avg deal = $26,596",
                            narrative:
                                "Observing the dictionary from Tool 1, Nova Lite pipes <code>revenue=1250000</code> and <code>deals=47</code> directly into <code>analyze_sales</code>.",
                            payload: `# Tool 2 Call & Result:
analyze_sales(revenue=1250000, deals=47, quarter="4")
-> "Q4: $1,250,000 revenue, 47 deals, $26,596 avg deal size"`,
                            desc: "Each single-purpose tool stays small, testable, and reusable while the agent wires outputs to inputs.",
                        },
                        {
                            title: "Step 3 Tool: send_email() with Formatted Report",
                            layer: "Tool 3 · Notify",
                            uiState: "processing",
                            buttonText: "3/3 Calling send_email…",
                            statusText: "Turn 3: Dispatching formatted KPI email to team@company.com…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            meta: "Turn 3 -> send_email(to='team@company.com')",
                            narrative:
                                "With the KPI string ready, Nova Lite composes a clean subject and body and calls <code>send_email</code>.",
                            payload: `# Tool 3 Call & Result:
send_email(
  to="team@company.com",
  subject="Q4 Sales Performance Summary",
  body="Hi team, Here is our Q4 summary — Q4: $1,250,000 revenue, 47 deals, $26,596 avg deal size."
)
-> "Email sent to team@company.com"`,
                            desc: "Only after upstream data and analysis exist does the side-effecting email tool execute.",
                        },
                        {
                            title: "Complete Loop & Return Ordered Tool Chain",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "Turn 4 · stopReason = 'end_turn'",
                            narrative:
                                "Seeing confirmation that the email was sent, Nova Lite finishes with <code>end_turn</code> and Flask returns the final summary plus the 3-step <code>tool_calls</code> trace.",
                            payload: `{
  "response": "Done! I pulled Q4 sales data, calculated the key metrics, and emailed the executive summary...",
  "tool_calls": [
    "get_sales_data({'quarter': '4'})",
    "analyze_sales({'revenue': 1250000, 'deals': 47, 'quarter': '4'})",
    "send_email({'to': 'team@company.com', 'subject': 'Q4 Sales Performance Summary', ...})"
  ]
}`,
                            desc: "The ordered <code>tool_calls</code> list proves the agent planned a 3-stage DAG autonomously.",
                        },
                    ],
                },
                {
                    label: "Q3 Metrics Only (Skips Email Tool)",
                    chipLabel: "Q3 Analyze Only (No Email)",
                    fields: [
                        {
                            label: "Sales Pipeline Task",
                            value: "Fetch Q3 sales numbers and compute the average deal size—do not send any email.",
                        },
                    ],
                    metrics: [
                        { k: "Quarterly Revenue", v: "$1,250,000 (47 deals)" },
                        { k: "Avg Deal Size", v: "$26,596" },
                        { k: "Tools Used", v: "2 of 3 (send_email skipped)" },
                        { k: "Dynamic Routing", v: "Goal-Conditioned" },
                    ],
                    output:
                        "Here is the Q3 sales analysis (no email was sent):\n\n• Q3: $1,250,000 revenue, 47 deals, $26,596 avg deal size\n\nTool Chain Executed:\n1. get_sales_data({'quarter': '3'})\n2. analyze_sales({'revenue': 1250000, 'deals': 47, 'quarter': '3'})",
                    steps: [
                        {
                            title: "Request Analysis Without Email Side Effect",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Selective tool subset test",
                            narrative:
                                "Unlike a rigid hardcoded script, an autonomous agent should <strong>skip</strong> <code>send_email</code> when asked for Q3 metrics only.",
                            payload: `{ "task": "Fetch Q3 sales numbers and compute the average deal size—do not send any email." }`,
                            desc: "Demonstrates why composable single-purpose tools beat one monolithic <code>pull_analyze_and_email()</code> mega-tool.",
                        },
                        {
                            title: "Call get_sales_data(quarter='3')",
                            layer: "Tool 1 · Fetch",
                            uiState: "submitting",
                            buttonText: "1/2 Calling get_sales_data…",
                            nodeStates: ["done", "tool", "idle", "idle", "idle"],
                            meta: "get_sales_data('3')",
                            narrative:
                                "Agent retrieves Q3 metrics: <code>{\"revenue\": 1250000, \"deals\": 47, \"quarter\": \"3\"}</code>.",
                            payload: `get_sales_data(quarter="3") -> {"revenue": 1250000, "deals": 47, "quarter": "3"}`,
                            desc: "First dependency resolved.",
                        },
                        {
                            title: "Call analyze_sales(1250000, 47, '3')",
                            layer: "Tool 2 · Compute",
                            uiState: "processing",
                            buttonText: "2/2 Calling analyze_sales…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "analyze_sales -> $26,596 avg",
                            narrative:
                                "Agent pipes Q3 revenue and deals into <code>analyze_sales</code> to compute the $26,596 average deal size.",
                            payload: `analyze_sales(revenue=1250000, deals=47, quarter="3")
-> "Q3: $1,250,000 revenue, 47 deals, $26,596 avg deal size"`,
                            desc: "KPI string returned to the agent conversation state.",
                        },
                        {
                            title: "Evaluate Goal & Skip send_email",
                            layer: "Planner Decision",
                            uiState: "processing",
                            statusText: "Goal satisfied; skipping send_email tool…",
                            nodeStates: ["done", "done", "done", "idle", "active"],
                            nodeSubs: { 3: "Skipped (not requested)" },
                            meta: "send_email bypassed",
                            narrative:
                                "Nova Lite checks the user constraint (<em>\"do not send any email\"</em>), leaves <code>send_email</code> untouched, and emits <code>stopReason: \"end_turn\"</code>.",
                            payload: `# tool_calls count == 2 (send_email never invoked)
stopReason = "end_turn"`,
                            desc: "Node 4 stays idle because the planner dynamically adapts the chain length to user intent.",
                        },
                        {
                            title: "Return 2-Step Q3 Summary",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "idle", "done"],
                            nodeSubs: { 3: "Skipped cleanly" },
                            meta: "HTTP 200 OK · 2 tool calls",
                            narrative:
                                "UI displays the Q3 KPI breakdown and confirms only 2 tools were invoked.",
                            payload: `{
  "tool_calls": [
    "get_sales_data({'quarter': '3'})",
    "analyze_sales({'revenue': 1250000, 'deals': 47, 'quarter': '3'})"
  ]
}`,
                            desc: "Single-responsibility tools enable arbitrary workflow subsets from one agent configuration.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/05_multi_tool_sales.py",
            code: `from strands import Agent, tool
from strands.models.bedrock import BedrockModel

@tool
def get_sales_data(quarter: str) -> dict:
    """Retrieve sales data for a specific quarter."""
    return {"revenue": 1250000, "deals": 47, "quarter": quarter}

@tool
def analyze_sales(revenue: int, deals: int, quarter: str) -> str:
    """Calculate key metrics from sales data."""
    avg_deal = revenue / deals
    return f"Q{quarter}: \${revenue:,} revenue, {deals} deals, \${avg_deal:,.0f} avg deal size"

@tool
def send_email(to: str, subject: str, body: str) -> str:
    """Send an email message."""
    return f"Email sent to {to}"

def run_multi_tool_sales_agent(task: str) -> dict:
    # Tools passed with NO explicit execution order — agent plans the chain
    agent = Agent(model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
                  tools=[get_sales_data, analyze_sales, send_email])
    return {"task": task, "response": str(agent(task))}`,
            takeaways: [
                "<strong>Emergent DAG Planning:</strong> Input/output signatures alone let Nova Lite infer that <code>get_sales_data</code> must precede <code>analyze_sales</code> and <code>send_email</code>.",
                "<strong>Single-Purpose Tool Rule:</strong> Three focused tools can be composed or skipped dynamically, whereas one monolithic tool locks you into a rigid side effect.",
                "<strong>Data Piping Through Context:</strong> Structured dict outputs in <code>toolResult</code> feed exact integer arguments into downstream tool calls.",
            ],
        },

        /* ==================================================================
           06. Custom Inventory Lookup Tool
           ================================================================== */
        {
            id: "custom-inventory",
            number: "06",
            title: "📦 Custom Inventory Lookup Tool",
            concept:
                "Domain-specific @tool check_inventory(product_id: str) grounding Amazon Nova Lite against a proprietary SKU catalog (PROD-123, PROD-456, PROD-789) with zero hallucination.",
            endpoint: "POST /api/custom-inventory",
            explainerHref: "explanation/custom-inventory.html",
            actionLabel: "Query Stock",
            busyLabel: "Querying custom SKU inventory catalog…",
            nodes: [
                { kind: "1. Client", name: "SKU Question", sub: "1 or more product IDs" },
                { kind: "2. Gateway", name: "Flask Route", sub: "/api/custom-inventory" },
                { kind: "3. Bedrock", name: "Nova Lite Planner", sub: "Multi-SKU toolUse" },
                { kind: "4. Catalog DB", name: "check_inventory()", sub: "PROD-123/456/789" },
                { kind: "5. Output", name: "Grounded Stock", sub: "Exact unit counts" },
            ],
            scenarios: [
                {
                    label: "PROD-123 (In Stock) & PROD-456 (Out)",
                    chipLabel: "PROD-123 + PROD-456",
                    fields: [
                        {
                            label: "Inventory Question",
                            value: "Is PROD-123 in stock? Also check PROD-456.",
                        },
                    ],
                    metrics: [
                        { k: "PROD-123 Status", v: "15 units in stock" },
                        { k: "PROD-456 Status", v: "0 (Out of stock)" },
                        { k: "Tool Invocations", v: "2 × check_inventory" },
                        { k: "Hallucination Risk", v: "Eliminated (DB Grounded)" },
                    ],
                    output:
                        "Here is the current stock status for both items:\n\n• PROD-123: In stock — 15 units available.\n• PROD-456: Currently out of stock (0 units).\n\nTool Calls:\n1. check_inventory({'product_id': 'PROD-123'})\n2. check_inventory({'product_id': 'PROD-456'})",
                    steps: [
                        {
                            title: "Ask About Two Proprietary Product SKUs",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #invInput",
                            narrative:
                                "Pre-trained foundation models know nothing about your internal SKUs <code>PROD-123</code> and <code>PROD-456</code>. Custom domain tools bridge private business data into the agent loop.",
                            payload: `{
  "question": "Is PROD-123 in stock? Also check PROD-456."
}`,
                            desc: "User submits a multi-SKU availability check in natural language.",
                        },
                        {
                            title: "Route Request Through Flask Blueprint",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/custom-inventory…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "s_inv.run_custom_inventory_agent()",
                            narrative:
                                "Flask validates the question and constructs <code>Agent(model=BedrockModel(model_id), tools=[check_inventory])</code>.",
                            payload: `POST /api/custom-inventory -> { "question": "Is PROD-123 in stock? Also check PROD-456." }`,
                            desc: "The docstring pattern example <code>(e.g., \"PROD-123\")</code> teaches Nova Lite the exact uppercase SKU format.",
                        },
                        {
                            title: "Emit Dual check_inventory toolUse Blocks",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Nova Lite requesting lookups for PROD-123 and PROD-456…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Turn 1 · 2 toolUse blocks in 1 turn",
                            narrative:
                                "Because the two SKU lookups don't depend on each other, Nova Lite emits <strong>both</strong> <code>check_inventory</code> tool calls in a single assistant message.",
                            payload: `"content": [
  { "toolUse": { "toolUseId": "tu_1", "name": "check_inventory", "input": { "product_id": "PROD-123" } } },
  { "toolUse": { "toolUseId": "tu_2", "name": "check_inventory", "input": { "product_id": "PROD-456" } } }
]`,
                            desc: "Batching independent tool calls in one Converse turn cuts LLM network round-trips in half.",
                        },
                        {
                            title: "Lookup SKUs in Warehouse Catalog Dictionary",
                            layer: "Custom Domain Tool",
                            uiState: "processing",
                            statusText: "Querying inventory dict for PROD-123 (15) and PROD-456 (0)…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "123->15 units, 456->0" },
                            meta: "06_custom_tool_inventory.py · check_inventory()",
                            narrative:
                                "<code>check_inventory</code> queries the catalog (<code>{\"PROD-123\": 15, \"PROD-456\": 0, \"PROD-789\": 8}</code>) and returns human-readable stock strings.",
                            payload: `check_inventory("PROD-123") -> "Product PROD-123 is in stock. We have 15 units available."
check_inventory("PROD-456") -> "Product PROD-456 is currently out of stock."`,
                            desc: "In production, replacing <code>inventory.get(product_id, 0)</code> with a DynamoDB or RDS query requires zero changes to the agent.",
                        },
                        {
                            title: "Synthesize Grounded Inventory Report",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Grounded in catalog data",
                            narrative:
                                "Nova Lite combines both <code>toolResult</code> observations into a clear answer and Flask returns the reply with the <code>tool_calls</code> log.",
                            payload: `{
  "response": "Here is the current stock status for both items: PROD-123 has 15 units available; PROD-456 is out of stock.",
  "tool_calls": [
    "check_inventory({'product_id': 'PROD-123'})",
    "check_inventory({'product_id': 'PROD-456'})"
  ]
}`,
                            desc: "Every unit count shown to the user is strictly grounded in the Python data store.",
                        },
                    ],
                },
                {
                    label: "Low-Stock PROD-789 & Unknown PROD-999",
                    chipLabel: "PROD-789 + Unknown SKU",
                    fields: [
                        {
                            label: "Inventory Question",
                            value: "Check stock levels for PROD-789 and PROD-999.",
                        },
                    ],
                    metrics: [
                        { k: "PROD-789 Status", v: "8 units available" },
                        { k: "PROD-999 Fallback", v: "0 (Safe dict.get default)" },
                        { k: "KeyError Raised?", v: "No (inventory.get(..., 0))" },
                        { k: "Tool Invocations", v: "2 × check_inventory" },
                    ],
                    output:
                        "Stock check complete:\n\n• PROD-789: In stock — 8 units available.\n• PROD-999: Currently out of stock.\n\nTool Calls:\n1. check_inventory({'product_id': 'PROD-789'})\n2. check_inventory({'product_id': 'PROD-999'})",
                    steps: [
                        {
                            title: "Query Tracked SKU Alongside Unlisted SKU",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Safe dictionary fallback test",
                            narrative:
                                "User queries tracked SKU <code>PROD-789</code> alongside non-existent <code>PROD-999</code> to verify safe lookup defaults.",
                            payload: `{ "question": "Check stock levels for PROD-789 and PROD-999." }`,
                            desc: "Users frequently mistype or ask about discontinued SKUs.",
                        },
                        {
                            title: "POST /api/custom-inventory",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/custom-inventory…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Validated & rate-limited",
                            narrative: "Flask forwards the question to <code>run_custom_inventory_agent()</code>.",
                            payload: `POST /api/custom-inventory -> ALLOWED`,
                            desc: "Request enters the Strands agent loop.",
                        },
                        {
                            title: "Nova Lite Requests Both Product IDs",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "2 × toolUse",
                            narrative: "Model extracts <code>PROD-789</code> and <code>PROD-999</code>.",
                            payload: `[
  { "name": "check_inventory", "input": { "product_id": "PROD-789" } },
  { "name": "check_inventory", "input": { "product_id": "PROD-999" } }
]`,
                            desc: "Both SKU strings match the documented pattern.",
                        },
                        {
                            title: "Safe inventory.get(product_id, 0) Lookup",
                            layer: "Custom Domain Tool",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "789->8, 999->0 default" },
                            meta: "Zero KeyError exceptions",
                            narrative:
                                "<code>inventory.get('PROD-789', 0)</code> returns <code>8</code>; <code>inventory.get('PROD-999', 0)</code> safely defaults to <code>0</code> without raising <code>KeyError</code>.",
                            payload: `PROD-789 -> "Product PROD-789 is in stock. We have 8 units available."
PROD-999 -> "Product PROD-999 is currently out of stock."`,
                            desc: "Defensive defaults keep custom tools resilient to unexpected LLM or user inputs.",
                        },
                        {
                            title: "Render Combined Stock Summary",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Agent reports 8 units for PROD-789 and out-of-stock for PROD-999.",
                            payload: `{
  "response": "PROD-789 is in stock with 8 units available, while PROD-999 is currently out of stock."
}`,
                            desc: "Result panel updates cleanly.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/06_custom_tool_inventory.py",
            code: `from strands import Agent, tool
from strands.models.bedrock import BedrockModel

@tool
def check_inventory(product_id: str) -> str:
    """Check if a product is in stock.

    Args:
        product_id: The product ID to check (e.g., "PROD-123")
    """
    inventory = {"PROD-123": 15, "PROD-456": 0, "PROD-789": 8}
    quantity = inventory.get(product_id, 0)
    if quantity > 0:
        return f"Product {product_id} is in stock. We have {quantity} units available."
    return f"Product {product_id} is currently out of stock."

def run_custom_inventory_agent(question: str = "Is PROD-123 in stock?") -> dict:
    agent = Agent(model=BedrockModel(model_id="amazon.nova-lite-v1:0"), tools=[check_inventory])
    return {"question": question, "response": str(agent(question))}`,
            takeaways: [
                "<strong>Enterprise Data Bridge:</strong> Custom <code>@tool</code> wrappers give Bedrock real-time read access to private catalogs without fine-tuning model weights.",
                "<strong>Format Examples in Args:</strong> Writing <code>(e.g., \"PROD-123\")</code> ensures the LLM normalizes SKU casing and hyphens before querying your DB.",
                "<strong>Multi-Call Batching:</strong> When users ask about multiple SKUs at once, Bedrock emits parallel <code>toolUse</code> blocks in a single Converse turn.",
            ],
        },

        /* ==================================================================
           07. Prebuilt Calculator Tool
           ================================================================== */
        {
            id: "prebuilt-calculator",
            number: "07",
            title: "🧮 Prebuilt Calculator Tool",
            concept:
                "Off-the-shelf SymPy-backed calculator from strands_tools paired with a standing system_prompt ('You are a helpful math assistant.') for exact high-precision math.",
            endpoint: "POST /api/prebuilt-calculator",
            explainerHref: "explanation/prebuilt-calculator.html",
            actionLabel: "Compute Expression",
            busyLabel: "Evaluating exact math via strands_tools.calculator…",
            nodes: [
                { kind: "1. Client", name: "Math Query", sub: "#calcInput expression" },
                { kind: "2. Persona", name: "system_prompt", sub: "Helpful math assistant" },
                { kind: "3. Bedrock", name: "Nova Lite Plan", sub: "Selects calculator" },
                { kind: "4. Prebuilt", name: "strands_tools", sub: "SymPy calculator()" },
                { kind: "5. Output", name: "Exact Answer", sub: "15-digit precision" },
            ],
            scenarios: [
                {
                    label: "42 Raised to Power of 9",
                    chipLabel: "42^9 Exponentiation",
                    fields: [{ label: "Math Problem", value: "What's 42 raised to the power of 9?" }],
                    metrics: [
                        { k: "Prebuilt Package", v: "strands_tools.calculator" },
                        { k: "Expression", v: "42 ** 9" },
                        { k: "Exact Result", v: "406,671,383,849,472" },
                        { k: "Custom Tool Code", v: "0 Lines Written" },
                    ],
                    output:
                        "42 raised to the power of 9 is 406,671,383,849,472.\n\nTool Call:\n• calculator({'expression': '42**9', 'mode': 'evaluate'})",
                    steps: [
                        {
                            title: "Submit High-Exponent Arithmetic Query",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #calcInput",
                            narrative:
                                "Next-token prediction frequently hallucinates middle digits of 15-digit powers like <code>42^9</code>. Delegating math to a deterministic prebuilt tool guarantees accuracy.",
                            payload: `{
  "query": "What's 42 raised to the power of 9?"
}`,
                            desc: "User asks a high-precision exponentiation problem.",
                        },
                        {
                            title: "Configure Agent with Prebuilt Tool & System Prompt",
                            layer: "Strands Config",
                            uiState: "submitting",
                            buttonText: "POST /api/prebuilt-calculator…",
                            statusText: "Initializing Agent with strands_tools.calculator + system_prompt…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "from strands_tools import calculator",
                            narrative:
                                "Instead of writing a custom <code>@tool</code>, Python imports <code>calculator</code> from <code>strands_tools</code> and sets <code>system_prompt=\"You are a helpful math assistant.\"</code>",
                            payload: `from strands_tools import calculator

agent = Agent(
    model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
    tools=[calculator],
    system_prompt="You are a helpful math assistant.",
)`,
                            desc: "<code>strands_tools</code> ships battle-tested schemas for math, HTTP, file I/O, and AWS operations out of the box.",
                        },
                        {
                            title: "Translate English to Symbolic Expression",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Nova Lite translating '42 raised to the power of 9' -> '42**9'…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "stopReason = 'tool_use'",
                            narrative:
                                "Nova Lite converts the English phrase into symbolic syntax <code>42**9</code> matching <code>calculator</code>'s schema.",
                            payload: `{
  "toolUse": {
    "toolUseId": "tu_calc_01",
    "name": "calculator",
    "input": { "expression": "42**9" }
  }
}`,
                            desc: "The LLM handles natural-language parsing while SymPy handles exact computation.",
                        },
                        {
                            title: "SymPy Engine Computes 406,671,383,849,472",
                            layer: "SymPy Calculator",
                            uiState: "processing",
                            statusText: "SymPy evaluating 42**9 with arbitrary-precision integers…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "406671383849472" },
                            meta: "Exact arbitrary-precision integer",
                            narrative:
                                "The prebuilt <code>calculator</code> evaluates <code>42**9</code> safely (without raw <code>eval()</code> code-injection risks) and returns <code>406671383849472</code>.",
                            payload: `toolResult = {
  "toolUseId": "tu_calc_01",
  "status": "success",
  "content": [{ "text": "Result: 406671383849472" }]
}`,
                            desc: "Symbolic evaluation avoids both LLM arithmetic errors and unsafe Python <code>eval()</code> vulnerabilities.",
                        },
                        {
                            title: "Format Comma-Grouped Answer in UI",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #calcResult",
                            narrative:
                                "Guided by its math assistant system prompt, Nova Lite presents <code>406,671,383,849,472</code> clearly alongside the tool trace.",
                            payload: `{
  "query": "What's 42 raised to the power of 9?",
  "response": "42 raised to the power of 9 is 406,671,383,849,472.",
  "tool_calls": ["calculator({'expression': '42**9'})"]
}`,
                            desc: "Zero custom tool code was needed to give the agent exact mathematical reasoning.",
                        },
                    ],
                },
                {
                    label: "5-Year 10% Compound Interest",
                    chipLabel: "Compound Interest",
                    fields: [
                        {
                            label: "Math Problem",
                            value: "If I invest 100000 at 10% annual compound interest for 5 years, how much interest do I earn?",
                        },
                    ],
                    metrics: [
                        { k: "Formula", v: "100000 * (1.10**5) - 100000" },
                        { k: "Maturity Value", v: "161,051" },
                        { k: "Interest Earned", v: "61,051" },
                        { k: "Engine", v: "strands_tools.calculator" },
                    ],
                    output:
                        "Investing 100,000 at 10% compounded annually for 5 years grows to 161,051, earning you exactly 61,051 in compound interest.\n\nTool Call:\n• calculator({'expression': '100000 * (1 + 0.10)**5 - 100000'})",
                    steps: [
                        {
                            title: "Enter Multi-Term Word Problem",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Financial word problem",
                            narrative:
                                "User submits a compound-interest word problem requiring formula formulation plus exponentiation.",
                            payload: `{ "query": "If I invest 100000 at 10% annual compound interest for 5 years, how much interest do I earn?" }`,
                            desc: "Tests translating financial domain concepts into an algebraic expression.",
                        },
                        {
                            title: "Attach Standing Math System Prompt",
                            layer: "Strands Config",
                            uiState: "submitting",
                            buttonText: "POST /api/prebuilt-calculator…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "system_prompt active",
                            narrative: "Flask invokes <code>run_prebuilt_calculator_agent()</code>.",
                            payload: `system_prompt = "You are a helpful math assistant."`,
                            desc: "System prompt keeps explanations focused and step-by-step.",
                        },
                        {
                            title: "Formulate Compound Interest Expression",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "P * (1 + r)^t - P",
                            narrative:
                                "Nova Lite writes <code>100000 * (1 + 0.10)**5 - 100000</code> and invokes <code>calculator</code>.",
                            payload: `{ "name": "calculator", "input": { "expression": "100000 * (1 + 0.10)**5 - 100000" } }`,
                            desc: "The LLM supplies the formula structure; the tool supplies exact arithmetic.",
                        },
                        {
                            title: "Evaluate Exact Compound Growth",
                            layer: "SymPy Calculator",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "Result: 61051" },
                            meta: "1.10^5 = 1.61051 -> 61,051",
                            narrative: "<code>100000 * 1.61051 - 100000</code> evaluates to <code>61051</code>.",
                            payload: `Result: 61051.0`,
                            desc: "Exact result returned into <code>agent.messages</code>.",
                        },
                        {
                            title: "Deliver Clear Financial Answer",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Agent explains both the 161,051 final balance and 61,051 interest earned.",
                            payload: `{ "response": "Investing 100,000 at 10% compounded annually for 5 years earns 61,051 in interest (total 161,051)." }`,
                            desc: "Rendered in <code>#calcResult</code>.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/07_prebuilt_tools.py",
            code: `from strands import Agent
from strands.models.bedrock import BedrockModel
from strands_tools import calculator

def run_prebuilt_calculator_agent(query: str = "What's 42 raised to the power of 9?") -> dict:
    # Combine off-the-shelf community calculator tool with a standing system prompt
    agent = Agent(
        model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
        tools=[calculator],
        system_prompt="You are a helpful math assistant.",
    )
    response = agent(query)
    return {"query": query, "response": str(response)}`,
            takeaways: [
                "<strong>Don't Reinvent Commodity Tools:</strong> <code>strands-agents-tools</code> provides ready-made SymPy math, HTTP, and AWS tools with vetted JSON schemas.",
                "<strong>LLMs Formulate, Tools Compute:</strong> Let the language model translate word problems into formulas while SymPy executes exact arithmetic.",
                "<strong>Standing <code>system_prompt</code>:</strong> Pairing tools with a concise <code>system_prompt</code> shapes tone and reasoning style across every turn.",
            ],
        },

        /* ==================================================================
           08. Multi-Prebuilt Tools (HTTP + Calculator)
           ================================================================== */
        {
            id: "multi-prebuilt-tools",
            number: "08",
            title: "🧰 Multi-Prebuilt Tools (HTTP + Calculator)",
            concept:
                "Chaining two prebuilt strands_tools—http_request (live external JSON fetch) and calculator (exact arithmetic)—inside a single data-analysis agent pipeline.",
            endpoint: "POST /api/multi-prebuilt-tools",
            explainerHref: "explanation/multi-prebuilt-tools.html",
            actionLabel: "Run Suite",
            busyLabel: "Running http_request + calculator pipeline…",
            nodes: [
                { kind: "1. Client", name: "Analysis Task", sub: "URL + Math goal" },
                { kind: "2. Prebuilt 1", name: "http_request", sub: "Live GET JSON API" },
                { kind: "3. Extract", name: "Nova Lite Parse", sub: "Reads JSON fields" },
                { kind: "4. Prebuilt 2", name: "calculator", sub: "Exact math on data" },
                { kind: "5. Output", name: "Summary + Trace", sub: "tool_sequence list" },
            ],
            scenarios: [
                {
                    label: "Fetch httpbin JSON + 18% Tax Calc",
                    chipLabel: "httpbin JSON + 1250×1.18",
                    fields: [
                        {
                            label: "Multi-Tool Data Task",
                            value: "Fetch https://httpbin.org/json and use the calculator to compute 1250 * 1.18",
                        },
                    ],
                    metrics: [
                        { k: "Tool 1", v: "http_request (GET 200)" },
                        { k: "Tool 2", v: "calculator (1475.0)" },
                        { k: "System Persona", v: "Data analysis helper" },
                        { k: "Server Disk Writes", v: "0 (Safe UI Return)" },
                    ],
                    output:
                        "Data fetch & calculation complete:\n\n1. Live JSON (https://httpbin.org/json): Retrieved slideshow \"Sample Slide Show\" by Yours Truly (2 slides: \"Wake up to WonderWidgets!\" and \"Overview\").\n2. Calculation (1250 * 1.18): 1,475.00\n\nTool Sequence:\n• http_request({'method': 'GET', 'url': 'https://httpbin.org/json'})\n• calculator({'expression': '1250 * 1.18'})",
                    steps: [
                        {
                            title: "Submit Combined Fetch & Compute Task",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #multiPreInput",
                            narrative:
                                "The default card prompt asks the agent to both fetch live JSON from <code>https://httpbin.org/json</code> and compute <code>1250 * 1.18</code> via the calculator.",
                            payload: `{
  "task": "Fetch https://httpbin.org/json and use the calculator to compute 1250 * 1.18"
}`,
                            desc: "Combines external network I/O and symbolic computation using zero custom tool definitions.",
                        },
                        {
                            title: "Execute Prebuilt http_request(GET)",
                            layer: "Prebuilt Tool 1",
                            uiState: "submitting",
                            buttonText: "1/2 Fetching httpbin.org/json…",
                            statusText: "http_request performing HTTPS GET to https://httpbin.org/json…",
                            nodeStates: ["done", "tool", "idle", "idle", "idle"],
                            meta: "strands_tools.http_request · HTTP 200",
                            narrative:
                                "Nova Lite selects <code>http_request</code> with <code>method='GET'</code> and retrieves the live JSON slideshow payload from <code>httpbin.org</code>.",
                            payload: `http_request(method="GET", url="https://httpbin.org/json")
-> 200 OK: {
  "slideshow": {
    "author": "Yours Truly",
    "title": "Sample Slide Show",
    "slides": [{ "title": "Wake up to WonderWidgets!" }, { "title": "Overview" }]
  }
}`,
                            desc: "<code>http_request</code> handles headers, TLS verification, status codes, and response body truncation automatically.",
                        },
                        {
                            title: "Parse JSON Payload & Queue Math Step",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Extracting JSON metadata and invoking calculator…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Context handoff between tools",
                            narrative:
                                "Nova Lite digests the returned JSON structure in <code>agent.messages</code> and prepares the second prebuilt tool call for <code>1250 * 1.18</code>.",
                            payload: `# Assistant Turn 2 emits calculator toolUse:
{
  "name": "calculator",
  "input": { "expression": "1250 * 1.18" }
}`,
                            desc: "The model acts as universal glue between arbitrary REST JSON payloads and downstream math expressions.",
                        },
                        {
                            title: "Evaluate 1250 * 1.18 in Prebuilt Calculator",
                            layer: "Prebuilt Tool 2",
                            uiState: "processing",
                            buttonText: "2/2 Running calculator…",
                            statusText: "Computing 1250 * 1.18 -> 1475.0…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "1250 * 1.18 = 1475.0" },
                            meta: "strands_tools.calculator",
                            narrative:
                                "<code>calculator</code> evaluates <code>1250 * 1.18</code> deterministically and returns <code>1475.0</code>.",
                            payload: `toolResult -> "Result: 1475.0"`,
                            desc: "Both tool observations are now verified in conversation memory.",
                        },
                        {
                            title: "Return Combined Summary & tool_sequence",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · No server file writes",
                            narrative:
                                "Flask returns <code>response</code> and <code>tool_sequence</code> directly to the UI (omitting <code>file_write</code> so untrusted web users cannot write files on the container).",
                            payload: `{
  "response": "Retrieved 'Sample Slide Show' (2 slides) from httpbin.org/json, and 1250 * 1.18 = 1,475.00.",
  "tool_sequence": [
    "http_request({'method': 'GET', 'url': 'https://httpbin.org/json'})",
    "calculator({'expression': '1250 * 1.18'})"
  ]
}`,
                            desc: "Omitting filesystem write tools in public web endpoints is a key production sandboxing practice.",
                        },
                    ],
                },
                {
                    label: "5-Day AAPL Closing Price Mean",
                    chipLabel: "AAPL 5-Day Mean",
                    fields: [
                        {
                            label: "Multi-Tool Data Task",
                            value: "Fetch 5-day AAPL chart data from Yahoo Finance, extract the closing prices, and calculate the 5-day average price",
                        },
                    ],
                    metrics: [
                        { k: "Fetched Closes", v: "5 Daily Close Prices" },
                        { k: "5-Day Mean", v: "$226.80" },
                        { k: "Tool Pipeline", v: "http_request → calculator" },
                        { k: "Custom Glue Code", v: "0 JSON Parsers Written" },
                    ],
                    output:
                        "5-Day AAPL Closing Price Summary:\n\n• Daily Closes: $224.50, $226.10, $225.80, $228.40, $229.20\n• 5-Day Average Price: $226.80 (up +2.09% over the window)\n\nTool Sequence:\n1. http_request({'method': 'GET', 'url': 'https://query1.finance.yahoo.com/v8/finance/chart/AAPL?interval=1d&range=5d'})\n2. calculator({'expression': '(224.50 + 226.10 + 225.80 + 228.40 + 229.20) / 5'})",
                    steps: [
                        {
                            title: "Request Live Market Fetch + Statistical Mean",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "MultiPrebuiltToolsRequest default workflow",
                            narrative:
                                "Matches the canonical pipeline in <code>08_multi_prebuilt_tools.py</code>: fetch 5-day AAPL JSON, extract nested close prices, and compute the exact mean.",
                            payload: `{ "task": "Fetch 5-day AAPL chart data from Yahoo Finance, extract the closing prices, and calculate the 5-day average price" }`,
                            desc: "Traditionally this requires bespoke JSON path traversal code; here the LLM bridges the two tools.",
                        },
                        {
                            title: "GET 5-Day Chart JSON via http_request",
                            layer: "Prebuilt Tool 1",
                            uiState: "submitting",
                            buttonText: "Fetching AAPL 5d JSON…",
                            nodeStates: ["done", "tool", "idle", "idle", "idle"],
                            meta: "GET /v8/finance/chart/AAPL",
                            narrative:
                                "<code>http_request</code> fetches the nested Yahoo Finance chart JSON containing <code>indicators.quote[0].close</code>.",
                            payload: `"indicators": {
  "quote": [{ "close": [224.50, 226.10, 225.80, 228.40, 229.20] }]
}`,
                            desc: "Raw JSON arrives in the agent's context window.",
                        },
                        {
                            title: "Extract 5 Closing Floats from Nested JSON",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Schema-free JSON extraction",
                            narrative:
                                "Nova Lite locates the <code>close</code> array inside the JSON payload and constructs an exact arithmetic mean expression for <code>calculator</code>.",
                            payload: `expression = "(224.50 + 226.10 + 225.80 + 228.40 + 229.20) / 5"`,
                            desc: "No brittle <code>resp['chart']['result'][0]['indicators']...</code> indexing code needed.",
                        },
                        {
                            title: "Compute Exact Mean ($226.80) in Calculator",
                            layer: "Prebuilt Tool 2",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "1134.0 / 5 = 226.80" },
                            meta: "Exact mean = 226.80",
                            narrative:
                                "<code>calculator</code> sums the 5 closes (<code>1134.0</code>) and divides by <code>5</code> to yield <code>226.80</code>.",
                            payload: `Result: 226.8`,
                            desc: "Prevents averaging mistakes common in pure LLM arithmetic.",
                        },
                        {
                            title: "Render Market Summary & Tool Sequence",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "UI displays the 5 closing prices, the $226.80 average, and the ordered <code>tool_sequence</code>.",
                            payload: `{
  "response": "AAPL 5-day average closing price is $226.80 across [224.50, 226.10, 225.80, 228.40, 229.20].",
  "tool_sequence": ["http_request(...)", "calculator(...)"]
}`,
                            desc: "End-to-end live ETL + math analysis in 15 lines of Python.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/08_multi_prebuilt_tools.py",
            code: `from strands import Agent
from strands.models.bedrock import BedrockModel
from strands_tools import calculator, http_request

def run_multi_prebuilt_tools_agent(task: str) -> dict:
    # Chain live HTTP fetching + exact SymPy calculation with zero custom tool code
    agent = Agent(
        model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
        tools=[http_request, calculator],
        system_prompt="You help with data analysis tasks.",
    )
    response = agent(task)
    tool_calls = [
        f"{block['toolUse']['name']}({block['toolUse']['input']})"
        for message in agent.messages
        for block in message["content"] if "toolUse" in block
    ]
    return {"task": task, "response": str(response), "tool_sequence": tool_calls}`,
            takeaways: [
                "<strong>LLM as Universal Adapter:</strong> Nova Lite extracts numbers from deeply nested REST JSON responses and pipes them straight into <code>calculator</code>.",
                "<strong>Least-Privilege Tool Sets:</strong> Notice the web service omits <code>file_write</code> from <code>tools=[...]</code> so public HTTP callers cannot touch server disk.",
                "<strong>Auditability via <code>tool_sequence</code>:</strong> Recording every URL fetched and expression evaluated makes data-analysis pipelines reproducible.",
            ],
        },

        /* ==================================================================
           09. Natural-Language AWS CLI (use_aws)
           ================================================================== */
        {
            id: "use-aws",
            number: "09",
            title: "☁️ Natural-Language AWS CLI (use_aws)",
            concept:
                "Prebuilt use_aws tool from strands_tools translating plain-English cloud questions into live boto3 service_name + operation_name + parameters calls under IAM guardrails.",
            endpoint: "POST /api/use-aws",
            explainerHref: "explanation/use-aws.html",
            actionLabel: "Run AWS Tool",
            busyLabel: "Executing boto3 call via strands_tools.use_aws…",
            nodes: [
                { kind: "1. Client", name: "Cloud Prompt", sub: "Plain-English AWS query" },
                { kind: "2. Bedrock", name: "API Translator", sub: "service + operation" },
                { kind: "3. Guardrail", name: "IAM + Read-Only", sub: "Mutating ops blocked" },
                { kind: "4. Boto3 SDK", name: "use_aws()", sub: "SigV4 AWS API call" },
                { kind: "5. Output", name: "Cloud Inventory", sub: "operations_executed" },
            ],
            scenarios: [
                {
                    label: "List All S3 Buckets",
                    chipLabel: "List S3 Buckets",
                    fields: [{ label: "AWS Resource Query", value: "List all S3 buckets in my account" }],
                    metrics: [
                        { k: "Boto3 Service", v: "s3" },
                        { k: "Operation", v: "list_buckets" },
                        { k: "IAM Posture", v: "ReadOnly Policy" },
                        { k: "Region", v: "us-east-1" },
                    ],
                    output:
                        "Here are the S3 buckets in your AWS account:\n\n1. techtoday-ai-artifacts-prod (Created: 2025-08-14)\n2. strands-agent-eval-datasets (Created: 2025-09-03)\n3. cloudtrail-audit-logs-useast1 (Created: 2025-04-21)\n\nAWS Operations Executed:\n• use_aws({'service_name': 's3', 'operation_name': 'list_buckets', 'parameters': {}, 'region': 'us-east-1', 'label': 'List all S3 buckets'})",
                    steps: [
                        {
                            title: "Ask Plain-English AWS Inventory Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #awsInput",
                            narrative:
                                "Instead of memorizing <code>aws s3api list-buckets --query ...</code> flags, the operator asks <code>List all S3 buckets in my account</code>.",
                            payload: `{
  "prompt": "List all S3 buckets in my account"
}`,
                            desc: "Natural-language cloud query enters the AWS assistant card.",
                        },
                        {
                            title: "Map English Intent to boto3 Service & Operation",
                            layer: "Bedrock Converse",
                            uiState: "submitting",
                            buttonText: "Mapping to boto3 operation…",
                            statusText: "Nova Lite resolving service_name='s3', operation_name='list_buckets'…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "use_aws structured schema",
                            narrative:
                                "Nova Lite translates the prompt into <code>use_aws</code>'s universal boto3 schema: <code>service_name=\"s3\"</code>, <code>operation_name=\"list_buckets\"</code>, <code>parameters={}</code>.",
                            payload: `{
  "toolUse": {
    "name": "use_aws",
    "input": {
      "service_name": "s3",
      "operation_name": "list_buckets",
      "parameters": {},
      "region": "us-east-1",
      "label": "List all S3 buckets"
    }
  }
}`,
                            desc: "One single <code>use_aws</code> tool schema unlocks hundreds of AWS services via <code>boto3.client(service_name)</code>.",
                        },
                        {
                            title: "Verify Read-Only Safety & IAM Permissions",
                            layer: "Safety Guardrail",
                            uiState: "processing",
                            statusText: "Confirming list_buckets is non-mutating and IAM-authorized…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Non-mutating list_* operation",
                            narrative:
                                "<code>use_aws</code> classifies <code>list_buckets</code> as a safe read operation. Mutating calls (like <code>delete_bucket</code>) trigger interactive confirmation, which headless servers automatically refuse—backed up by a read-only IAM role.",
                            payload: `# Defense in depth:
# Layer 1: use_aws mutating-op confirmation gate (refused when no TTY)
# Layer 2: EC2 / container IAM Role restricted to ReadOnlyAccess`,
                            desc: "Never rely on prompt instructions alone for cloud safety; enforce least-privilege IAM policies on the execution role.",
                        },
                        {
                            title: "Invoke boto3.client('s3').list_buckets()",
                            layer: "Boto3 AWS SDK",
                            uiState: "processing",
                            statusText: "Calling AWS S3 control plane over SigV4 HTTPS…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "s3.list_buckets() -> 3" },
                            meta: "AWS S3 API · HTTP 200",
                            narrative:
                                "<code>use_aws</code> dynamically dispatches <code>getattr(boto3.client('s3'), 'list_buckets')(**{})</code> and returns the bucket metadata JSON.",
                            payload: `{
  "Buckets": [
    { "Name": "techtoday-ai-artifacts-prod", "CreationDate": "2025-08-14T09:12:00Z" },
    { "Name": "strands-agent-eval-datasets", "CreationDate": "2025-09-03T14:40:11Z" },
    { "Name": "cloudtrail-audit-logs-useast1", "CreationDate": "2025-04-21T06:00:00Z" }
  ]
}`,
                            desc: "Live account metadata flows back into <code>agent.messages</code> as a <code>toolResult</code>.",
                        },
                        {
                            title: "Format Bucket Inventory & Audit Log",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · operations_executed logged",
                            narrative:
                                "Nova Lite summarizes the bucket names and creation dates while Python returns <code>operations_executed</code> for compliance auditing.",
                            payload: `{
  "prompt": "List all S3 buckets in my account",
  "operations_executed": [
    "use_aws({'service_name': 's3', 'operation_name': 'list_buckets', 'parameters': {}, 'region': 'us-east-1'})"
  ]
}`,
                            desc: "Operators see both the human summary and the exact boto3 call executed.",
                        },
                    ],
                },
                {
                    label: "Describe Running EC2 in us-west-2",
                    chipLabel: "Running EC2 (us-west-2)",
                    fields: [
                        {
                            label: "AWS Resource Query",
                            value: "Show all running EC2 instances in us-west-2 with their instance types",
                        },
                    ],
                    metrics: [
                        { k: "Boto3 Service", v: "ec2" },
                        { k: "Operation", v: "describe_instances" },
                        { k: "Filter Applied", v: "instance-state-name=running" },
                        { k: "Target Region", v: "us-west-2" },
                    ],
                    output:
                        "Running EC2 instances in us-west-2:\n\n• i-0a94f21c8e7b10432 — t3.medium (strands-demo-host, Private IP: 10.0.1.42)\n• i-0f31d88b4c2019aa7 — g5.xlarge (inference-worker-01, Private IP: 10.0.2.19)\n\nAWS Operations Executed:\n• use_aws({'service_name': 'ec2', 'operation_name': 'describe_instances', 'region': 'us-west-2', 'parameters': {'Filters': [{'Name': 'instance-state-name', 'Values': ['running']}]}})",
                    steps: [
                        {
                            title: "Query Regional EC2 Fleet State",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Region + state filter in plain English",
                            narrative:
                                "User asks for running EC2 instances specifically in <code>us-west-2</code>.",
                            payload: `{ "prompt": "Show all running EC2 instances in us-west-2 with their instance types" }`,
                            desc: "Tests nested boto3 <code>Filters</code> parameter construction and region override.",
                        },
                        {
                            title: "Construct EC2 describe_instances Filters",
                            layer: "Bedrock Converse",
                            uiState: "submitting",
                            buttonText: "Building boto3 EC2 filter…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "ec2.describe_instances",
                            narrative:
                                "Nova Lite constructs boto3's exact uppercase <code>Filters=[{\"Name\": \"instance-state-name\", \"Values\": [\"running\"]}]</code> structure and sets <code>region=\"us-west-2\"</code>.",
                            payload: `{
  "service_name": "ec2",
  "operation_name": "describe_instances",
  "region": "us-west-2",
  "parameters": {
    "Filters": [{ "Name": "instance-state-name", "Values": ["running"] }]
  }
}`,
                            desc: "Saves developers from looking up boto3's PascalCase parameter conventions.",
                        },
                        {
                            title: "Pass Read-Only Guardrail Check",
                            layer: "Safety Guardrail",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "describe_* -> read-only allowed",
                            narrative: "<code>describe_instances</code> is non-destructive and permitted by <code>ec2:DescribeInstances</code> IAM policy.",
                            payload: `IAM check: ec2:DescribeInstances on us-west-2 -> ALLOW`,
                            desc: "Destructive actions like <code>terminate_instances</code> remain blocked at both tool and IAM layers.",
                        },
                        {
                            title: "Execute Regional boto3 EC2 Call",
                            layer: "Boto3 AWS SDK",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "ec2 us-west-2 -> 2 running" },
                            meta: "ec2.us-west-2.amazonaws.com",
                            narrative: "<code>boto3.client('ec2', region_name='us-west-2')</code> returns Reservations JSON for 2 running instances.",
                            payload: `Reservations -> 2 instances: i-0a94f21c8e7b10432 (t3.medium), i-0f31d88b4c2019aa7 (g5.xlarge)`,
                            desc: "Verbose AWS Reservation envelopes are returned to the model for cleanup.",
                        },
                        {
                            title: "Summarize Instance IDs, Types & IPs",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Nova Lite distills 120+ lines of EC2 JSON into a crisp 2-bullet summary.",
                            payload: `{
  "response": "Running EC2 instances in us-west-2: i-0a94f21c8e7b10432 (t3.medium), i-0f31d88b4c2019aa7 (g5.xlarge).",
  "operations_executed": ["use_aws({'service_name': 'ec2', 'operation_name': 'describe_instances', ...})"]
}`,
                            desc: "Turns dense cloud API responses into instant operational visibility.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/09_use_aws.py",
            code: `from strands import Agent
from strands.models.bedrock import BedrockModel
from strands_tools import use_aws

def run_use_aws_agent(prompt: str = "List all S3 buckets in my account") -> dict:
    # Prebuilt use_aws exposes boto3 services (attach a ReadOnly IAM policy in production!)
    agent = Agent(
        model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
        tools=[use_aws],
        system_prompt="You are an AWS assistant that helps manage cloud resources.",
    )
    response = agent(prompt)
    ops = [
        f"{block['toolUse']['name']}({block['toolUse']['input']})"
        for message in agent.messages
        for block in message["content"] if "toolUse" in block
    ]
    return {"prompt": prompt, "response": str(response), "operations_executed": ops}`,
            takeaways: [
                "<strong>One Tool, Entire AWS SDK:</strong> <code>use_aws</code> multiplexes any <code>boto3</code> service, operation, parameter map, and region through one unified tool schema.",
                "<strong>Enforce IAM Least Privilege:</strong> Because calls execute against real AWS accounts, always scope the container's IAM role to read-only actions.",
                "<strong>Headless Confirmation Gate:</strong> <code>use_aws</code> prompts for confirmation on mutating/secret operations, which non-TTY web servers safely refuse.",
            ],
        },

        /* ==================================================================
           10. Stateful Class-Based Inventory Tools
           ================================================================== */
        {
            id: "class-based-tools",
            number: "10",
            title: "🏛️ Stateful Class-Based Inventory Tools",
            concept:
                "Shared-resource class pattern: InventoryTools encapsulates persistent state (self.products / shared inventory store) across bound @tool methods check_stock and update_stock.",
            endpoint: "POST /api/class-based-tools",
            explainerHref: "explanation/class-based-tools.html",
            actionLabel: "Execute Class Tool",
            busyLabel: "Mutating & verifying shared InventoryTools state…",
            nodes: [
                { kind: "1. Client", name: "Mutation Query", sub: "Update + confirm" },
                { kind: "2. Singleton", name: "InventoryTools()", sub: "Shared self.products" },
                { kind: "3. Method 1", name: "update_stock()", sub: "Mutates self state" },
                { kind: "4. Method 2", name: "check_stock()", sub: "Reads mutated state" },
                { kind: "5. Output", name: "State Snapshot", sub: "current_inventory dict" },
            ],
            scenarios: [
                {
                    label: "Restock PROD-456 to 25 & Confirm",
                    chipLabel: "Update PROD-456 → 25",
                    fields: [
                        {
                            label: "Class Tool Query",
                            value: "Update PROD-456 stock to 25 units, then confirm the new level",
                        },
                    ],
                    metrics: [
                        { k: "Initial PROD-456", v: "0 units (USB-C Cable)" },
                        { k: "Mutated PROD-456", v: "25 units ($12.99)" },
                        { k: "Bound Methods", v: "update_stock → check_stock" },
                        { k: "Shared Instance", v: "inventory = InventoryTools()" },
                    ],
                    output:
                        "PROD-456 (USB-C Cable) has been updated and verified:\n\n• Action: Updated PROD-456 from 0 to 25 units.\n• Confirmed Stock: USB-C Cable — 25 units at $12.99.\n• Live Inventory Snapshot: {'PROD-123': 15, 'PROD-456': 25, 'PROD-789': 8}\n\nTool Calls:\n1. update_stock({'product_id': 'PROD-456', 'quantity': 25})\n2. check_stock({'product_id': 'PROD-456'})",
                    steps: [
                        {
                            title: "Request State Mutation Followed by Read Verification",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #clsToolInput",
                            narrative:
                                "Standalone functions that re-create local dictionaries or open fresh DB connections on every call either lose mutations or exhaust connection pools. Grouping <code>@tool</code> methods on a class solves both.",
                            payload: `{
  "query": "Update PROD-456 stock to 25 units, then confirm the new level"
}`,
                            desc: "User asks to restock out-of-stock <code>PROD-456</code> to 25 units and immediately verify the persisted count.",
                        },
                        {
                            title: "Bind Methods from Shared InventoryTools Instance",
                            layer: "Shared Class Instance",
                            uiState: "submitting",
                            buttonText: "Binding inventory methods…",
                            statusText: "Attaching inventory.check_stock and inventory.update_stock…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "tools=[inventory.check_stock, inventory.update_stock]",
                            narrative:
                                "Module-level <code>inventory = InventoryTools()</code> holds <code>self.products</code> in memory (representing a shared DB connection pool). Both bound methods share the exact same <code>self</code> reference.",
                            payload: `# Shared instance state before mutation:
inventory.products = {
  "PROD-123": {"name": "Wireless Mouse", "quantity": 15, "price": 29.99},
  "PROD-456": {"name": "USB-C Cable",    "quantity": 0,  "price": 12.99},
  "PROD-789": {"name": "Laptop Stand",   "quantity": 8,  "price": 49.99}
}`,
                            desc: "Strands strips <code>self</code> from the reflected Bedrock JSON schema automatically when registering bound methods.",
                        },
                        {
                            title: "Call inventory.update_stock('PROD-456', 25)",
                            layer: "Write Method (@tool)",
                            uiState: "processing",
                            buttonText: "1/2 Mutating PROD-456…",
                            statusText: "Executing self.products['PROD-456']['quantity'] = 25…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "PROD-456: 0 -> 25" },
                            meta: "Turn 1 · update_stock",
                            narrative:
                                "Nova Lite calls <code>update_stock(product_id='PROD-456', quantity=25)</code>, mutating <code>self.products['PROD-456']['quantity']</code> in place from <code>0</code> to <code>25</code>.",
                            payload: `update_stock(self, product_id="PROD-456", quantity=25)
# self.products["PROD-456"]["quantity"] = 25
-> "Updated PROD-456 to 25 units"`,
                            desc: "Because <code>inventory</code> is a persistent object instance, the mutation survives across subsequent tool calls and HTTP requests.",
                        },
                        {
                            title: "Call inventory.check_stock('PROD-456') on Same self",
                            layer: "Read Method (@tool)",
                            uiState: "processing",
                            buttonText: "2/2 Confirming PROD-456…",
                            statusText: "Reading updated quantity from shared self.products…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "USB-C Cable: 25 @ $12.99" },
                            meta: "Turn 2 · check_stock sees 25",
                            narrative:
                                "To satisfy <em>\"then confirm the new level\"</em>, Nova Lite calls <code>check_stock('PROD-456')</code>, which reads the updated <code>25</code> units from the shared <code>self.products</code> store.",
                            payload: `check_stock(self, product_id="PROD-456")
-> "USB-C Cable: 25 units at $12.99"`,
                            desc: "Read-after-write consistency succeeds because both tools close over the same class instance.",
                        },
                        {
                            title: "Return Confirmation & Live Inventory Snapshot",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · current_inventory returned",
                            narrative:
                                "Flask returns the natural-language confirmation, the 2-step <code>tool_calls</code> list, and <code>current_inventory</code> proving <code>PROD-456</code> is now <code>25</code>.",
                            payload: `{
  "response": "Updated PROD-456 (USB-C Cable) to 25 units and confirmed: 25 units in stock at $12.99.",
  "tool_calls": [
    "update_stock({'product_id': 'PROD-456', 'quantity': 25})",
    "check_stock({'product_id': 'PROD-456'})"
  ],
  "current_inventory": { "PROD-123": 15, "PROD-456": 25, "PROD-789": 8 }
}`,
                            desc: "Class-based tools are the standard pattern for DB pools, authenticated HTTP sessions, and stateful caches.",
                        },
                    ],
                },
                {
                    label: "Audit PROD-123 & PROD-789 Catalog Value",
                    chipLabel: "Audit 123 & 789",
                    fields: [
                        {
                            label: "Class Tool Query",
                            value: "Check current stock and unit prices for PROD-123 and PROD-789",
                        },
                    ],
                    metrics: [
                        { k: "PROD-123", v: "Wireless Mouse (15 @ $29.99)" },
                        { k: "PROD-789", v: "Laptop Stand (8 @ $49.99)" },
                        { k: "Method Used", v: "2 × inventory.check_stock" },
                        { k: "DB Connections", v: "1 Shared Instance" },
                    ],
                    output:
                        "Current catalog levels from shared inventory:\n\n• PROD-123 (Wireless Mouse): 15 units at $29.99\n• PROD-789 (Laptop Stand): 8 units at $49.99\n\nTool Calls:\n1. check_stock({'product_id': 'PROD-123'})\n2. check_stock({'product_id': 'PROD-789'})",
                    steps: [
                        {
                            title: "Submit Multi-SKU Read Audit",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Read-only audit on shared instance",
                            narrative:
                                "User inspects prices and quantities for <code>PROD-123</code> and <code>PROD-789</code> without mutating stock.",
                            payload: `{ "query": "Check current stock and unit prices for PROD-123 and PROD-789" }`,
                            desc: "Tests selective read-only method choice when both read and write methods are bound.",
                        },
                        {
                            title: "Attach Shared InventoryTools Instance",
                            layer: "Shared Class Instance",
                            uiState: "submitting",
                            buttonText: "POST /api/class-based-tools…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Reuses existing inventory singleton",
                            narrative: "The handler reuses the module-level <code>inventory</code> object—no new connection pool or state re-init.",
                            payload: `tools = [inventory.check_stock, inventory.update_stock]`,
                            desc: "Any earlier <code>PROD-456</code> restock remains intact in <code>inventory.products</code>.",
                        },
                        {
                            title: "Skip update_stock (No Mutation Requested)",
                            layer: "Planner Decision",
                            uiState: "processing",
                            nodeStates: ["done", "done", "idle", "active", "idle"],
                            nodeSubs: { 2: "Skipped (read-only query)" },
                            meta: "Selects check_stock × 2",
                            narrative: "Nova Lite leaves <code>update_stock</code> idle and emits two <code>check_stock</code> calls.",
                            payload: `toolUse -> check_stock("PROD-123"), check_stock("PROD-789")`,
                            desc: "Clear method docstrings ensure read queries never accidentally mutate state.",
                        },
                        {
                            title: "Read Prices & Quantities from self.products",
                            layer: "Read Method (@tool)",
                            uiState: "processing",
                            nodeStates: ["done", "done", "idle", "tool", "idle"],
                            nodeSubs: { 3: "15 @ $29.99, 8 @ $49.99" },
                            meta: "2 lookups on shared dict",
                            narrative:
                                "<code>check_stock</code> returns <code>Wireless Mouse: 15 units at $29.99</code> and <code>Laptop Stand: 8 units at $49.99</code>.",
                            payload: `PROD-123 -> "Wireless Mouse: 15 units at $29.99"
PROD-789 -> "Laptop Stand: 8 units at $49.99"`,
                            desc: "Both lookups share the single in-memory store.",
                        },
                        {
                            title: "Return Audit Summary & Snapshot",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "idle", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "UI renders product names, stock counts, and unit prices.",
                            payload: `{
  "response": "Wireless Mouse (PROD-123): 15 units at $29.99; Laptop Stand (PROD-789): 8 units at $49.99.",
  "tool_calls": ["check_stock({'product_id': 'PROD-123'})", "check_stock({'product_id': 'PROD-789'})"]
}`,
                            desc: "Demonstrates clean separation of read vs write methods on one shared resource.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/10_class_based_tools.py",
            code: `from strands import Agent, tool
from strands.models.bedrock import BedrockModel

class InventoryTools:
    """Grouped inventory tools sharing a single state / DB pool."""
    def __init__(self):
        self.products = {
            "PROD-123": {"name": "Wireless Mouse", "quantity": 15, "price": 29.99},
            "PROD-456": {"name": "USB-C Cable",    "quantity": 0,  "price": 12.99},
            "PROD-789": {"name": "Laptop Stand",   "quantity": 8,  "price": 49.99},
        }

    @tool
    def check_stock(self, product_id: str) -> str:
        """Check the current stock level and price for a product."""
        p = self.products.get(product_id)
        return f"{p['name']}: {p['quantity']} units at \${p['price']}" if p else f"Product {product_id} not found"

    @tool
    def update_stock(self, product_id: str, quantity: int) -> str:
        """Update product stock quantity."""
        self.products[product_id]["quantity"] = quantity
        return f"Updated {product_id} to {quantity} units"

inventory = InventoryTools()  # Shared stateful instance
agent = Agent(model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
              tools=[inventory.check_stock, inventory.update_stock])`,
            takeaways: [
                "<strong>Connection-Pool Friendly:</strong> Class-based tools initialize heavy clients (RDS pools, Redis, HTTP sessions) once in <code>__init__</code> instead of per tool call.",
                "<strong>Automatic <code>self</code> Filtering:</strong> Strands omits <code>self</code> from the Bedrock JSON schema when reflecting bound <code>@tool</code> methods.",
                "<strong>Read-After-Write Consistency:</strong> Mutating <code>self.products</code> in <code>update_stock</code> is immediately visible to <code>check_stock</code> in the next turn.",
            ],
        },

        /* ==================================================================
           11. Async Parallel Warehouse Tools
           ================================================================== */
        {
            id: "async-tools",
            number: "11",
            title: "⚡ Async Parallel Warehouse Tools",
            concept:
                "Non-blocking @tool async def check_warehouse_inventory(product_id, warehouse) executed via await agent.invoke_async()—cutting 3 × 2s warehouse probes from ~6.0s sequential to ~2.1s parallel.",
            endpoint: "POST /api/async-tools",
            explainerHref: "explanation/async-tools.html",
            actionLabel: "Run Async Parallel",
            busyLabel: "Awaiting concurrent east/west/central coroutines (~2s)…",
            nodes: [
                { kind: "1. Client", name: "Fulfillment Query", sub: "3 warehouses check" },
                { kind: "2. Event Loop", name: "invoke_async()", sub: "asyncio.run() in Flask" },
                { kind: "3. Bedrock", name: "3 × toolUse Batch", sub: "east, west, central" },
                { kind: "4. Parallel I/O", name: "asyncio.sleep(2)", sub: "3 coroutines @ ~2.1s" },
                { kind: "5. Output", name: "Ship Decision", sub: "Sum + elapsed timer" },
            ],
            scenarios: [
                {
                    label: "Ship 100 × PROD-123 (135 Available · ~2.1s)",
                    chipLabel: "100 × PROD-123 (Can Ship)",
                    fields: [
                        {
                            label: "Multi-Warehouse Fulfillment Query",
                            value: "Can we ship 100 units of PROD-123? Check all warehouses: east, west, and central.",
                        },
                    ],
                    metrics: [
                        { k: "East + West + Central", v: "45 + 30 + 60 = 135" },
                        { k: "Can Ship 100?", v: "Yes (+35 surplus)" },
                        { k: "Parallel Wall Time", v: "2.1 s (3 coroutines)" },
                        { k: "Sequential Baseline", v: "~6.0 s (2.9× slower)" },
                    ],
                    output:
                        "Yes, we can ship 100 units of PROD-123! Across all three warehouses we have 135 units total (35 units remaining after fulfillment):\n\n• East Warehouse: 45 units\n• West Warehouse: 30 units\n• Central Warehouse: 60 units\n\n⚡ Parallel Tool Duration: 2.1s (vs ~6.0s sequential)",
                    steps: [
                        {
                            title: "Ask Multi-Region Warehouse Fulfillment Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Input · #asyncToolInput",
                            narrative:
                                "Checking 3 regional warehouse APIs that each take <code>2 seconds</code> of network I/O would cost <strong>6 seconds</strong> sequentially. Async tools collapse all 3 waits into a single ~2-second window.",
                            payload: `{
  "query": "Can we ship 100 units of PROD-123? Check all warehouses: east, west, and central."
}`,
                            desc: "User asks whether 100 units of <code>PROD-123</code> can be fulfilled across <code>east</code>, <code>west</code>, and <code>central</code>.",
                        },
                        {
                            title: "Enter Async Event Loop via agent.invoke_async()",
                            layer: "Asyncio Runtime",
                            uiState: "submitting",
                            buttonText: "Starting asyncio.run()…",
                            statusText: "Flask launching asyncio.run(run_async_tools_agent(query))…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "start = time.time() · await agent.invoke_async()",
                            narrative:
                                "Flask bridges sync HTTP into Python's event loop with <code>asyncio.run(...)</code>, recording <code>start = time.time()</code> before awaiting <code>agent.invoke_async(query)</code>.",
                            payload: `start = time.time()
response = await agent.invoke_async(query)
elapsed = round(time.time() - start, 1)`,
                            desc: "Using <code>async def</code> on the <code>@tool</code> + <code>await agent.invoke_async()</code> enables non-blocking concurrent scheduling.",
                        },
                        {
                            title: "Nova Lite Emits 3 Warehouse toolUse Blocks Together",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            statusText: "Nova Lite batching east, west, and central lookups in Turn 1…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Turn 1 · 3 parallel toolUse blocks",
                            narrative:
                                "Because none of the three warehouse checks depend on another's result, Nova Lite requests all three in a single Converse turn.",
                            payload: `"content": [
  { "toolUse": { "name": "check_warehouse_inventory", "input": { "product_id": "PROD-123", "warehouse": "east" } } },
  { "toolUse": { "name": "check_warehouse_inventory", "input": { "product_id": "PROD-123", "warehouse": "west" } } },
  { "toolUse": { "name": "check_warehouse_inventory", "input": { "product_id": "PROD-123", "warehouse": "central" } } }
]`,
                            desc: "Concurrent execution requires both multi-tool emission from the model and async coroutine scheduling in the SDK.",
                        },
                        {
                            title: "Run 3 × await asyncio.sleep(2) Concurrently (~2.0s)",
                            layer: "Concurrent Coroutines",
                            uiState: "processing",
                            buttonText: "Awaiting 3 warehouses concurrently…",
                            statusText: "east (45), west (30), central (60) resolving in parallel (~2s)…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "45 + 30 + 60 in ~2.0s" },
                            meta: "Wall-clock I/O = max(2s, 2s, 2s) = 2.0s",
                            narrative:
                                "All three <code>check_warehouse_inventory</code> coroutines yield at <code>await asyncio.sleep(2)</code> simultaneously and wake up together 2 seconds later.",
                            payload: `# Concurrent coroutine completions at t ≈ 2.0s:
east    -> {"warehouse": "east",    "product_id": "PROD-123", "quantity": 45}
west    -> {"warehouse": "west",    "product_id": "PROD-123", "quantity": 30}
central -> {"warehouse": "central", "product_id": "PROD-123", "quantity": 60}`,
                            desc: "A blocking <code>time.sleep(2)</code> would freeze the event loop for 6s; <code>await asyncio.sleep(2)</code> overlaps all three waits.",
                        },
                        {
                            title: "Aggregate 135 Units & Report 2.1s Parallel Duration",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · parallel_duration_seconds = 2.1",
                            narrative:
                                "Nova Lite sums <code>45 + 30 + 60 = 135 &gt;= 100</code>, confirms shipment is feasible, and returns <code>parallel_duration_seconds</code>.",
                            payload: `{
  "response": "Yes, we can ship 100 units of PROD-123! Total available is 135 units (east: 45, west: 30, central: 60).",
  "parallel_duration_seconds": 2.1,
  "tool_calls": [
    "check_warehouse_inventory({'product_id': 'PROD-123', 'warehouse': 'east'})",
    "check_warehouse_inventory({'product_id': 'PROD-123', 'warehouse': 'west'})",
    "check_warehouse_inventory({'product_id': 'PROD-123', 'warehouse': 'central'})"
  ]
}`,
                            desc: "Fan-out microservice calls finish in the latency of the slowest single branch instead of the sum of all branches.",
                        },
                    ],
                },
                {
                    label: "Ship 50 × PROD-456 (37 Available · Shortfall)",
                    chipLabel: "50 × PROD-456 (Shortfall)",
                    fields: [
                        {
                            label: "Multi-Warehouse Fulfillment Query",
                            value: "Do we have 50 units of PROD-456 across east, west, and central warehouses?",
                        },
                    ],
                    metrics: [
                        { k: "East + West + Central", v: "12 + 0 + 25 = 37" },
                        { k: "Can Ship 50?", v: "No (13-unit shortfall)" },
                        { k: "Parallel Wall Time", v: "2.1 s (3 coroutines)" },
                        { k: "Speedup vs Sync", v: "~3× Faster" },
                    ],
                    output:
                        "No, we cannot fulfill 50 units of PROD-456 right now. Total stock across all warehouses is 37 units (short by 13 units):\n\n• East Warehouse: 12 units\n• West Warehouse: 0 units\n• Central Warehouse: 25 units\n\n⚡ Parallel Tool Duration: 2.1s",
                    steps: [
                        {
                            title: "Query PROD-456 Across All Three Warehouses",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Inventory shortfall scenario",
                            narrative: "User checks if 50 units of <code>PROD-456</code> can be sourced across <code>east</code>, <code>west</code>, and <code>central</code>.",
                            payload: `{ "query": "Do we have 50 units of PROD-456 across east, west, and central warehouses?" }`,
                            desc: "Tests concurrent aggregation when combined stock falls below the requested threshold.",
                        },
                        {
                            title: "Launch Async Agent Invocation",
                            layer: "Asyncio Runtime",
                            uiState: "submitting",
                            buttonText: "Running invoke_async()…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "await agent.invoke_async()",
                            narrative: "Event loop starts timing the async agent run.",
                            payload: `await agent.invoke_async(query)`,
                            desc: "Non-blocking execution begins.",
                        },
                        {
                            title: "Emit 3 Concurrent PROD-456 Warehouse Calls",
                            layer: "Bedrock Converse",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "3 × toolUse (PROD-456)",
                            narrative: "Nova Lite emits parallel lookups for <code>east</code>, <code>west</code>, and <code>central</code>.",
                            payload: `check_warehouse_inventory("PROD-456", "east" | "west" | "central")`,
                            desc: "All three calls scheduled in one batch.",
                        },
                        {
                            title: "Resolve East (12), West (0), Central (25) in ~2s",
                            layer: "Concurrent Coroutines",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "12 + 0 + 25 = 37 (<50)" },
                            meta: "37 total units found",
                            narrative:
                                "After a single 2-second parallel wait, the warehouses report <code>12</code>, <code>0</code>, and <code>25</code> units respectively.",
                            payload: `east -> 12, west -> 0, central -> 25  # sum = 37`,
                            desc: "West warehouse has 0 units; combined stock is 13 units short.",
                        },
                        {
                            title: "Report 13-Unit Shortfall & 2.1s Elapsed Time",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 2.1s total",
                            narrative: "Agent clearly explains the 13-unit shortfall and per-warehouse breakdown.",
                            payload: `{
  "response": "No — only 37 units of PROD-456 are available across east (12), west (0), and central (25), leaving a 13-unit shortfall.",
  "parallel_duration_seconds": 2.1
}`,
                            desc: "Fast failure detection lets operations teams trigger restocking immediately.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/11_async_tools.py",
            code: `import asyncio, time
from strands import Agent, tool
from strands.models.bedrock import BedrockModel

@tool
async def check_warehouse_inventory(product_id: str, warehouse: str) -> dict:
    """Check inventory at a specific warehouse (east, west, central)."""
    await asyncio.sleep(2)  # Non-blocking 2s network I/O simulation
    data = {
        "east":    {"PROD-123": 45, "PROD-456": 12},
        "west":    {"PROD-123": 30, "PROD-456": 0},
        "central": {"PROD-123": 60, "PROD-456": 25},
    }
    return {"warehouse": warehouse, "product_id": product_id,
            "quantity": data.get(warehouse, {}).get(product_id, 0)}

async def run_async_tools_agent(query: str) -> dict:
    agent = Agent(model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
                  tools=[check_warehouse_inventory])
    start = time.time()
    response = await agent.invoke_async(query)  # Runs all 3 tool calls concurrently (~2s vs ~6s)
    return {"query": query, "response": str(response),
            "parallel_duration_seconds": round(time.time() - start, 1)}`,
            takeaways: [
                "<strong><code>O(max)</code> vs <code>O(sum)</code> Latency:</strong> Parallel async tools reduce <code>N</code> independent 2-second API lookups from <code>2N</code> seconds down to ~2 seconds.",
                "<strong>Never Block the Event Loop:</strong> Inside <code>async def</code> tools, always use non-blocking clients (<code>httpx.AsyncClient</code>, <code>aioboto3</code>, <code>asyncio.sleep</code>) rather than blocking <code>requests</code> or <code>time.sleep</code>.",
                "<strong><code>agent.invoke_async()</code>:</strong> Pair <code>async def</code> tools with <code>await agent.invoke_async(query)</code> so Strands awaits tool coroutines concurrently.",
            ],
        },

        /* ==================================================================
           12. Multi-Tool Travel Assistant Capstone
           ================================================================== */
        {
            id: "travel-assistant",
            number: "12",
            title: "🌍 Multi-Tool Travel Assistant Capstone",
            concept:
                "Capstone 4-tool orchestrator combining get_weather_forecast, suggest_packing_list, estimate_trip_cost (INR), and prebuilt calculator under a structured travel-planner system_prompt.",
            endpoint: "POST /api/travel-assistant",
            explainerHref: "explanation/travel-assistant.html",
            actionLabel: "Plan Entire Trip",
            busyLabel: "Orchestrating weather → packing → INR cost → calculator…",
            nodes: [
                { kind: "1. Tool 1", name: "get_weather_forecast", sub: "City °C + conditions" },
                { kind: "2. Tool 2", name: "suggest_packing_list", sub: "Weather-driven gear" },
                { kind: "3. Tool 3", name: "estimate_trip_cost", sub: "Stay + Food + Local ₹" },
                { kind: "4. Tool 4", name: "calculator", sub: "INR budget delta" },
                { kind: "5. Output", name: "Trip Plan + Verdict", sub: "workflow_steps trace" },
            ],
            scenarios: [
                {
                    label: "Goa · 3 Days · 3 Travellers · ₹20,000 Budget",
                    chipLabel: "Goa (3d / 3 ppl / ₹20k)",
                    fields: [
                        {
                            label: "Travel Planning Query",
                            value: "I'm going to Goa for 3 days with 2 friends. My budget is 20000 rupees. What should I pack, and does it fit my budget?",
                        },
                    ],
                    metrics: [
                        { k: "Goa Weather", v: "32°C / 26°C (Showers)" },
                        { k: "3-Person Cost", v: "₹23,700 (₹7,900/person)" },
                        { k: "vs ₹20,000 Budget", v: "₹3,700 Over Group Budget" },
                        { k: "Chained Tools", v: "4 Tools Orchestrated" },
                    ],
                    output:
                        "🌴 3-Day Goa Trip Plan (You + 2 Friends = 3 Travellers)\n\n1. Weather: 32°C high / 26°C low — humid, occasional showers.\n2. Packing List: 4 sets of clothes, toiletries, phone charger, light cotton clothing, sunscreen, sunglasses, reusable water bottle, compact umbrella, quick-dry footwear.\n3. Estimated Group Cost (INR):\n   • Stay (₹3,500 × 3 nights): ₹10,500\n   • Food (₹1,200 × 3 days × 3 travellers): ₹10,800\n   • Local Travel (₹800 × 3 days): ₹2,400\n   • Total Group Cost: ₹23,700 (₹7,900 per person)\n4. Budget Verdict: Total group cost (₹23,700) exceeds a ₹20,000 group budget by ₹3,700—though if ₹20,000 is your personal share (₹7,900/person), you fit comfortably with ₹12,100 to spare!",
                    steps: [
                        {
                            title: "Tool 1: Fetch Goa 3-Day Weather Forecast",
                            layer: "Step 1 · Weather Tool",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "get_weather_forecast(city='Goa', days=3)",
                            narrative:
                                "User asks about a 3-day Goa trip with 2 friends (<strong>3 travellers total</strong>) and a <code>₹20,000</code> budget. Guided by <code>system_prompt</code> (<em>\"check the weather first\"</em>), Nova Lite starts with <code>get_weather_forecast('Goa', 3)</code>.",
                            payload: `get_weather_forecast(city="Goa", days=3)
-> {
  "city": "Goa",
  "days": 3,
  "high_c": 32,
  "low_c": 26,
  "conditions": "humid, occasional showers"
}`,
                            desc: "Notice the agent infers <code>travellers = 1 + 2 = 3</code> from <em>\"with 2 friends\"</em> and begins with weather data needed by the packing tool.",
                        },
                        {
                            title: "Tool 2: Pipe Weather into suggest_packing_list()",
                            layer: "Step 2 · Packing Tool",
                            uiState: "submitting",
                            buttonText: "2/4 Building Goa packing list…",
                            statusText: "Piping 32°C/26°C + 'humid, occasional showers' into suggest_packing_list…",
                            nodeStates: ["done", "tool", "idle", "idle", "idle"],
                            nodeSubs: { 1: "9 tropical + rain items" },
                            meta: "high_c=32 (>=30) + 'showers' rule triggered",
                            narrative:
                                "Nova Lite feeds Tool 1's exact output (<code>high_c=32, low_c=26, days=3, conditions='humid, occasional showers'</code>) into <code>suggest_packing_list</code>, triggering both the heat (<code>&gt;=30°C</code>) and rain (<code>shower</code>) branches.",
                            payload: `suggest_packing_list(high_c=32, low_c=26, days=3, conditions="humid, occasional showers")
-> [
  "4 sets of clothes", "toiletries", "phone charger",
  "light cotton clothing", "sunscreen", "sunglasses", "reusable water bottle",
  "compact umbrella", "quick-dry footwear"
]`,
                            desc: "Cross-tool data flow ensures packing advice directly reflects Goa's humidity and showers.",
                        },
                        {
                            title: "Tool 3: Estimate Itemized INR Trip Cost (3 Travellers)",
                            layer: "Step 3 · Cost Tool",
                            uiState: "processing",
                            buttonText: "3/4 Estimating INR trip cost…",
                            statusText: "Computing Goa stay (₹10,500) + food (₹10,800) + local travel (₹2,400)…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "total_inr: ₹23,700" },
                            meta: "estimate_trip_cost('Goa', days=3, travellers=3)",
                            narrative:
                                "Next, Nova Lite calls <code>estimate_trip_cost(city='Goa', days=3, travellers=3)</code>: stay <code>3500*3 = ₹10,500</code>, food <code>1200*3*3 = ₹10,800</code>, local travel <code>800*3 = ₹2,400</code>, totaling <code>₹23,700</code>.",
                            payload: `estimate_trip_cost(city="Goa", days=3, travellers=3)
-> {
  "city": "Goa", "days": 3, "travellers": 3,
  "stay_inr": 10500,
  "food_inr": 10800,
  "local_travel_inr": 2400,
  "total_inr": 23700
}`,
                            desc: "Domain pricing logic lives cleanly in Python while the LLM handles entity extraction (<code>travellers=3</code>).",
                        },
                        {
                            title: "Tool 4: Verify Budget Delta with Prebuilt Calculator",
                            layer: "Step 4 · Budget Math",
                            uiState: "processing",
                            buttonText: "4/4 Checking ₹20,000 budget…",
                            statusText: "Running calculator for 23700 - 20000 and 23700 / 3…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "23700 - 20000 = +3700" },
                            meta: "strands_tools.calculator · exact INR delta",
                            narrative:
                                "Combining custom and prebuilt tools, Nova Lite invokes <code>calculator</code> to verify the exact budget difference (<code>23700 - 20000 = 3700</code> over group budget; <code>23700 / 3 = 7900</code> per person).",
                            payload: `calculator(expression="23700 - 20000") -> 3700
calculator(expression="23700 / 3")     -> 7900.0`,
                            desc: "Hybrid custom + prebuilt tool composition keeps budget comparisons 100% arithmetic-accurate.",
                        },
                        {
                            title: "Synthesize Concise Itinerary, Checklist & Budget Verdict",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 4 workflow_steps logged",
                            narrative:
                                "Nova Lite delivers the weather summary, 9-item packing checklist, itemized INR table, and budget verdict, while Flask returns <code>workflow_steps</code>.",
                            payload: `{
  "workflow_steps": [
    "get_weather_forecast({'city': 'Goa', 'days': 3})",
    "suggest_packing_list({'high_c': 32, 'low_c': 26, 'days': 3, 'conditions': 'humid, occasional showers'})",
    "estimate_trip_cost({'city': 'Goa', 'days': 3, 'travellers': 3})",
    "calculator({'expression': '23700 - 20000'})"
  ]
}`,
                            desc: "Capstone pattern uniting system prompts, multi-turn state piping, custom domain tools, and prebuilt utilities.",
                        },
                    ],
                },
                {
                    label: "Manali · 4 Days · 2 Travellers · ₹30,000 Budget",
                    chipLabel: "Manali Snow (4d / 2 ppl / ₹30k)",
                    fields: [
                        {
                            label: "Travel Planning Query",
                            value: "Plan a 4-day trip to Manali for 2 people on a 30000 rupee budget. What should we pack and are we within budget?",
                        },
                    ],
                    metrics: [
                        { k: "Manali Weather", v: "14°C / 3°C (Chance of Snow)" },
                        { k: "2-Person Cost", v: "₹24,000 (₹12,000/person)" },
                        { k: "vs ₹30,000 Budget", v: "Fits! ₹6,000 Under Budget" },
                        { k: "Snow Gear Rules", v: "Thermals + Boots + Gloves" },
                    ],
                    output:
                        "🏔️ 4-Day Manali Trip Plan (2 Travellers)\n\n1. Weather: 14°C high / 3°C low — cold, chance of snow.\n2. Winter Packing List: 5 sets of clothes, toiletries, phone charger, warm jacket, thermal layer, gloves, woollen cap, waterproof boots.\n3. Estimated Cost (INR):\n   • Stay (₹2,800 × 4 nights): ₹11,200\n   • Food (₹1,200 × 4 days × 2 travellers): ₹9,600\n   • Local Travel (₹800 × 4 days): ₹3,200\n   • Total Cost: ₹24,000 (₹12,000 per person)\n4. Budget Verdict: Yes! ₹24,000 fits comfortably inside your ₹30,000 budget with ₹6,000 to spare.",
                    steps: [
                        {
                            title: "Tool 1: Fetch Manali Alpine Weather Forecast",
                            layer: "Step 1 · Weather Tool",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "get_weather_forecast('Manali', 4)",
                            narrative:
                                "User plans a 4-day Manali trip for 2 people with a <code>₹30,000</code> budget. Tool 1 returns alpine conditions: <code>14°C / 3°C, cold, chance of snow</code>.",
                            payload: `get_weather_forecast(city="Manali", days=4)
-> { "city": "Manali", "days": 4, "high_c": 14, "low_c": 3, "conditions": "cold, chance of snow" }`,
                            desc: "Completely different climate branch from Goa.",
                        },
                        {
                            title: "Tool 2: Generate Cold & Snow Packing List",
                            layer: "Step 2 · Packing Tool",
                            uiState: "submitting",
                            buttonText: "2/4 Generating snow gear list…",
                            nodeStates: ["done", "tool", "idle", "idle", "idle"],
                            nodeSubs: { 1: "Thermals + waterproof boots" },
                            meta: "low_c <= 15 and 'snow' rules triggered",
                            narrative:
                                "<code>low_c=3 (&lt;=15)</code> adds <code>warm jacket</code> &amp; <code>thermal layer</code>, while <code>\"snow\"</code> adds <code>gloves</code>, <code>woollen cap</code>, and <code>waterproof boots</code>.",
                            payload: `suggest_packing_list(high_c=14, low_c=3, days=4, conditions="cold, chance of snow")
-> ["5 sets of clothes", "toiletries", "phone charger", "warm jacket", "thermal layer", "gloves", "woollen cap", "waterproof boots"]`,
                            desc: "Deterministic Python rules guarantee critical winter safety items are never omitted.",
                        },
                        {
                            title: "Tool 3: Compute 4-Day Manali Cost in INR",
                            layer: "Step 3 · Cost Tool",
                            uiState: "processing",
                            buttonText: "3/4 Calculating INR budget…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "total_inr: ₹24,000" },
                            meta: "Stay ₹11,200 + Food ₹9,600 + Local ₹3,200",
                            narrative:
                                "<code>estimate_trip_cost('Manali', 4, 2)</code> computes <code>2800*4 + 1200*4*2 + 800*4 = ₹24,000</code>.",
                            payload: `{
  "stay_inr": 11200,
  "food_inr": 9600,
  "local_travel_inr": 3200,
  "total_inr": 24000
}`,
                            desc: "Exact INR breakdown returned as structured dict.",
                        },
                        {
                            title: "Tool 4: Calculate ₹6,000 Surplus via Calculator",
                            layer: "Step 4 · Budget Math",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "30000 - 24000 = ₹6,000" },
                            meta: "₹6,000 remaining buffer",
                            narrative: "<code>calculator('30000 - 24000')</code> confirms a <code>₹6,000</code> budget surplus.",
                            payload: `calculator(expression="30000 - 24000") -> 6000`,
                            desc: "Confirms the trip is well within the ₹30,000 cap.",
                        },
                        {
                            title: "Deliver Complete Manali Plan & Surplus Verdict",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Fits budget (+₹6,000)",
                            narrative: "UI renders the winter packing checklist, ₹24,000 breakdown, and ₹6,000 surplus confirmation.",
                            payload: `{
  "response": "Manali 4-day trip for 2 costs ₹24,000 (₹6,000 under your ₹30,000 budget). Pack thermals, warm jacket, gloves, woollen cap, and waterproof boots.",
  "workflow_steps": ["get_weather_forecast(...)", "suggest_packing_list(...)", "estimate_trip_cost(...)", "calculator(...)"]
}`,
                            desc: "Same 4-tool agent seamlessly adapts across coastal monsoon and Himalayan snow trips.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/12_travel_assistant.py",
            code: `from strands import Agent, tool
from strands.models.bedrock import BedrockModel
from strands_tools import calculator

@tool
def get_weather_forecast(city: str, days: int) -> dict:
    """Get the weather forecast for a city over a number of days."""
    forecasts = {
        "goa":    {"high_c": 32, "low_c": 26, "conditions": "humid, occasional showers"},
        "manali": {"high_c": 14, "low_c": 3,  "conditions": "cold, chance of snow"},
    }
    return {"city": city, "days": days, **forecasts.get(city.lower(), {"high_c": 28, "low_c": 20, "conditions": "moderate"})}

@tool
def estimate_trip_cost(city: str, days: int, travellers: int = 1) -> dict:
    """Estimate the cost of a trip in Indian rupees."""
    per_night = {"goa": 3500, "bangalore": 3000, "jaipur": 2500, "manali": 2800}
    stay, food, local = per_night.get(city.lower(), 3000) * days, 1200 * days * travellers, 800 * days
    return {"stay_inr": stay, "food_inr": food, "local_travel_inr": local, "total_inr": stay + food + local}

agent = Agent(
    model=BedrockModel(model_id="amazon.nova-lite-v1:0"),
    tools=[get_weather_forecast, suggest_packing_list, estimate_trip_cost, calculator],
    system_prompt="You are a practical travel assistant. Check weather first, suggest packing, estimate cost, and verify budget.",
)`,
            takeaways: [
                "<strong>Hybrid Tool Composition:</strong> Production agents routinely mix proprietary domain tools (<code>estimate_trip_cost</code>) with prebuilt utilities (<code>calculator</code>).",
                "<strong>Workflow Guardrails via <code>system_prompt</code>:</strong> Explicitly stating the preferred order (<em>weather → packing → cost → budget</em>) keeps multi-tool chains predictable.",
                "<strong>Implicit Entity Resolution:</strong> Nova Lite translates conversational phrasing like <em>\"going with 2 friends\"</em> into <code>travellers=3</code> before calling downstream pricing tools.",
            ],
        },
    ],
};
