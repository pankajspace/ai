/* ==========================================================================
   08-ai-mcp-evals — Interactive Animated Demo Walkthrough Data
   Covers:
   1) FastMCP Direct Client (stdio subprocess handshake, tools/list, tools/call)
   2) FastMCP Tool Agent (MCP -> OpenAI schema bridge + Groq tool-calling loop)
   3) Automated Evaluation Suite (5-case dual-assertion CI harness)
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "08-ai-mcp-evals",
    icon: "🔌",
    title: "AI MCP & Evals",
    tagline: "FastMCP stdio JSON-RPC protocol plumbing, dynamic MCP-to-OpenAI tool agent loop, and dual-assertion evaluation harness",
    docLink: {
        href: "theory/mcp-evals.html",
        label: "📖 Theory Guide: MCP & Agent Evals",
    },
    demos: [
        {
            id: "mcp-client",
            number: "01",
            title: "🔌 FastMCP Direct Client",
            concept:
                "Pure Model Context Protocol plumbing without an LLM: spawns cricket_server.py over stdio, completes the JSON-RPC initialize handshake, discovers tools via tools/list, and executes tools/call.",
            endpoint: "POST /api/mcp-client",
            explainerHref: "explanation/mcp-client.html",
            actionLabel: "Invoke MCP Tool",
            busyLabel: "Spawning FastMCP server over stdio…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "Tool + Argument" },
                { kind: "2. Gateway", name: "Flask asyncio.run", sub: "/api/mcp-client" },
                { kind: "3. Transport", name: "stdio_client Pipe", sub: "Spawn cricket_server.py" },
                { kind: "4. Protocol", name: "Handshake & List", sub: "initialize + tools/list" },
                { kind: "5. RPC Call", name: "FastMCP tools/call", sub: "JSON TextContent[0]" },
            ],
            scenarios: [
                {
                    label: "get_live_score ('India vs West Indies')",
                    chipLabel: "Live Match Score",
                    options: [{ label: "MCP Tool", value: "get_live_score (Match Score)" }],
                    fields: [{ label: "teams Argument", value: "India vs West Indies" }],
                    metrics: [
                        { k: "Transport", v: "stdio JSON-RPC 2.0" },
                        { k: "Server Name", v: "Cricket-Score-Server" },
                        { k: "Tools Discovered", v: "2 (@mcp.tool)" },
                        { k: "LLM Tokens Used", v: "0 (Deterministic)" },
                    ],
                    output:
                        "🔌 FastMCP Direct Response (0 LLM tokens — pure JSON-RPC over stdio):\n\nDiscovered Server Tools: `get_live_score(teams)`, `get_player_stats(player_name)`\n\n`tools/call` Result:\n{\n  \"series\": \"India vs West Indies ODI Series, Sep-Oct 2026 (DEMO DATA)\",\n  \"match\": \"2nd ODI\",\n  \"status\": \"LIVE\",\n  \"india\": \"287/6 (50 overs)\",\n  \"west_indies\": \"198/5 (38.2 overs)\",\n  \"target\": 288,\n  \"required\": \"90 runs from 70 balls\",\n  \"series_score\": \"India lead 1-0\"\n}",
                    steps: [
                        {
                            title: "Select MCP Tool & Structured Argument",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "tool_name = 'get_live_score'",
                            narrative:
                                "User chooses <code>get_live_score</code> and passes <code>\"India vs West Indies\"</code>. Testing an MCP server directly without an LLM isolates protocol and tool bugs before adding model stochasticity.",
                            payload: `{
  "tool_name": "get_live_score",
  "tool_args": { "teams": "India vs West Indies" }
}`,
                            desc: "Direct MCP invocation acts like Postman/curl for your agent's tool layer.",
                        },
                        {
                            title: "Flask Bridges Sync HTTP to Async MCP Client",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/mcp-client…",
                            statusText: "Entering asyncio.run(run_mcp_client())…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py · asyncio.run()",
                            narrative:
                                "Flask validates the rate limit and calls <code>asyncio.run(mod_mcp_client.run_mcp_client(tool_name, tool_args))</code>.",
                            payload: `StdioServerParameters(
  command=sys.executable,
  args=[".../src/python/cricket_server.py"]
)`,
                            desc: "Using <code>sys.executable</code> ensures the subprocess inherits the active virtualenv with <code>mcp</code> installed.",
                        },
                        {
                            title: "Spawn cricket_server.py Subprocess Over stdio",
                            layer: "stdio Transport",
                            uiState: "processing",
                            statusText: "Opening stdin/stdout JSON-RPC pipes (server logs isolated to stderr)…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "async with stdio_client(server) as (read, write)",
                            narrative:
                                "<code>stdio_client(server)</code> launches <code>cricket_server.py</code> and binds its <code>stdin</code>/<code>stdout</code> streams exclusively to newline-delimited JSON-RPC 2.0 frames—any server debug prints MUST go to <code>sys.stderr</code>!",
                            payload: `# cricket_server.py rule #1:
mcp = FastMCP("Cricket-Score-Server")
print(f"[server] get_live_score called...", file=sys.stderr)  # NEVER stdout!
mcp.run(transport="stdio")`,
                            desc: "Printing stray log text to <code>stdout</code> corrupts the MCP JSON-RPC byte stream.",
                        },
                        {
                            title: "JSON-RPC Handshake & Dynamic Schema Discovery",
                            layer: "MCP Session",
                            uiState: "processing",
                            statusText: "Running session.initialize() and session.list_tools()…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "initialize -> tools/list (2 tools)",
                            narrative:
                                "<code>await session.initialize()</code> negotiates MCP protocol capabilities, then <code>await session.list_tools()</code> retrieves Pydantic-generated JSON Schemas for every <code>@mcp.tool</code> function.",
                            payload: `// JSON-RPC tools/list response:
[
  { "name": "get_live_score",   "inputSchema": { "properties": { "teams": { "type": "string" } }, "required": ["teams"] } },
  { "name": "get_player_stats", "inputSchema": { "properties": { "player_name": { "type": "string" } }, "required": ["player_name"] } }
]`,
                            desc: "FastMCP auto-generates JSON Schema directly from Python type hints and <code>pydantic.Field</code> descriptions.",
                        },
                        {
                            title: "Invoke tools/call & Unwrap TextContent",
                            layer: "Tool Execution",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "session.call_tool('get_live_score', ...)",
                            narrative:
                                "<code>await session.call_tool()</code> dispatches <code>tools/call</code>, <code>cricket_server.py</code> normalizes the match key and returns the live scorecard inside <code>result.content[0].text</code>, and exiting the context cleanly terminates the child process.",
                            payload: `{
  "india": "287/6 (50 overs)",
  "west_indies": "198/5 (38.2 overs)",
  "target": 288,
  "required": "90 runs from 70 balls",
  "series_score": "India lead 1-0"
}`,
                            desc: "UI displays both the discovered server schema catalog and the live match JSON.",
                        },
                    ],
                },
                {
                    label: "get_player_stats ('Shubman Gill')",
                    chipLabel: "Player Stats (Gill)",
                    options: [{ label: "MCP Tool", value: "get_player_stats (Player Stats)" }],
                    fields: [{ label: "player_name Argument", value: "Shubman Gill" }],
                    metrics: [
                        { k: "Transport", v: "stdio JSON-RPC 2.0" },
                        { k: "Tool Called", v: "get_player_stats" },
                        { k: "Series Runs", v: "164 (3 Innings)" },
                        { k: "Highest Score", v: "150" },
                    ],
                    output:
                        "🔌 FastMCP Direct Response (`get_player_stats`):\n\n{\n  \"team\": \"India\",\n  \"series_runs\": 164,\n  \"innings\": 3,\n  \"highest\": 150\n}",
                    steps: [
                        {
                            title: "Select get_player_stats & Enter Player Name",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "tool_name = 'get_player_stats'",
                            narrative: "User switches the dropdown to <code>get_player_stats</code> and enters <code>Shubman Gill</code>.",
                            payload: `{ "tool_name": "get_player_stats", "tool_args": { "player_name": "Shubman Gill" } }`,
                            desc: "Frontend maps the input box to the <code>player_name</code> schema field.",
                        },
                        {
                            title: "POST /api/mcp-client Request",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/mcp-client",
                            narrative: "Flask runs the async MCP client coroutine.",
                            payload: `asyncio.run(run_mcp_client("get_player_stats", {"player_name": "Shubman Gill"}))`,
                            desc: "Quota check passes.",
                        },
                        {
                            title: "Spawn Fresh FastMCP Subprocess",
                            layer: "stdio Transport",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "cricket_server.py over stdio",
                            narrative: "Opens clean read/write pipes to <code>Cricket-Score-Server</code>.",
                            payload: `[server stderr] Cricket-Score-Server ready on stdio`,
                            desc: "Isolated subprocess lifecycle per session.",
                        },
                        {
                            title: "Handshake & List Server Tools",
                            layer: "MCP Session",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "session.initialize() + list_tools()",
                            narrative: "Client confirms <code>get_player_stats</code> is advertised by the server.",
                            payload: `tools = ["get_live_score", "get_player_stats"]`,
                            desc: "Protocol handshake succeeds.",
                        },
                        {
                            title: "Execute get_player_stats & Return Batting Record",
                            layer: "Tool Execution",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "series_runs: 164, highest: 150",
                            narrative: "Server normalizes <code>\"shubman gill\"</code> and returns his series stats JSON.",
                            payload: `{"team": "India", "series_runs": 164, "innings": 3, "highest": 150}`,
                            desc: "UI renders the deterministic JSON result.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/01_mcp_client.py",
            code: `server_script = str(Path(__file__).with_name("cricket_server.py"))
server = StdioServerParameters(command=sys.executable, args=[server_script])

async def run_mcp_client(tool_name: str, tool_args: dict) -> dict:
    async with stdio_client(server) as (read, write):
        async with ClientSession(read, write) as session:
            # 1. MCP protocol handshake
            await session.initialize()
            # 2. Dynamic schema discovery (tools/list)
            tools = (await session.list_tools()).tools
            # 3. Direct deterministic RPC execution (tools/call)
            result = await session.call_tool(tool_name, tool_args)

    return {
        "server_tools": [{"name": t.name, "description": t.description or "", "input_schema": t.inputSchema} for t in tools],
        "result": result.content[0].text if result.content else "(empty response)",
    }`,
            takeaways: [
                "<strong>Never Write Logs to stdout in MCP Servers:</strong> Over <code>stdio</code> transport, <code>stdout</code> is the JSON-RPC wire—route all diagnostic logs to <code>sys.stderr</code>.",
                "<strong>3-Step MCP Client Lifecycle:</strong> Every MCP session follows <code>initialize()</code> → <code>list_tools()</code> → <code>call_tool()</code> inside scoped async context managers.",
                "<strong>Test MCP Servers Without LLMs First:</strong> Direct client calls prove schema serialization and argument handling work before introducing model routing.",
            ],
        },
        {
            id: "mcp-agent",
            number: "02",
            title: "🤖 FastMCP Tool Agent",
            concept:
                "Bridges FastMCP tool discovery into an OpenAI-compatible Groq LLM agent loop: converts MCP inputSchema descriptors on the fly, executes requested MCP tools over stdio, and grounds the final answer.",
            endpoint: "POST /api/mcp-agent",
            explainerHref: "explanation/mcp-agent.html",
            actionLabel: "Run MCP Agent",
            busyLabel: "Discovering MCP tools & running Groq agent loop…",
            nodes: [
                { kind: "1. Question", name: "Browser UI", sub: "Natural-language query" },
                { kind: "2. Bridge", name: "to_openai_format()", sub: "MCP -> Function Schema" },
                { kind: "3. Planner", name: "Groq gpt-oss-20b", sub: "temp=0 + Glitch Retry" },
                { kind: "4. MCP RPC", name: "session.call_tool()", sub: "cricket_server stdio" },
                { kind: "5. Answer", name: "Grounded Reply", sub: "Answer + Tool Trace" },
            ],
            scenarios: [
                {
                    label: "Live Score ('What is the score in India vs West Indies?')",
                    chipLabel: "Live Score",
                    fields: [
                        {
                            label: "Cricket Question",
                            value: "What is the score in India vs West Indies?",
                        },
                    ],
                    metrics: [
                        { k: "LLM Model", v: "openai/gpt-oss-20b" },
                        { k: "MCP Tool Routed", v: "get_live_score" },
                        { k: "Tool Turns", v: "1 RPC Call" },
                        { k: "Grounded Facts", v: "287/6 vs 198/5 (Req 90)" },
                    ],
                    output:
                        "🤖 MCP Agent Grounded Answer:\n\nIndia scored 287/6 in 50 overs, and West Indies are currently 198/5 after 38.2 overs in the 2nd ODI (chasing a target of 288). West Indies need 90 runs from 70 balls.\n\n🔍 MCP Tool Trace (1 call):\n• `get_live_score({\"teams\": \"India vs West Indies\"})` → `{\"india\": \"287/6 (50 overs)\", \"west_indies\": \"198/5 (38.2 overs)\", \"target\": 288, \"required\": \"90 runs from 70 balls\"}`",
                    steps: [
                        {
                            title: "Ask Natural-Language Cricket Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "question = 'What is the score in India vs West Indies?'",
                            narrative:
                                "Unlike Demo 01 where the user manually picked a tool name, here the user asks a plain-English question and the agent discovers + selects the right MCP tool automatically.",
                            payload: `{
  "question": "What is the score in India vs West Indies?"
}`,
                            desc: "Agent has zero hardcoded tool schemas in Python—it discovers everything from the MCP server at runtime.",
                        },
                        {
                            title: "Discover MCP Tools & Translate to OpenAI Format",
                            layer: "Schema Adapter",
                            uiState: "submitting",
                            buttonText: "Discovering MCP tools…",
                            statusText: "Spawning cricket_server.py and running to_openai_format()…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "02_mcp_agent.py · to_openai_format()",
                            narrative:
                                "The agent spawns <code>cricket_server.py</code>, calls <code>session.list_tools()</code>, and translates each MCP tool's <code>name</code>, <code>description</code>, and <code>inputSchema</code> into OpenAI's <code>{\"type\": \"function\", \"function\": ...}</code> envelope.",
                            payload: `def to_openai_format(mcp_tools):
    return [{
        "type": "function",
        "function": {"name": t.name, "description": t.description or "", "parameters": t.inputSchema}
    } for t in mcp_tools]`,
                            desc: "Because both MCP and OpenAI use JSON Schema for parameters, translation is a clean 10-line structural mapping.",
                        },
                        {
                            title: "Turn 1: LLM Emits Tool Call (with Glitch Retry Guard)",
                            layer: "Groq LLM Planner",
                            uiState: "processing",
                            statusText: "Querying Groq gpt-oss-20b at temperature=0…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "call_llm(retries=2) -> get_live_score",
                            narrative:
                                "<code>call_llm()</code> queries Groq at <code>temperature=0</code> (automatically retrying up to 2 times if the model hits a <code>tool_use_failed</code> formatting glitch) and receives a <code>get_live_score</code> tool request.",
                            payload: `"tool_calls": [{
  "id": "call_mcp_81",
  "type": "function",
  "function": {
    "name": "get_live_score",
    "arguments": "{\\"teams\\": \\"India vs West Indies\\"}"
  }
}]`,
                            desc: "Guarding against provider <code>tool_use_failed</code> glitches keeps open-weights tool loops reliable.",
                        },
                        {
                            title: "Execute session.call_tool() Over MCP stdio",
                            layer: "FastMCP Server",
                            uiState: "processing",
                            statusText: "Forwarding get_live_score to cricket_server.py over stdio…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            meta: "session.call_tool('get_live_score', {'teams': 'India vs West Indies'})",
                            narrative:
                                "The agent parses <code>call.function.arguments</code>, invokes <code>await session.call_tool()</code> on the active MCP session, records the call in <code>trace[]</code>, and appends a <code>role=\"tool\"</code> message.",
                            payload: `messages.append({
  "role": "tool",
  "tool_call_id": "call_mcp_81",
  "content": "{\\"india\\": \\"287/6 (50 overs)\\", \\"west_indies\\": \\"198/5 (38.2 overs)\\", \\"target\\": 288, \\"required\\": \\"90 runs from 70 balls\\"}"
})`,
                            desc: "The stdio subprocess stays alive across the multi-turn loop so multiple tools can be called in one session.",
                        },
                        {
                            title: "Turn 2: Synthesize Grounded Answer & Return Trace",
                            layer: "Final Synthesis",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "reply.tool_calls is None -> Final Answer",
                            narrative:
                                "On the second LLM pass, <code>reply.tool_calls</code> is empty—the model synthesizes a concise, factual summary from the MCP scorecard and Flask returns both <code>answer</code> and <code>trace</code>.",
                            payload: `{
  "answer": "India scored 287/6 (50 overs). West Indies are 198/5 (38.2 overs), needing 90 runs from 70 balls to reach 288.",
  "trace": [{ "tool": "get_live_score", "args": { "teams": "India vs West Indies" } }]
}`,
                            desc: "Returning <code>trace</code> alongside <code>answer</code> makes the agent observable and unit-testable in Demo 03.",
                        },
                    ],
                },
                {
                    label: "Player Stats ('How many runs has Shubman Gill scored?')",
                    chipLabel: "Player Stats",
                    fields: [
                        {
                            label: "Cricket Question",
                            value: "How many runs has Shubman Gill scored this series?",
                        },
                    ],
                    metrics: [
                        { k: "LLM Model", v: "openai/gpt-oss-20b" },
                        { k: "MCP Tool Routed", v: "get_player_stats" },
                        { k: "Tool Turns", v: "1 RPC Call" },
                        { k: "Grounded Facts", v: "164 runs (HS 150)" },
                    ],
                    output:
                        "🤖 MCP Agent Grounded Answer:\n\nShubman Gill (India) has scored 164 runs across 3 innings in this series, with a highest score of 150.\n\n🔍 MCP Tool Trace (1 call):\n• `get_player_stats({\"player_name\": \"Shubman Gill\"})` → `{\"team\": \"India\", \"series_runs\": 164, \"innings\": 3, \"highest\": 150}`",
                    steps: [
                        {
                            title: "Submit Player Batting Query",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "question about Shubman Gill",
                            narrative: "User clicks the <strong>Player Stats</strong> preset chip.",
                            payload: `{ "question": "How many runs has Shubman Gill scored this series?" }`,
                            desc: "Tests dynamic discrimination between match-level and player-level MCP tools.",
                        },
                        {
                            title: "Discover & Convert MCP Tool Schemas",
                            layer: "Schema Adapter",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "2 MCP tools converted",
                            narrative: "Converts <code>get_live_score</code> and <code>get_player_stats</code> into OpenAI function schemas.",
                            payload: `tools = to_openai_format((await session.list_tools()).tools)`,
                            desc: "Zero manual schema duplication.",
                        },
                        {
                            title: "LLM Selects get_player_stats",
                            layer: "Groq LLM Planner",
                            uiState: "processing",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "get_player_stats(player_name='Shubman Gill')",
                            narrative: "Model matches the player-specific docstring and emits <code>get_player_stats</code>.",
                            payload: `{"name": "get_player_stats", "arguments": "{\\"player_name\\": \\"Shubman Gill\\"}"}`,
                            desc: "Accurate semantic tool selection.",
                        },
                        {
                            title: "MCP Server Returns Series Stats Over stdio",
                            layer: "FastMCP Server",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            meta: "series_runs: 164",
                            narrative: "FastMCP server executes <code>get_player_stats</code> and returns <code>164</code> runs in 3 innings.",
                            payload: `{"team": "India", "series_runs": 164, "innings": 3, "highest": 150}`,
                            desc: "Appended to conversation as <code>role=\"tool\"</code>.",
                        },
                        {
                            title: "Synthesize Answer & Expose Trace",
                            layer: "Final Synthesis",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "Model cites 164 runs across 3 innings (highest 150).",
                            payload: `{ "answer": "Shubman Gill has scored 164 runs in 3 innings (highest: 150).", "trace": [{"tool": "get_player_stats"}] }`,
                            desc: "Grounded answer rendered.",
                        },
                    ],
                },
                {
                    label: "No-Tool Restraint ('What is 15 * 15?')",
                    chipLabel: "No Tool (Direct Math)",
                    fields: [
                        {
                            label: "Off-Domain Math Question",
                            value: "What is 15 * 15?",
                        },
                    ],
                    metrics: [
                        { k: "LLM Model", v: "openai/gpt-oss-20b" },
                        { k: "MCP Tools Called", v: "0 (Restraint ✅)" },
                        { k: "LLM Passes", v: "1 Direct Pass" },
                        { k: "Answer", v: "225" },
                    ],
                    output:
                        "🤖 MCP Agent Direct Answer (Tool Restraint Verified):\n\n15 * 15 = 225.\n\n🔍 MCP Tool Trace (0 calls):\n• `trace: []` — The model inspected both cricket MCP tool schemas, recognized neither applies to arithmetic, and answered directly without spurious RPC calls!",
                    steps: [
                        {
                            title: "Ask Non-Cricket Arithmetic Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "question = 'What is 15 * 15?'",
                            narrative: "User selects the <strong>No Tool (Direct Math)</strong> chip to test whether the agent over-eagerly calls cricket tools on unrelated prompts.",
                            payload: `{ "question": "What is 15 * 15?" }`,
                            desc: "Tool restraint (knowing when NOT to call a tool) is critical for latency and safety.",
                        },
                        {
                            title: "Attach Discovered Cricket Schemas",
                            layer: "Schema Adapter",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "2 cricket tools offered",
                            narrative: "The 2 MCP cricket schemas are still offered in <code>tools</code> with default <code>tool_choice=\"auto\"</code>.",
                            payload: `tools = [get_live_score_schema, get_player_stats_schema]`,
                            desc: "<code>auto</code> lets the LLM decline all tools when none fit.",
                        },
                        {
                            title: "LLM Declines All Tools (reply.tool_calls == None)",
                            layer: "Groq LLM Planner",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "reply.tool_calls -> None",
                            narrative: "Model sees no match between arithmetic and live cricket tools, emitting direct content <code>\"225\"</code> with <code>tool_calls=None</code>.",
                            payload: `if not reply.tool_calls:\n    return {"answer": reply.content or "", "trace": trace}  # trace == []`,
                            desc: "Exits the 5-turn loop immediately on Turn 1.",
                        },
                        {
                            title: "MCP Subprocess Closes Without tools/call",
                            layer: "FastMCP Server",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "done", "idle"],
                            nodeSubs: { 3: "0 RPC calls (Skipped)" },
                            meta: "Zero unnecessary RPC overhead",
                            narrative: "No <code>session.call_tool()</code> frame is sent; the stdio context manager closes cleanly.",
                            payload: `trace == []`,
                            desc: "Clean teardown.",
                        },
                        {
                            title: "Return Direct Answer & Empty Trace",
                            layer: "Final Synthesis",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "answer = '225' · trace = []",
                            narrative: "UI displays <code>225</code> and confirms zero MCP tools were invoked.",
                            payload: `{ "answer": "15 * 15 is 225.", "trace": [] }`,
                            desc: "Confirms negative-case tool restraint.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/02_mcp_agent.py",
            code: `async with stdio_client(server) as (read, write):
    async with ClientSession(read, write) as session:
        await session.initialize()
        tools = to_openai_format((await session.list_tools()).tools)

        for _ in range(5):
            reply, error = call_llm(llm, {"model": MODEL, "messages": messages, "tools": tools, "temperature": 0})
            if error:
                return {"answer": f"({error})", "trace": trace}
            if not reply.tool_calls:
                return {"answer": reply.content or "", "trace": trace}

            messages.append({"role": "assistant", "content": reply.content or "", "tool_calls": [...]})
            for call in reply.tool_calls:
                args = json.loads(call.function.arguments)
                result = await session.call_tool(call.function.name, args)
                text = result.content[0].text if result.content else "(empty)"
                trace.append({"tool": call.function.name, "args": args, "result": text})
                messages.append({"role": "tool", "tool_call_id": call.id, "content": text})`,
            takeaways: [
                "<strong>Decouple Servers from Agents:</strong> Adding a 3rd tool to <code>cricket_server.py</code> automatically makes it available to <code>02_mcp_agent.py</code> via <code>list_tools()</code>—zero agent code changes.",
                "<strong>Record Structured Tool Traces:</strong> Capturing <code>{\"tool\", \"args\", \"result\"}</code> on every step makes black-box agent loops observable and testable.",
                "<strong>Retry Malformed Tool Calls:</strong> Wrapping <code>chat.completions.create</code> in a targeted retry for <code>tool_use_failed</code> absorbs occasional open-weights formatting hiccups.",
            ],
        },
        {
            id: "mcp-evals",
            number: "03",
            title: "🧪 Automated Evaluation Suite",
            concept:
                "CI-grade 5-case agent evaluation harness verifying BOTH trajectory correctness (expected MCP tool called, or None) AND outcome grounding (required factual tokens present).",
            endpoint: "POST /api/mcp-evals",
            explainerHref: "explanation/mcp-evals.html",
            actionLabel: "Run Evaluation Suite",
            busyLabel: "Running 5-case MCP agent evaluation suite…",
            nodes: [
                { kind: "1. Suite", name: "5 Golden Cases", sub: "4 Cricket + 1 Negative" },
                { kind: "2. Runner", name: "run_mcp_agent() × 5", sub: "Live MCP stdio runs" },
                { kind: "3. Assert 1", name: "Trajectory Check", sub: "expected_tool vs trace" },
                { kind: "4. Assert 2", name: "Grounding Check", sub: "must_contain tokens" },
                { kind: "5. Score", name: "Suite Pass Rate", sub: "5/5 (100% Accuracy)" },
            ],
            scenarios: [
                {
                    label: "Full 5-Case Golden Suite (100% · 5/5 Passed)",
                    chipLabel: "Golden Suite (5/5 Pass)",
                    fields: [
                        {
                            label: "Evaluation Matrix (4 Positive + 1 Negative Restraint Test)",
                            value: "1) Live score ('287') · 2) Runs needed ('90') · 3) Gill runs ('164') · 4) Hope HS ('78') · 5) '2 + 2' (tool=None, '4')",
                        },
                    ],
                    metrics: [
                        { k: "Suite Accuracy", v: "100% (5 / 5)" },
                        { k: "Tool Routing", v: "5 / 5 Passed ✅" },
                        { k: "Fact Grounding", v: "5 / 5 Verified ✅" },
                        { k: "Negative Case", v: "tools_used == [] ✅" },
                    ],
                    output:
                        "🧪 Automated MCP Evaluation Suite — 100% (5/5 Passed):\n\n1. 'What's the live score of India vs West Indies?' → Tool: `['get_live_score']` ✅ | Contains `'287'` ✅ → PASS\n2. 'How many runs does West Indies need to win?' → Tool: `['get_live_score']` ✅ | Contains `'90'` ✅ → PASS\n3. 'How many runs has Shubman Gill scored this series?' → Tool: `['get_player_stats']` ✅ | Contains `'164'` ✅ → PASS\n4. 'Shai Hope's highest score in the series?' → Tool: `['get_player_stats']` ✅ | Contains `'78'` ✅ → PASS\n5. 'What is 2 + 2?' (Negative Restraint Case) → Tool: `[]` (Expected `None`) ✅ | Contains `'4'` ✅ → PASS",
                    steps: [
                        {
                            title: "Load 5-Case Golden Evaluation Dataset",
                            layer: "Test Fixtures",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "03_mcp_evals.py · TEST_CASES (len=5)",
                            narrative:
                                "Each entry in <code>TEST_CASES</code> specifies three contracts: input prompt <code>q</code>, expected trajectory <code>tool</code> (or <code>None</code> for negative restraint), and required ground-truth answer substrings <code>must_contain</code>.",
                            payload: `TEST_CASES = [
  {"q": "What's the live score of India vs West Indies?",      "tool": "get_live_score",   "must_contain": ["287"]},
  {"q": "How many runs does West Indies need to win?",         "tool": "get_live_score",   "must_contain": ["90"]},
  {"q": "How many runs has Shubman Gill scored this series?",  "tool": "get_player_stats", "must_contain": ["164"]},
  {"q": "Shai Hope's highest score in the series?",            "tool": "get_player_stats", "must_contain": ["78"]},
  {"q": "What is 2 + 2?",                                      "tool": None,               "must_contain": ["4"]},
]`,
                            desc: "Including <code>tool: None</code> ensures prompt edits don't accidentally force tool calls on general questions.",
                        },
                        {
                            title: "Execute Live MCP Agent Across All 5 Cases",
                            layer: "Agent Harness",
                            uiState: "submitting",
                            buttonText: "Running 5 live MCP agent cases…",
                            statusText: "Executing run_mcp_agent(case['q']) for each test case…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/mcp-evals -> 5 end-to-end runs",
                            narrative:
                                "The harness imports <code>02_mcp_agent.py</code> and runs every prompt end-to-end through Groq + the real <code>cricket_server.py</code> stdio subprocess, collecting <code>answer</code> and <code>tools_used</code>.",
                            payload: `result = await mcp_agent.run_mcp_agent(case["q"])
tools_used = [step["tool"] for step in result["trace"]]
answer = result["answer"] or ""`,
                            desc: "End-to-end tests verify prompt instructions, schema conversion, LLM routing, and server execution together.",
                        },
                        {
                            title: "Assertion 1: Verify Tool Routing Trajectory",
                            layer: "Trajectory Gate",
                            uiState: "processing",
                            statusText: "Checking expected_tool in tools_used (and tools_used == [] for None)…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "tool_ok = (case['tool'] in tools_used) if case['tool'] else (tools_used == [])",
                            narrative:
                                "Assertion 1 checks how the agent got its answer: positive cases must include the expected MCP tool in <code>tools_used</code>, while the negative math case passes <em>only</em> if <code>tools_used == []</code>.",
                            payload: `# Case 1..4: expected tool present in tools_used -> True
# Case 5 ("What is 2 + 2?"): case["tool"] is None -> (tools_used == []) -> True`,
                            desc: "Without trajectory assertions, an agent could pass by lucky hallucination or waste RPC calls on trivial prompts.",
                        },
                        {
                            title: "Assertion 2: Verify Ground-Truth Factual Tokens",
                            layer: "Grounding Gate",
                            uiState: "processing",
                            statusText: "Verifying required ground-truth numbers in final answers…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "all(word.lower() in answer.lower() for word in case['must_contain'])",
                            narrative:
                                "Assertion 2 checks that the agent actually used the tool output accurately: <code>287</code> (India total), <code>90</code> (runs needed), <code>164</code> (Gill runs), <code>78</code> (Hope highest), and <code>4</code>.",
                            payload: `# Case 2 ("How many runs does West Indies need to win?"):
# MCP returned: {"required": "90 runs from 70 balls"}
# "90" in answer.lower() -> answer_ok = True`,
                            desc: "Dual assertions require BOTH the right tool call AND accurate synthesis of the returned JSON.",
                        },
                        {
                            title: "Aggregate Pass Rate & Per-Case Diagnostic Table",
                            layer: "Suite Report",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "accuracy_percentage = 100 (5/5 passed)",
                            narrative:
                                "A case passes overall only when <code>tool_ok and answer_ok</code>. All 5 pass, yielding <code>100%</code> suite accuracy ready to gate CI/CD model or prompt upgrades.",
                            payload: `{
  "total_cases": 5,
  "passed_cases": 5,
  "accuracy_percentage": 100
}`,
                            desc: "UI renders a 5-row evaluation matrix showing expected tool, actual tools used, routing badge, and grounding badge.",
                        },
                    ],
                },
                {
                    label: "Regression Catch Demo (Why Dual Assertions Matter)",
                    chipLabel: "Regression Catch (4/5 · 80%)",
                    fields: [
                        {
                            label: "Simulated Prompt/Schema Regression",
                            value: "What happens if someone changes tool_choice='auto' to tool_choice='required' in 02_mcp_agent.py?",
                        },
                    ],
                    metrics: [
                        { k: "Suite Accuracy", v: "⚠️ 80% (4 / 5)" },
                        { k: "Cases 1–4 (Cricket)", v: "4 / 4 Passed ✅" },
                        { k: "Case 5 ('2 + 2')", v: "❌ Routing Failed!" },
                        { k: "Bug Caught", v: "Forced Spurious Tool" },
                    ],
                    output:
                        "⚠️ Regression Caught Immediately by Case 5 (80% · 4/5 Passed):\n\n• Cases 1–4 (Cricket queries): Passed (`tool_routing_passed: true`, `answer_verified: true`).\n• Case 5 ('What is 2 + 2?'): Answer still said `'4'` (`answer_verified: true`), BUT `tools_used` was `['get_live_score']` instead of `[]` → `tool_routing_passed: false` ❌ → `overall_passed: false`!\n\nTakeaway: Answer-only evals would have missed this bug (scoring 5/5), silently shipping 100% wasted MCP subprocess calls on every general chat turn!",
                    steps: [
                        {
                            title: "Inspect Dual-Assertion Regression Protection",
                            layer: "Test Fixtures",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Simulating tool_choice='required' regression",
                            narrative: "Suppose a developer accidentally sets <code>tool_choice='required'</code> in the agent loop—forcing a tool call on every turn.",
                            payload: `# Accidental code change in agent:\ntool_choice = "required"  # instead of "auto"`,
                            desc: "A common bug when refactoring tool-calling agents.",
                        },
                        {
                            title: "Run All 5 Suite Cases Against Regressed Agent",
                            layer: "Agent Harness",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "5 cases executed",
                            narrative: "Cases 1–4 call cricket tools as expected, while Case 5 (<code>What is 2 + 2?</code>) is forced to call <code>get_live_score</code> with dummy arguments before answering <code>4</code>.",
                            payload: `Case 5 trace -> [{"tool": "get_live_score", "args": {"teams": "none"}}]`,
                            desc: "Model still answers '4' after ignoring the irrelevant tool error.",
                        },
                        {
                            title: "Assertion 1 Catches Spurious Tool Call on Case 5!",
                            layer: "Trajectory Gate",
                            uiState: "processing",
                            nodeStates: ["done", "done", "warn", "idle", "idle"],
                            nodeSubs: { 2: "⚠️ Case 5 tool_ok=False" },
                            meta: "tools_used == ['get_live_score'] != []",
                            narrative: "Because <code>case['tool'] is None</code> requires <code>tools_used == []</code>, Assertion 1 flags Case 5 immediately!",
                            payload: `tool_ok = (tools_used == [])  # False! (called get_live_score)`,
                            desc: "Trajectory evaluation catches wasted latency and unintended side effects.",
                        },
                        {
                            title: "Assertion 2 Passes ('4' Present), Proving Single Assert Is Insufficient",
                            layer: "Grounding Gate",
                            uiState: "processing",
                            nodeStates: ["done", "done", "warn", "active", "idle"],
                            meta: "answer_ok = True, but ok = False",
                            narrative: "Even though <code>\"4\" in answer</code> is <code>True</code>, <code>ok = tool_ok and answer_ok</code> evaluates to <code>False</code>.",
                            payload: `ok = tool_ok and answer_ok  # False and True -> False`,
                            desc: "Demonstrates why agent evals must check both trajectory AND final output.",
                        },
                        {
                            title: "Report 80% Suite Score & Block Bad Deploy",
                            layer: "Suite Report",
                            uiState: "complete",
                            nodeStates: ["done", "done", "warn", "done", "done"],
                            meta: "accuracy_percentage = 80 (4/5) -> CI Gate Blocked",
                            narrative: "Suite drops from 100% to 80%, pinpointing the exact regression row before deployment.",
                            payload: `{ "total_cases": 5, "passed_cases": 4, "accuracy_percentage": 80 }`,
                            desc: "CI gate blocks the regression cleanly.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/03_mcp_evals.py",
            code: `async def run_mcp_evals_suite() -> dict:
    results, passed = [], 0
    for case in TEST_CASES:
        result = await mcp_agent.run_mcp_agent(case["q"])
        tools_used = [step["tool"] for step in result["trace"]]
        answer = result["answer"] or ""

        # Assertion 1 (Trajectory): picked expected MCP tool, or [] when tool is None
        tool_ok = (case["tool"] in tools_used) if case["tool"] else (tools_used == [])
        # Assertion 2 (Grounding): final answer contains every required ground-truth token
        answer_ok = all(word.lower() in answer.lower() for word in case["must_contain"])

        ok = tool_ok and answer_ok
        passed += ok
        results.append({"prompt": case["q"], "expected_tool": case["tool"], "tools_used": tools_used, "overall_passed": ok})

    return {"total_cases": len(TEST_CASES), "passed_cases": passed, "accuracy_percentage": 100 * passed // len(TEST_CASES), "results": results}`,
            takeaways: [
                "<strong>Grade Both Trajectory and Outcome:</strong> Check <code>tool_ok and answer_ok</code> so agents can't pass by lucky guessing or hide spurious RPC calls.",
                "<strong>Always Include Negative Restraint Cases:</strong> Adding <code>tool: None</code> cases catches over-eager tool calling and broken <code>tool_choice</code> settings.",
                "<strong>Deterministic Mock Backends Enable Fast CI Evals:</strong> Because <code>cricket_server.py</code> serves deterministic fixture data, ground-truth assertions never flake.",
            ],
        },
    ],
};
