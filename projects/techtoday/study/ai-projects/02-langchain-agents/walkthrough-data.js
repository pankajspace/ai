/* ==========================================================================
   02-langchain-agents — Interactive Animated Demo Walkthrough Data
   Covers: 1) LangChain Summarizer  2) Memory Chat  3) OpenAI Tool Agent
           4) LangChain One-Tool Agent  5) LangChain Multi-Tool Agent
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "02-langchain-agents",
    icon: "🦜",
    title: "LangChain & Agents",
    tagline: "LCEL prompt chains, conversation memory buffers, manual OpenAI function calling, and multi-tool ReAct agents",
    docLink: {
        href: "theory/langchain-agents.html",
        label: "📖 Theory Guide: LangChain & Agents",
    },
    demos: [
        {
            id: "summarizer",
            number: "01",
            title: "📝 LangChain Summarizer",
            concept:
                "Declarative LangChain Expression Language (LCEL) pipe chain: ChatPromptTemplate | ChatOpenAI(temperature=0.3) | StrOutputParser.",
            endpoint: "POST /api/summarize",
            explainerHref: "explanation/summarizer.html",
            actionLabel: "Summarize Text",
            busyLabel: "Running LCEL prompt | model | parser…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "Passage + Quick Pick" },
                { kind: "2. Gateway", name: "Flask /api/summarize", sub: "Validate + 30/hr Limit" },
                { kind: "3. Prompt", name: "ChatPromptTemplate", sub: "Fills {data} slot" },
                { kind: "4. LLM", name: "ChatOpenAI", sub: "gpt-4o-mini (temp=0.3)" },
                { kind: "5. Parser", name: "StrOutputParser", sub: "AIMessage -> str" },
            ],
            scenarios: [
                {
                    label: "RAG Passage",
                    chipLabel: "RAG",
                    fields: [
                        {
                            label: "Source Passage",
                            value:
                                "Retrieval-Augmented Generation (RAG) is an architectural pattern that optimizes the output of large language models by referencing an authoritative knowledge base outside of its training data sources before generating a response. This allows organizations to build domain-specific AI assistants without expensive fine-tuning.",
                        },
                    ],
                    metrics: [
                        { k: "Pipeline", v: "prompt | model | parser" },
                        { k: "Model", v: "gpt-4o-mini (temp 0.3)" },
                        { k: "Compression", v: "332 -> 168 chars" },
                        { k: "Latency", v: "620 ms" },
                    ],
                    output:
                        "📝 Friendly Summary:\n\nRetrieval-Augmented Generation (RAG) improves LLM accuracy by looking up trusted external knowledge before answering. This lets teams build domain-expert AI assistants without costly model fine-tuning.",
                    steps: [
                        {
                            title: "Select Passage in Summarizer Card",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Textarea · 332 chars",
                            narrative:
                                "User picks the <strong>RAG</strong> preset chip (or pastes an article into <code>#summarizerInput</code>). Non-empty validation enables <strong>Summarize Text</strong>.",
                            payload: `// Browser input payload (src/index.html)
{
  "inputId": "summarizerInput",
  "preset": "RAG",
  "charCount": 332
}`,
                            desc: "The browser captures the raw passage text and ensures it is non-empty before enabling API submission.",
                        },
                        {
                            title: "POST /api/summarize & Rate-Limit Check",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/summarize…",
                            statusText: "Validating JSON body and sliding-window SQLite quota…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "HTTP POST · app.py:summarizer_service()",
                            narrative:
                                "Flask verifies the 30-requests/hr IP rate limit, extracts <code>data.get('text')</code>, and invokes <code>mod_summarize.summarize(text)</code>.",
                            payload: `POST /api/summarize HTTP/1.1
Content-Type: application/json

{
  "text": "Retrieval-Augmented Generation (RAG) is an architectural pattern..."
}`,
                            desc: "Flask boundary checks reject empty strings with HTTP 400 before dispatching to <code>01_langchain_summarizer.py</code>.",
                        },
                        {
                            title: "Interpolate {data} in ChatPromptTemplate",
                            layer: "LCEL Step 1",
                            uiState: "processing",
                            statusText: "Formatting PromptValue via ChatPromptTemplate…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "chain.invoke({'data': long_text})",
                            narrative:
                                "<code>chain.invoke({'data': long_text})</code> feeds the dictionary into the first pipe stage: <code>ChatPromptTemplate</code> fills <code>{data}</code> and emits a <code>ChatPromptValue</code>.",
                            payload: `prompt = ChatPromptTemplate.from_template(
    "Give a short, friendly summary of this long text:\\n\\n{data}"
)
# Emitted ChatPromptValue:
messages = [
  HumanMessage(content="Give a short, friendly summary of this long text:\\n\\nRetrieval-Augmented Generation (RAG) is an architectural pattern...")
]`,
                            desc: "LCEL's pipe operator (<code>|</code>) passes the output of <code>prompt</code> automatically as the input to <code>model</code>.",
                        },
                        {
                            title: "Generate AIMessage with ChatOpenAI",
                            layer: "LCEL Step 2",
                            uiState: "processing",
                            statusText: "Running ChatOpenAI(model='gpt-4o-mini', temperature=0.3)…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "temperature=0.3 · timeout=20.0s",
                            narrative:
                                "<code>ChatOpenAI</code> sends the formatted prompt to <code>gpt-4o-mini</code> at low temperature (<code>0.3</code>) for faithful, low-drift summarization and returns an <code>AIMessage</code>.",
                            payload: `AIMessage(
  content="Retrieval-Augmented Generation (RAG) improves LLM accuracy by looking up trusted external knowledge before answering. This lets teams build domain-expert AI assistants without costly model fine-tuning.",
  response_metadata={"model_name": "gpt-4o-mini", "finish_reason": "stop"},
  usage_metadata={"input_tokens": 64, "output_tokens": 35, "total_tokens": 99}
)`,
                            desc: "Setting <code>temperature=0.3</code> keeps the summary readable while discouraging hallucinated details.",
                        },
                        {
                            title: "Unwrap via StrOutputParser & Return JSON",
                            layer: "LCEL Step 3",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Plain str returned",
                            narrative:
                                "<code>StrOutputParser()</code> strips the <code>AIMessage</code> wrapper down to a plain Python <code>str</code>, which Flask serializes into <code>{ result, summary }</code>.",
                            payload: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "summary": "Retrieval-Augmented Generation (RAG) improves LLM accuracy by looking up trusted external knowledge before answering. This lets teams build domain-expert AI assistants without costly model fine-tuning."
}`,
                            desc: "<code>StrOutputParser</code> makes downstream Python code clean by returning a ready-to-serialize string instead of a framework object.",
                        },
                    ],
                },
                {
                    label: "Autonomous Agents Passage",
                    chipLabel: "Agents",
                    fields: [
                        {
                            label: "Source Passage",
                            value:
                                "Autonomous AI agents leverage reasoning engines and tools to perform tasks across multiple steps. They combine memory systems, tool invocation protocols, and planning frameworks to dynamically adapt to environment feedback.",
                        },
                    ],
                    metrics: [
                        { k: "Pipeline", v: "prompt | model | parser" },
                        { k: "Model", v: "gpt-4o-mini (temp 0.3)" },
                        { k: "Compression", v: "223 -> 142 chars" },
                        { k: "Latency", v: "540 ms" },
                    ],
                    output:
                        "📝 Friendly Summary:\n\nAutonomous AI agents pair reasoning models with memory, planning, and external tools so they can execute multi-step tasks and adapt to live feedback.",
                    steps: [
                        {
                            title: "Switch Preset Chip to Agents",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "DOM Textarea · 223 chars",
                            narrative:
                                "Clicking the <strong>Agents</strong> quick-pick chip replaces the textarea with the autonomous AI agents passage.",
                            payload: `{ "preset": "Agents", "charCount": 223 }`,
                            desc: "Frontend updates the passage input immediately.",
                        },
                        {
                            title: "Submit Passage to /api/summarize",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/summarize…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "HTTP POST · Validated",
                            narrative:
                                "Flask validates the payload and invokes the pre-built module-level LCEL <code>chain</code>.",
                            payload: `POST /api/summarize -> { "text": "Autonomous AI agents leverage reasoning engines..." }`,
                            desc: "Because <code>chain = prompt | model | parser</code> is compiled once at import time, each request simply calls <code>chain.invoke()</code>.",
                        },
                        {
                            title: "Bind {data} Variable in PromptTemplate",
                            layer: "LCEL Step 1",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "ChatPromptTemplate.from_template()",
                            narrative:
                                "The reusable template injects the new passage into <code>{data}</code> without changing any prompt instructions.",
                            payload: `HumanMessage(
  content="Give a short, friendly summary of this long text:\\n\\nAutonomous AI agents leverage reasoning engines and tools..."
)`,
                            desc: "Template parameterization cleanly separates fixed summarization instructions from user-supplied text.",
                        },
                        {
                            title: "ChatOpenAI Summarization Call",
                            layer: "LCEL Step 2",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "gpt-4o-mini · 540 ms",
                            narrative:
                                "<code>ChatOpenAI</code> condenses the 3-concept passage (reasoning, memory/tools, feedback adaptation) into a crisp sentence.",
                            payload: `AIMessage(content="Autonomous AI agents pair reasoning models with memory, planning, and external tools...")`,
                            desc: "Stateless LCEL invocation ensures zero bleed-over from the previous RAG passage.",
                        },
                        {
                            title: "Parse AIMessage & Render Summary",
                            layer: "LCEL Step 3",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #summarizerResult",
                            narrative:
                                "<code>StrOutputParser</code> extracts the string and the UI renders the summary.",
                            payload: `{
  "summary": "Autonomous AI agents pair reasoning models with memory, planning, and external tools so they can execute multi-step tasks and adapt to live feedback."
}`,
                            desc: "Summary rendered cleanly inside the Summarizer demo card.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/01_langchain_summarizer.py",
            code: `from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI
import os

# 1. Reusable prompt template with a named {data} variable
prompt = ChatPromptTemplate.from_template(
    "Give a short, friendly summary of this long text:\\n\\n{data}"
)

# 2. LangChain ChatOpenAI wrapper with low temperature & timeout
model = ChatOpenAI(
    model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
    temperature=0.3,
    timeout=20.0,
)

# 3. Compose declarative LCEL pipeline (| means "pipe output into next stage")
chain = prompt | model | StrOutputParser()

def summarize(long_text: str) -> str:
    return chain.invoke({"data": long_text})`,
            takeaways: [
                "<strong>Declarative LCEL Composition:</strong> The pipe operator (<code>prompt | model | parser</code>) chains Runnable stages with unified <code>.invoke()</code>, <code>.batch()</code>, and <code>.stream()</code> interfaces.",
                "<strong>Prompt Parameterization:</strong> Named placeholders like <code>{data}</code> decouple fixed task instructions from untrusted user text.",
                "<strong>Output Parsers Simplify Callers:</strong> Appending <code>StrOutputParser()</code> unwraps <code>AIMessage.content</code> automatically so service functions return plain strings.",
            ],
        },
        {
            id: "memory-chat",
            number: "02",
            title: "💬 Memory Chat",
            concept:
                "Multi-turn conversation memory over stateless LLMs by injecting client-persisted chat history into MessagesPlaceholder('history').",
            endpoint: "POST /api/memory-chat",
            explainerHref: "explanation/memory-chat.html",
            actionLabel: "Send Message",
            busyLabel: "Injecting history into MessagesPlaceholder…",
            nodes: [
                { kind: "1. Client", name: "Browser State", sub: "message + history[]" },
                { kind: "2. Gateway", name: "Flask /api/memory-chat", sub: "Pydantic ChatMessage" },
                { kind: "3. Memory", name: "MessagesPlaceholder", sub: "Expands prior turns" },
                { kind: "4. LLM", name: "ChatOpenAI", sub: "gpt-4o-mini" },
                { kind: "5. Persist", name: "Updated History", sub: "Appends user + assistant" },
            ],
            scenarios: [
                {
                    label: "Step 1: Introduction (Turn 1)",
                    chipLabel: "Step 1: Introduction",
                    fields: [
                        { label: "Stored History Sent", value: "[] (0 prior messages — fresh conversation)" },
                        { label: "Current Message", value: "Hi, my name is Alex." },
                    ],
                    metrics: [
                        { k: "Prior Turns", v: "0 messages" },
                        { k: "Prompt Messages", v: "2 (system + human)" },
                        { k: "Returned History", v: "2 messages stored" },
                        { k: "Latency", v: "510 ms" },
                    ],
                    output:
                        "💬 Assistant:\nHello Alex! Nice to meet you—how can I help you today?\n\n🗂️ Updated Client History (2 messages):\n[1] user: \"Hi, my name is Alex.\"\n[2] assistant: \"Hello Alex! Nice to meet you—how can I help you today?\"",
                    steps: [
                        {
                            title: "Send Turn 1 Introduction with Empty History",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Turn 1 · history.length = 0",
                            narrative:
                                "User selects <strong>Step 1: Introduction</strong> (<code>Hi, my name is Alex.</code>). The browser's in-memory <code>chatHistory</code> array starts empty <code>[]</code>.",
                            payload: `{
  "message": "Hi, my name is Alex.",
  "history": []
}`,
                            desc: "Because the backend is stateless across HTTP calls, the browser tracks the running <code>history</code> array per tab.",
                        },
                        {
                            title: "Validate History Schema with Pydantic",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/memory-chat…",
                            statusText: "Parsing message and validating ChatMessage list…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "ChatMessage(role, content)",
                            narrative:
                                "Flask parses <code>message</code> and converts any prior history dicts into typed Pydantic <code>ChatMessage</code> instances before calling <code>chat_with_memory()</code>.",
                            payload: `# app.py
chat_history = [ChatMessage(**m) for m in history]  # -> []
reply, updated_history = chat_with_memory("Hi, my name is Alex.", [])`,
                            desc: "Pydantic validation guarantees every turn in <code>history</code> has valid <code>role</code> and <code>content</code> strings.",
                        },
                        {
                            title: "Expand MessagesPlaceholder('history')",
                            layer: "Prompt Builder",
                            uiState: "processing",
                            statusText: "Injecting system persona + empty history + current question…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "02_langchain_memory_chat.py",
                            narrative:
                                "With <code>lc_history = []</code>, <code>MessagesPlaceholder('history')</code> expands to zero messages, leaving the <code>system</code> prompt and current <code>human</code> message.",
                            payload: `messages = [
  SystemMessage(content="You are a friendly assistant. Use the conversation history to stay consistent."),
  # MessagesPlaceholder("history") -> [] (0 messages on Turn 1)
  HumanMessage(content="Hi, my name is Alex.")
]`,
                            desc: "<code>MessagesPlaceholder</code> dynamically splices 0 to N historical messages directly between the system prompt and the latest user turn.",
                        },
                        {
                            title: "ChatOpenAI Generates Greeting",
                            layer: "ChatOpenAI",
                            uiState: "processing",
                            statusText: "Awaiting ChatOpenAI response…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "gpt-4o-mini · 510 ms",
                            narrative:
                                "<code>gpt-4o-mini</code> greets Alex warmly based on the current turn.",
                            payload: `AIMessage(content="Hello Alex! Nice to meet you—how can I help you today?")`,
                            desc: "The LLM itself still retains zero state after returning this <code>AIMessage</code>.",
                        },
                        {
                            title: "Append Turn Pair & Return Updated History",
                            layer: "State Persistence",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · history.length = 2",
                            narrative:
                                "<code>chat_with_memory()</code> appends both the user turn and assistant answer to <code>history</code> and returns all 2 messages so the browser can replay them on Turn 2.",
                            payload: `{
  "response": "Hello Alex! Nice to meet you—how can I help you today?",
  "history": [
    {"role": "user",      "content": "Hi, my name is Alex."},
    {"role": "assistant", "content": "Hello Alex! Nice to meet you—how can I help you today?"}
  ]
}`,
                            desc: "Returning the updated history array lets the client pass full context back on the next turn.",
                        },
                    ],
                },
                {
                    label: "Step 2: Recall Name (Turn 2)",
                    chipLabel: "Step 2: Recall name",
                    fields: [
                        { label: "Stored History Sent", value: "[user: 'Hi, my name is Alex.', assistant: 'Hello Alex!...'] (2 msgs)" },
                        { label: "Current Message", value: "What is my name?" },
                    ],
                    metrics: [
                        { k: "Prior Turns", v: "2 messages replayed" },
                        { k: "Prompt Messages", v: "4 (sys + 2 hist + human)" },
                        { k: "Returned History", v: "4 messages stored" },
                        { k: "Latency", v: "535 ms" },
                    ],
                    output:
                        "💬 Assistant:\nYour name is Alex!\n\n🗂️ Updated Client History (4 messages):\n[1] user: \"Hi, my name is Alex.\"\n[2] assistant: \"Hello Alex! Nice to meet you—how can I help you today?\"\n[3] user: \"What is my name?\"\n[4] assistant: \"Your name is Alex!\"",
                    steps: [
                        {
                            title: "Ask Follow-Up Question Using Stored History",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Turn 2 · history.length = 2",
                            narrative:
                                "User clicks <strong>Step 2: Recall name</strong> (<code>What is my name?</code>). Notice the question itself never mentions <code>Alex</code>—only the attached <code>history</code> array contains it!",
                            payload: `{
  "message": "What is my name?",
  "history": [
    {"role": "user",      "content": "Hi, my name is Alex."},
    {"role": "assistant", "content": "Hello Alex! Nice to meet you—how can I help you today?"}
  ]
}`,
                            desc: "Without replaying prior turns, a stateless LLM asked <em>'What is my name?'</em> would say it doesn't know.",
                        },
                        {
                            title: "Deserialize 2 Historical ChatMessages",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/memory-chat…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "2 prior ChatMessage objects",
                            narrative:
                                "Flask validates the 2-element <code>history</code> array into Pydantic <code>ChatMessage</code> models and converts them to <code>(role, content)</code> tuples.",
                            payload: `lc_history = [
  ("user", "Hi, my name is Alex."),
  ("assistant", "Hello Alex! Nice to meet you—how can I help you today?")
]`,
                            desc: "LangChain converts <code>('user', ...)</code> and <code>('assistant', ...)</code> tuples into <code>HumanMessage</code> and <code>AIMessage</code> objects.",
                        },
                        {
                            title: "Splice History into MessagesPlaceholder",
                            layer: "Prompt Builder",
                            uiState: "processing",
                            statusText: "Building 4-message contextual prompt…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "4 total messages sent to LLM",
                            narrative:
                                "<code>MessagesPlaceholder('history')</code> injects Turn 1's user and assistant messages right before <code>What is my name?</code>.",
                            payload: `[
  SystemMessage(content="You are a friendly assistant. Use the conversation history to stay consistent."),
  HumanMessage(content="Hi, my name is Alex."),
  AIMessage(content="Hello Alex! Nice to meet you—how can I help you today?"),
  HumanMessage(content="What is my name?")
]`,
                            desc: "From the LLM's perspective, &ldquo;memory&rdquo; is simply re-reading the entire transcript in a single prompt window.",
                        },
                        {
                            title: "Contextual Recall by ChatOpenAI",
                            layer: "ChatOpenAI",
                            uiState: "processing",
                            statusText: "Attending over prior HumanMessage tokens…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Self-attention resolves 'Alex'",
                            narrative:
                                "Transformer attention links <code>my name</code> in message #4 back to <code>my name is Alex</code> in message #2 and answers accurately.",
                            payload: `AIMessage(
  content="Your name is Alex!",
  usage_metadata={"input_tokens": 58, "output_tokens": 6}
)`,
                            desc: "Notice <code>input_tokens</code> grows with each turn as accumulated conversation history is re-sent.",
                        },
                        {
                            title: "Return Answer & 4-Message Transcript",
                            layer: "State Persistence",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · history.length = 4",
                            narrative:
                                "The backend appends Turn 2's question and answer and returns the 4-message history to the browser.",
                            payload: `{
  "response": "Your name is Alex!",
  "history": [
    {"role": "user", "content": "Hi, my name is Alex."},
    {"role": "assistant", "content": "Hello Alex! Nice to meet you—how can I help you today?"},
    {"role": "user", "content": "What is my name?"},
    {"role": "assistant", "content": "Your name is Alex!"}
  ]
}`,
                            desc: "Client updates its local buffer so Turn 3 continues seamlessly.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/02_langchain_memory_chat.py",
            code: `from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_openai import ChatOpenAI
from pydantic import BaseModel

class ChatMessage(BaseModel):
    role: str
    content: str

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a friendly assistant. Use the conversation history to stay consistent."),
    MessagesPlaceholder("history"),
    ("human", "{question}"),
])
chain = prompt | ChatOpenAI(model="gpt-4o-mini", timeout=15.0)

def chat_with_memory(question: str, history: list[ChatMessage]):
    lc_history = [(msg.role, msg.content) for msg in history]
    answer = chain.invoke({"history": lc_history, "question": question}).content
    return answer, [
        *history,
        ChatMessage(role="user", content=question),
        ChatMessage(role="assistant", content=answer),
    ]`,
            takeaways: [
                "<strong>LLMs Are Stateless—Memory Is Prompt Replay:</strong> Conversational memory works by storing prior <code>(role, content)</code> turns and re-injecting them on every call via <code>MessagesPlaceholder</code>.",
                "<strong>Stateless Server Scaling:</strong> Returning the updated <code>history</code> list to the client (or persisting it in Redis) lets any Flask worker handle any follow-up request.",
                "<strong>Token Growth Awareness:</strong> Because input tokens grow linearly with conversation length, production apps pair <code>MessagesPlaceholder</code> with sliding-window trimming or summarization.",
            ],
        },
        {
            id: "agent-one-tool",
            number: "03",
            title: "🔧 OpenAI Tool Agent",
            concept:
                "Under-the-hood OpenAI Function Calling loop: LLM emits structured tool_calls JSON -> Python executes local get_price(item) -> LLM synthesizes final answer.",
            endpoint: "POST /api/agent",
            explainerHref: "explanation/agent-one-tool.html",
            actionLabel: "Ask Agent",
            busyLabel: "Running OpenAI tool-calling loop…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "Catalog query" },
                { kind: "2. LLM Pass 1", name: "Decide Tool Call", sub: "messages + TOOLS" },
                { kind: "3. Local Python", name: "get_price(item)", sub: "PRICES dict lookup" },
                { kind: "4. LLM Pass 2", name: "Synthesize Answer", sub: "Reads role='tool'" },
                { kind: "5. Output", name: "Final Reply", sub: "HTTP 200 JSON" },
            ],
            scenarios: [
                {
                    label: "Single Item (Shoes)",
                    chipLabel: "Shoes",
                    fields: [{ label: "Customer Question", value: "How much are the shoes?" }],
                    metrics: [
                        { k: "LLM Calls", v: "2 (Plan + Synthesize)" },
                        { k: "Tool Invoked", v: "get_price('shoes')" },
                        { k: "Tool Output", v: "₹799" },
                        { k: "Latency", v: "940 ms" },
                    ],
                    output:
                        "🔧 Tool Trace:\n• get_price(item='shoes') -> '₹799'\n\n💬 Agent Answer:\nThe shoes cost ₹799.",
                    steps: [
                        {
                            title: "Ask Store Price Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Catalog: shoes ₹799, hat ₹399, bag ₹1420…",
                            narrative:
                                "User selects <strong>Shoes</strong> (<code>How much are the shoes?</code>). GPT-4o mini has no built-in knowledge of our private <code>PRICES</code> dictionary.",
                            payload: `POST /api/agent
{ "message": "How much are the shoes?" }`,
                            desc: "Private store prices live only inside Python's <code>PRICES</code> dictionary, so the LLM must request a tool lookup.",
                        },
                        {
                            title: "LLM Pass 1: Send Question + TOOLS JSON Schema",
                            layer: "OpenAI Pass 1",
                            uiState: "submitting",
                            buttonText: "LLM Pass 1: Planning…",
                            statusText: "Sending prompt + get_price JSON Schema to gpt-4o-mini…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "finish_reason = 'tool_calls'",
                            narrative:
                                "We call <code>chat.completions.create(messages=messages, tools=TOOLS)</code>. Instead of guessing a price, the LLM returns <code>msg.tool_calls</code> requesting <code>get_price(item='shoes')</code>!",
                            payload: `# LLM Pass 1 response (content is null; tool_calls populated!)
ChatCompletionMessage(
  role="assistant",
  content=None,
  tool_calls=[{
    "id": "call_9xK2mQp1",
    "type": "function",
    "function": { "name": "get_price", "arguments": "{\\"item\\": \\"shoes\\"}" }
  }]
)`,
                            desc: "Crucial insight: the LLM <strong>never executes Python code</strong>—it only outputs structured JSON asking your app to run <code>get_price</code>.",
                        },
                        {
                            title: "Execute Local Python get_price('shoes')",
                            layer: "Local Tool",
                            uiState: "processing",
                            statusText: "Executing local get_price('shoes') against PRICES dict…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "get_price('shoes') -> ₹799" },
                            meta: "03_agent_one_tool.py · PRICES['shoes']",
                            narrative:
                                "Python appends the assistant's <code>tool_calls</code> message, parses <code>json.loads(call.function.arguments)</code>, runs <code>get_price('shoes')</code> locally, and appends a <code>role='tool'</code> message linked by <code>tool_call_id</code>.",
                            payload: `args = json.loads('{"item": "shoes"}')
result = get_price(args["item"])  # -> "₹799"

messages.append({
  "role": "tool",
  "tool_call_id": "call_9xK2mQp1",
  "content": "₹799"
})`,
                            desc: "OpenAI strictly requires the assistant's <code>tool_calls</code> message to precede the matching <code>role='tool'</code> result with the exact same <code>tool_call_id</code>.",
                        },
                        {
                            title: "LLM Pass 2: Synthesize Grounded Answer",
                            layer: "OpenAI Pass 2",
                            uiState: "processing",
                            statusText: "Feeding tool output back to gpt-4o-mini for final answer…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "3 messages in transcript",
                            narrative:
                                "A second <code>chat.completions.create(messages=messages)</code> sends the user prompt + tool call + <code>₹799</code> observation so the LLM can write a natural-language sentence.",
                            payload: `messages = [
  {"role": "user", "content": "How much are the shoes?"},
  ChatCompletionMessage(role="assistant", tool_calls=[...]),
  {"role": "tool", "tool_call_id": "call_9xK2mQp1", "content": "₹799"}
]
# Pass 2 output -> "The shoes cost ₹799."`,
                            desc: "In Pass 2, the LLM reads the authoritative tool result and turns <code>₹799</code> into a polite user-facing answer.",
                        },
                        {
                            title: "Return Grounded Price Response",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #agentOneToolResult",
                            narrative:
                                "Flask returns the verified price response to the browser.",
                            payload: `{
  "response": "The shoes cost ₹799."
}`,
                            desc: "Zero hallucination: the price came deterministically from Python's dictionary.",
                        },
                    ],
                },
                {
                    label: "Multi-Item Parallel Call (Bag & Hat)",
                    chipLabel: "Bag & Hat",
                    fields: [{ label: "Customer Question", value: "What is the price of the bag and the hat?" }],
                    metrics: [
                        { k: "LLM Calls", v: "2 (Parallel Tool Calls)" },
                        { k: "Tools Invoked", v: "2x get_price()" },
                        { k: "Tool Outputs", v: "₹1420 + ₹399" },
                        { k: "Latency", v: "1.02 s" },
                    ],
                    output:
                        "🔧 Parallel Tool Trace:\n• get_price(item='bag') -> '₹1420'\n• get_price(item='hat') -> '₹399'\n\n💬 Agent Answer:\nThe bag costs ₹1,420 and the hat costs ₹399 (₹1,819 total for both).",
                    steps: [
                        {
                            title: "Select Compound Two-Item Query",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "2 items in 1 question",
                            narrative:
                                "User clicks <strong>Bag &amp; Hat</strong> asking for two catalog items at once.",
                            payload: `{ "message": "What is the price of the bag and the hat?" }`,
                            desc: "Modern tool-calling models can emit multiple parallel tool invocations in a single completion turn.",
                        },
                        {
                            title: "LLM Pass 1 Emits 2 Parallel tool_calls",
                            layer: "OpenAI Pass 1",
                            uiState: "submitting",
                            buttonText: "LLM Pass 1: 2 tool_calls…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "len(msg.tool_calls) == 2",
                            narrative:
                                "<code>gpt-4o-mini</code> emits <strong>two</strong> entries inside <code>msg.tool_calls</code>—one for <code>bag</code> and one for <code>hat</code>—each with its own unique <code>call.id</code>.",
                            payload: `msg.tool_calls = [
  {"id": "call_bag_01", "function": {"name": "get_price", "arguments": "{\\"item\\": \\"bag\\"}"}},
  {"id": "call_hat_02", "function": {"name": "get_price", "arguments": "{\\"item\\": \\"hat\\"}"}}
]`,
                            desc: "Parallel function calling avoids wasting two separate network round-trips when lookups are independent.",
                        },
                        {
                            title: "Loop Through Both Local Tool Executions",
                            layer: "Local Tool",
                            uiState: "processing",
                            statusText: "Running for call in msg.tool_calls -> bag & hat…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            nodeSubs: { 2: "bag->₹1420, hat->₹399" },
                            meta: "2 role='tool' results appended",
                            narrative:
                                "The <code>for call in msg.tool_calls:</code> loop runs <code>get_price('bag')</code> and <code>get_price('hat')</code> and appends two <code>role='tool'</code> messages.",
                            payload: `messages.append({"role": "tool", "tool_call_id": "call_bag_01", "content": "₹1420"})
messages.append({"role": "tool", "tool_call_id": "call_hat_02", "content": "₹399"})`,
                            desc: "Because our loop iterates over every entry in <code>msg.tool_calls</code>, multi-item queries work automatically.",
                        },
                        {
                            title: "LLM Pass 2 Combines Both Prices",
                            layer: "OpenAI Pass 2",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "4 messages in transcript",
                            narrative:
                                "Pass 2 reads both tool outputs and formats a clear comparison for the shopper.",
                            payload: `AIMessage -> "The bag costs ₹1,420 and the hat costs ₹399 (₹1,819 total for both)."`,
                            desc: "Both tool observations are grounded before the final text is generated.",
                        },
                        {
                            title: "Display Multi-Item Price Breakdown",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "Browser renders the synthesized two-item answer.",
                            payload: `{ "response": "The bag costs ₹1,420 and the hat costs ₹399 (₹1,819 total for both)." }`,
                            desc: "Completed multi-item lookup rendered in UI.",
                        },
                    ],
                },
                {
                    label: "Missing Catalog Item (Jackets)",
                    chipLabel: "Unknown Item",
                    fields: [{ label: "Customer Question", value: "Do you sell jackets?" }],
                    metrics: [
                        { k: "LLM Calls", v: "2 (Lookup + Fallback)" },
                        { k: "Tool Invoked", v: "get_price('jackets')" },
                        { k: "Tool Output", v: "₹unknown" },
                        { k: "Safety", v: "No KeyError / No Guess" },
                    ],
                    output:
                        "🔧 Tool Trace:\n• get_price(item='jackets') -> '₹unknown'\n\n💬 Agent Answer:\nSorry, I couldn't find jackets in our current price catalog—we currently have pricing for items like shoes, hats, bags, shorts, and pants.",
                    steps: [
                        {
                            title: "Query Out-of-Catalog Item",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "item = 'jackets' (not in PRICES)",
                            narrative:
                                "User clicks <strong>Unknown Item</strong> (<code>Do you sell jackets?</code>) to test how the agent handles missing catalog entries.",
                            payload: `{ "message": "Do you sell jackets?" }`,
                            desc: "Testing missing keys verifies defensive tool design.",
                        },
                        {
                            title: "LLM Requests get_price('jackets')",
                            layer: "OpenAI Pass 1",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "tool_call: get_price",
                            narrative:
                                "Pass 1 checks the store catalog by requesting <code>get_price(item='jackets')</code>.",
                            payload: `function: { "name": "get_price", "arguments": "{\\"item\\": \\"jackets\\"}" }`,
                            desc: "The model queries the authoritative tool rather than guessing store inventory.",
                        },
                        {
                            title: "Safe Dictionary Fallback Returns '₹unknown'",
                            layer: "Local Tool",
                            uiState: "processing",
                            statusText: "PRICES.get('jackets', 'unknown') -> safe fallback…",
                            nodeStates: ["done", "done", "warn", "idle", "idle"],
                            nodeSubs: { 2: "Fallback -> '₹unknown'" },
                            meta: "No exception raised",
                            narrative:
                                "<code>PRICES.get(item.lower(), 'unknown')</code> avoids a Python <code>KeyError</code> and returns the explicit sentinel <code>'₹unknown'</code> to the LLM.",
                            payload: `PRICES.get("jackets", "unknown")  # -> "unknown"
# Appended tool result:
{"role": "tool", "tool_call_id": "call_jkt_01", "content": "₹unknown"}`,
                            desc: "Returning a descriptive sentinel string lets the LLM recover gracefully instead of crashing the HTTP request with a 500 error.",
                        },
                        {
                            title: "LLM Pass 2 Crafts Helpful Not-Found Reply",
                            layer: "OpenAI Pass 2",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Interprets '₹unknown'",
                            narrative:
                                "Seeing <code>₹unknown</code>, the model honestly reports that jackets have no listed price instead of inventing a number.",
                            payload: `msg.content = "Sorry, I couldn't find jackets in our current price catalog..."`,
                            desc: "Grounded tool feedback prevents price hallucination.",
                        },
                        {
                            title: "Render Honest Out-of-Stock Reply",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "UI displays the graceful fallback answer.",
                            payload: `{ "response": "Sorry, I couldn't find jackets in our current price catalog..." }`,
                            desc: "Safe end-to-end handling of unknown catalog items.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/03_agent_one_tool.py",
            code: `PRICES = {"shoes": 799, "hat": 399, "bag": 1420, "shorts": 1299, "pants": 1699}

def get_price(item: str) -> str:
    return f"₹{PRICES.get(item.lower(), 'unknown')}"

def run_agent_with_tool(question: str) -> str:
    client = OpenAI(timeout=15.0)
    messages = [{"role": "user", "content": question}]

    # Pass 1: Let the LLM decide whether to call get_price
    msg = client.chat.completions.create(
        model="gpt-4o-mini", messages=messages, tools=TOOLS
    ).choices[0].message
    if not msg.tool_calls:
        return msg.content or ""

    # Append assistant tool_calls + execute each local Python function
    messages.append(msg)
    for call in msg.tool_calls:
        args = json.loads(call.function.arguments)
        messages.append({
            "role": "tool",
            "tool_call_id": call.id,
            "content": get_price(args.get("item", "")),
        })

    # Pass 2: Send tool observations back for final natural-language answer
    return client.chat.completions.create(
        model="gpt-4o-mini", messages=messages
    ).choices[0].message.content or ""`,
            takeaways: [
                "<strong>LLMs Emit Intent, Python Executes Code:</strong> Function calling returns JSON arguments (<code>msg.tool_calls</code>); your server owns actual execution and security boundaries.",
                "<strong>Strict Transcript Ordering:</strong> Every <code>role='tool'</code> message must immediately follow the assistant's <code>tool_calls</code> turn and match its <code>tool_call_id</code>.",
                "<strong>Defensive Tool Return Values:</strong> Using <code>PRICES.get(..., 'unknown')</code> turns missing records into informative observations instead of unhandled exceptions.",
            ],
        },
        {
            id: "langchain-one-tool",
            number: "04",
            title: "🌤️ LangChain One-Tool Agent",
            concept:
                "LangChain create_agent auto-deriving tool schemas from Python type hints + docstrings, dynamically invoking get_weather(city) only when needed.",
            endpoint: "POST /api/langchain-one-tool",
            explainerHref: "explanation/langchain-one-tool.html",
            actionLabel: "Run Agent",
            busyLabel: "Running LangChain create_agent…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "Weather vs General Q" },
                { kind: "2. Schema", name: "create_agent", sub: "Inspects docstring/types" },
                { kind: "3. Router", name: "Groq LLM Decision", sub: "Call tool or answer?" },
                { kind: "4. Tool Node", name: "get_weather(city)", sub: "Conditional execution" },
                { kind: "5. Output", name: "Trace + Answer", sub: "tool_called boolean" },
            ],
            scenarios: [
                {
                    label: "Weather Query (Calls Tool)",
                    chipLabel: "Weather (Calls Tool)",
                    fields: [{ label: "User Question", value: "What is the weather like in New York?" }],
                    metrics: [
                        { k: "Provider", v: "Groq (temperature=0)" },
                        { k: "tool_called", v: "true (ToolMessage found)" },
                        { k: "Tool Executed", v: "get_weather('New York')" },
                        { k: "Trace Length", v: "4 messages" },
                    ],
                    output:
                        "🛠️ tool_called: true — get_weather(city='New York')\n\n🌤️ Agent Response:\nThe current weather in New York is 28°C (too hot to handle!).",
                    steps: [
                        {
                            title: "Select Weather Preset (Requires External Data)",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Preset: Weather (Calls Tool)",
                            narrative:
                                "User clicks <strong>Weather (Calls Tool)</strong> (<code>What is the weather like in New York?</code>). Live weather cannot be answered from static training weights.",
                            payload: `POST /api/langchain-one-tool
{ "message": "What is the weather like in New York?" }`,
                            desc: "This query tests the tool-invocation branch of the LangChain agent.",
                        },
                        {
                            title: "Auto-Introspect get_weather Signature & Docstring",
                            layer: "LangChain Agent",
                            uiState: "submitting",
                            buttonText: "Invoking create_agent…",
                            statusText: "Binding auto-generated get_weather schema to ChatOpenAI(Groq)…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "def get_weather(city: str) -> str",
                            narrative:
                                "Unlike Demo 03's 15-line manual JSON Schema, <code>create_agent(tools=[get_weather])</code> inspects Python type hints (<code>city: str</code>) and the docstring (<code>Get the current weather for a given city.</code>) automatically!",
                            payload: `# Auto-generated tool schema from Python signature:
{
  "name": "get_weather",
  "description": "Get the current weather for a given city.",
  "parameters": {
    "type": "object",
    "properties": { "city": { "type": "string" } },
    "required": ["city"]
  }
}`,
                            desc: "Clear Python docstrings and type annotations act directly as prompt instructions for the LLM's tool router.",
                        },
                        {
                            title: "LLM Router Emits get_weather Tool Call",
                            layer: "Agent Reasoning",
                            uiState: "processing",
                            statusText: "LLM matched query intent to get_weather docstring…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "AIMessage.tool_calls -> get_weather",
                            narrative:
                                "At <code>temperature=0</code>, the Groq-backed <code>ChatOpenAI</code> model sees a city weather query and emits a tool call with <code>city='New York'</code>.",
                            payload: `AIMessage(
  content="",
  tool_calls=[{"name": "get_weather", "args": {"city": "New York"}, "id": "call_ny_01"}]
)`,
                            desc: "Deterministic <code>temperature=0</code> prevents flaky tool routing.",
                        },
                        {
                            title: "Agent Graph Executes get_weather('New York')",
                            layer: "Tool Node",
                            uiState: "processing",
                            statusText: "Running get_weather('New York') and feeding ToolMessage back…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "28°C ('too hot to handle')" },
                            meta: "ToolMessage appended to state['messages']",
                            narrative:
                                "LangChain's agent loop automatically runs <code>get_weather('New York')</code>, wraps the return string in a <code>ToolMessage(type='tool')</code>, and loops back to the LLM.",
                            payload: `ToolMessage(
  type="tool",
  name="get_weather",
  tool_call_id="call_ny_01",
  content="The weather in New York is too hot to handle, 28 degrees C."
)`,
                            desc: "<code>create_agent</code> eliminates all manual <code>json.loads</code> and <code>tool_call_id</code> plumbing from Demo 03.",
                        },
                        {
                            title: "Detect tool_called=True & Return Final Reply",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "any(m.type == 'tool' for m in messages) -> True",
                            narrative:
                                "Python checks <code>any(m.type == 'tool' for m in messages)</code> (<code>True</code>) and returns <code>messages[-1].content</code> along with the <code>tool_called</code> badge.",
                            payload: `{
  "response": "The current weather in New York is 28°C (too hot to handle!).",
  "tool_called": true
}`,
                            desc: "Inspecting the returned message trace tells the UI whether external tools were triggered.",
                        },
                    ],
                },
                {
                    label: "General Knowledge (No Tool Called)",
                    chipLabel: "Capital (No Tool)",
                    fields: [{ label: "User Question", value: "What is the capital of France?" }],
                    metrics: [
                        { k: "Provider", v: "Groq (temperature=0)" },
                        { k: "tool_called", v: "false (Direct Answer)" },
                        { k: "Tool Executed", v: "None (Skipped!)" },
                        { k: "Trace Length", v: "2 messages (1 hop)" },
                    ],
                    output:
                        "⚡ tool_called: false — Answered directly without calling get_weather\n\n💬 Agent Response:\nThe capital of France is Paris.",
                    steps: [
                        {
                            title: "Select Capital Preset (Static World Knowledge)",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Preset: Capital (No Tool)",
                            narrative:
                                "User clicks <strong>Capital (No Tool)</strong> (<code>What is the capital of France?</code>) to verify the agent does <em>not</em> blindly call <code>get_weather</code> on every prompt.",
                            payload: `POST /api/langchain-one-tool
{ "message": "What is the capital of France?" }`,
                            desc: "A well-designed agent only invokes tools when the user's question matches a tool's domain.",
                        },
                        {
                            title: "Agent Binds Same get_weather Tool Schema",
                            layer: "LangChain Agent",
                            uiState: "submitting",
                            buttonText: "Invoking create_agent…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "tools=[get_weather] still available",
                            narrative:
                                "The exact same <code>agent.invoke()</code> runs with <code>get_weather</code> bound—nothing is hardcoded to disable the tool.",
                            payload: `agent.invoke({"messages": [{"role": "user", "content": "What is the capital of France?"}]})`,
                            desc: "Tool selection is decided dynamically at inference time by comparing query semantics against tool docstrings.",
                        },
                        {
                            title: "LLM Router Decides No Tool Is Needed",
                            layer: "Agent Reasoning",
                            uiState: "processing",
                            statusText: "get_weather docstring irrelevant -> answering directly…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            nodeSubs: { 3: "Bypassed (not needed)" },
                            meta: "AIMessage.tool_calls == []",
                            narrative:
                                "Comparing <em>'capital of France'</em> against <em>'Get the current weather for a given city'</em>, the LLM emits an empty <code>tool_calls</code> list and writes the final answer immediately in 1 hop!",
                            payload: `AIMessage(
  content="The capital of France is Paris.",
  tool_calls=[]
)`,
                            desc: "Skipping unnecessary tool calls cuts latency and token usage in half.",
                        },
                        {
                            title: "Tool Node Bypassed Completely",
                            layer: "Graph Exit",
                            uiState: "processing",
                            statusText: "No tool_calls present -> exiting agent loop…",
                            nodeStates: ["done", "done", "done", "idle", "active"],
                            nodeSubs: { 3: "0 invocations (idle)" },
                            meta: "Trace has only HumanMessage + AIMessage",
                            narrative:
                                "Because <code>AIMessage.tool_calls</code> is empty, the LangGraph ReAct state machine routes straight to <code>END</code> without touching node 4 (<code>get_weather</code> stays idle).",
                            payload: `messages = [
  HumanMessage(content="What is the capital of France?"),
  AIMessage(content="The capital of France is Paris.")
]
# any(m.type == "tool" for m in messages) -> False`,
                            desc: "Notice node 4 remains untouched while the trace finishes cleanly in two messages.",
                        },
                        {
                            title: "Return Direct Answer with tool_called=False",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "idle", "done"],
                            nodeSubs: { 3: "Skipped (tool_called: false)" },
                            meta: "HTTP 200 OK · tool_called = false",
                            narrative:
                                "Flask returns <code>tool_called: false</code> alongside <code>The capital of France is Paris.</code> so students can contrast both execution paths.",
                            payload: `{
  "response": "The capital of France is Paris.",
  "tool_called": false
}`,
                            desc: "Side-by-side presets make conditional tool routing transparent.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/04_langchain_one_tool.py",
            code: `from langchain.agents import create_agent
from langchain_openai import ChatOpenAI

# Type hints -> argument schema; Docstring -> WHEN to call this tool
def get_weather(city: str) -> str:
    """Get the current weather for a given city."""
    return f"The weather in {city} is too hot to handle, 28 degrees C."

agent = create_agent(
    model=ChatOpenAI(model=GROQ_MODEL, api_key=GROQ_KEY, base_url=GROQ_URL, temperature=0),
    tools=[get_weather],
    system_prompt=(
        "You are a helpful assistant. Use the available tools when needed. "
        "Always state the final result clearly and completely in your answer."
    ),
)

def run_langchain_one_tool(question: str) -> tuple[str, bool]:
    messages = agent.invoke({"messages": [{"role": "user", "content": question}]})["messages"]
    tool_called = any(m.type == "tool" for m in messages)
    return messages[-1].content, tool_called`,
            takeaways: [
                "<strong>Docstrings Are Routing Prompts:</strong> <code>create_agent</code> converts Python type hints and docstrings directly into function-calling schemas—vague docstrings cause misrouted tool calls.",
                "<strong>Selective Tool Invocation:</strong> Agents don't call tools blindly; they invoke <code>get_weather</code> for weather queries and answer factual questions like capitals in a single LLM hop.",
                "<strong>Trace Introspection:</strong> Checking <code>any(m.type == 'tool' for m in messages)</code> gives full observability into whether external tools contributed to an answer.",
            ],
        },
        {
            id: "multi-tool-agent",
            number: "05",
            title: "🤖 LangChain Multi-Tool Agent",
            concept:
                "Multi-tool ReAct agent orchestrating 4 distinct Python tools (get_weather, add, multiply, get_population) across parallel and chained reasoning steps.",
            endpoint: "POST /api/multi-tool-agent",
            explainerHref: "explanation/multi-tool-agent.html",
            actionLabel: "Execute Multi-Tool Agent",
            busyLabel: "Orchestrating 4-tool ReAct loop…",
            nodes: [
                { kind: "1. Client", name: "Compound Query", sub: "Multi-intent prompt" },
                { kind: "2. Registry", name: "4 Bound Tools", sub: "weather, add, mul, pop" },
                { kind: "3. ReAct Plan", name: "Tool Selection", sub: "Picks matching tools" },
                { kind: "4. Execution", name: "Python Tool Runs", sub: "Parallel or chained" },
                { kind: "5. Synthesis", name: "Unified Answer", sub: "Combines all results" },
            ],
            scenarios: [
                {
                    label: "Weather + Math (Parallel Tools)",
                    chipLabel: "Weather + Math",
                    fields: [
                        {
                            label: "Compound Question",
                            value: "What's the weather in Tokyo, and what is 12 times 12?",
                        },
                    ],
                    metrics: [
                        { k: "Registered Tools", v: "4 tools bound" },
                        { k: "Tools Triggered", v: "get_weather + multiply" },
                        { k: "Tools Ignored", v: "add, get_population" },
                        { k: "tool_called", v: "true (2 ToolMessages)" },
                    ],
                    output:
                        "🛠️ Tools Executed:\n1. get_weather(city='Tokyo') -> 'The weather in Tokyo is sunny, 28 degrees C.'\n2. multiply(a=12, b=12) -> 144.0\n\n🤖 Final Agent Answer:\nThe weather in Tokyo is currently sunny and 28°C, and 12 times 12 is 144.",
                    steps: [
                        {
                            title: "Enter Compound Two-Domain Prompt",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "2 independent sub-questions",
                            narrative:
                                "User selects <strong>Weather + Math</strong>: one prompt combining meteorology (<em>weather in Tokyo</em>) and arithmetic (<em>12 times 12</em>).",
                            payload: `POST /api/multi-tool-agent
{ "message": "What's the weather in Tokyo, and what is 12 times 12?" }`,
                            desc: "Compound prompts test whether the agent can discriminate among 4 registered tools and combine multiple outputs.",
                        },
                        {
                            title: "Expose All 4 Tool Schemas to Agent",
                            layer: "Tool Registry",
                            uiState: "submitting",
                            buttonText: "Loading 4-tool registry…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "get_weather, add, multiply, get_population",
                            narrative:
                                "<code>create_agent</code> binds four typed Python functions so the LLM can choose the exact subset needed.",
                            payload: `tools = [
  get_weather,     # (city: str) -> str
  add,             # (a: float, b: float) -> float
  multiply,        # (a: float, b: float) -> float
  get_population,  # (city: str) -> str
]`,
                            desc: "Clear, non-overlapping docstrings keep <code>add</code> vs <code>multiply</code> and <code>get_weather</code> vs <code>get_population</code> unambiguous.",
                        },
                        {
                            title: "ReAct Planner Selects get_weather & multiply",
                            layer: "ReAct Planner",
                            uiState: "processing",
                            statusText: "Decomposing compound query into 2 tool calls…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Ignores add & get_population",
                            narrative:
                                "Because neither sub-question depends on the other's output, the LLM dispatches <code>get_weather(city='Tokyo')</code> and <code>multiply(a=12, b=12)</code> together.",
                            payload: `AIMessage(tool_calls=[
  {"name": "get_weather", "args": {"city": "Tokyo"}, "id": "call_w1"},
  {"name": "multiply",    "args": {"a": 12, "b": 12}, "id": "call_m2"}
])`,
                            desc: "Delegating arithmetic to <code>multiply(12, 12)</code> guarantees exact floating-point math instead of token-prediction arithmetic.",
                        },
                        {
                            title: "Execute Both Python Functions & Collect ToolMessages",
                            layer: "Tool Execution",
                            uiState: "processing",
                            statusText: "Running get_weather('Tokyo') and multiply(12, 12)…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "sunny 28°C + 144.0" },
                            meta: "2 ToolMessages appended",
                            narrative:
                                "LangChain invokes both functions in Python and appends two <code>ToolMessage</code> observations to the state.",
                            payload: `ToolMessage(name="get_weather", content="The weather in Tokyo is sunny, 28 degrees C.")
ToolMessage(name="multiply",    content="144.0")`,
                            desc: "Each tool executes deterministically and returns typed results into the message graph.",
                        },
                        {
                            title: "Synthesize Complete Answer from Both Observations",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · tool_called = true",
                            narrative:
                                "Guided by the tight system prompt (<em>'Always state the final result clearly and completely'</em>), the agent reports both 28°C sunny weather and 144.",
                            payload: `{
  "response": "The weather in Tokyo is currently sunny and 28°C, and 12 times 12 is 144.",
  "tool_called": true
}`,
                            desc: "Tight system prompting ensures the LLM quotes concrete numbers instead of vague summaries.",
                        },
                    ],
                },
                {
                    label: "Population + Addition (Chained Multi-Step)",
                    chipLabel: "Population + Addition",
                    fields: [
                        {
                            label: "Chained Question",
                            value: "What is the population of Tokyo plus 500,000?",
                        },
                    ],
                    metrics: [
                        { k: "Reasoning Mode", v: "Sequential 2-Hop ReAct" },
                        { k: "Hop 1 Tool", v: "get_population('Tokyo')" },
                        { k: "Hop 2 Tool", v: "add(14000000, 500000)" },
                        { k: "Final Value", v: "14,500,000" },
                    ],
                    output:
                        "🛠️ Sequential ReAct Trace:\n• Hop 1: get_population(city='Tokyo') -> '14 million'\n• Hop 2: add(a=14000000, b=500000) -> 14500000.0\n\n🤖 Final Agent Answer:\nThe approximate population of Tokyo is 14 million (14,000,000). Adding 500,000 gives 14,500,000 (14.5 million).",
                    steps: [
                        {
                            title: "Ask Dependent Two-Step Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Step 2 depends on Step 1's output!",
                            narrative:
                                "User selects <strong>Population + Addition</strong> (<code>What is the population of Tokyo plus 500,000?</code>). The agent cannot call <code>add(a, 500000)</code> until it first discovers Tokyo's population!",
                            payload: `{ "message": "What is the population of Tokyo plus 500,000?" }`,
                            desc: "Unlike parallel queries, dependent calculations require multi-hop ReAct (Reason -> Act -> Observe -> Reason -> Act).",
                        },
                        {
                            title: "Hop 1 Plan: Look Up Tokyo Population First",
                            layer: "ReAct Hop 1",
                            uiState: "submitting",
                            buttonText: "Hop 1: get_population…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Calls get_population('Tokyo')",
                            narrative:
                                "The planner inspects the 4 tools and first calls <code>get_population(city='Tokyo')</code>.",
                            payload: `AIMessage(tool_calls=[
  {"name": "get_population", "args": {"city": "Tokyo"}, "id": "call_pop_1"}
])`,
                            desc: "ReAct solves missing variables one hop at a time.",
                        },
                        {
                            title: "Hop 1 Observe & Hop 2 Plan: Convert '14 million' -> add()",
                            layer: "Tool + ReAct Hop 2",
                            uiState: "processing",
                            statusText: "Observed '14 million' -> invoking add(14000000, 500000)…",
                            nodeStates: ["done", "done", "active", "tool", "idle"],
                            nodeSubs: { 3: "get_population -> '14 million'" },
                            meta: "Bridges natural text to float args",
                            narrative:
                                "<code>get_population('Tokyo')</code> returns the string <code>'14 million'</code>. The LLM parses <code>'14 million'</code> into the numeric float <code>14000000</code> and dispatches <code>add(a=14000000, b=500000)</code>!",
                            payload: `ToolMessage(name="get_population", content="14 million")
# LLM Hop 2 reasoning converts "14 million" -> 14000000:
AIMessage(tool_calls=[
  {"name": "add", "args": {"a": 14000000, "b": 500000}, "id": "call_add_2"}
])`,
                            desc: "Notice why LLM + Python tools complement each other: the LLM translates prose (<code>'14 million'</code>) into typed floats while Python performs exact addition.",
                        },
                        {
                            title: "Hop 2 Execute: add(14000000, 500000)",
                            layer: "Tool Execution",
                            uiState: "processing",
                            statusText: "Computing 14000000 + 500000 in Python…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            nodeSubs: { 3: "add() -> 14500000.0" },
                            meta: "Exact arithmetic result",
                            narrative:
                                "Python executes <code>add(14000000, 500000)</code> and appends <code>ToolMessage(content='14500000.0')</code>.",
                            payload: `ToolMessage(name="add", tool_call_id="call_add_2", content="14500000.0")`,
                            desc: "Both tool hops are now recorded in the agent's message state.",
                        },
                        {
                            title: "Synthesize Chained Result",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 2 sequential hops",
                            narrative:
                                "With both facts resolved, the agent exits the loop and states the complete answer clearly.",
                            payload: `{
  "response": "The approximate population of Tokyo is 14 million (14,000,000). Adding 500,000 gives 14,500,000 (14.5 million).",
  "tool_called": true
}`,
                            desc: "Chained multi-tool reasoning solved a composite question neither single tool could answer alone.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/05_langchain_multi_tools.py",
            code: `def get_weather(city: str) -> str:
    """Get the current weather for a given city."""
    return f"The weather in {city} is sunny, 28 degrees C."

def add(a: float, b: float) -> float:
    """Add two numbers together."""
    return a + b

def multiply(a: float, b: float) -> float:
    """Multiply two numbers together."""
    return a * b

def get_population(city: str) -> str:
    """Get the approximate population of a major city."""
    data = {"new york": "8.5 million", "london": "9 million", "bangalore": "13 million", "tokyo": "14 million"}
    return data.get(city.lower(), f"Sorry, I don't have population data for {city}.")

agent = create_agent(
    model=llm,
    tools=[get_weather, add, multiply, get_population],
    system_prompt="You are a helpful assistant. Use the available tools when needed. Always state the final result clearly and completely in your answer.",
)`,
            takeaways: [
                "<strong>Parallel vs Sequential ReAct:</strong> Independent sub-questions trigger parallel tool calls in 1 hop, while dependent calculations chain across multiple Reason -> Act -> Observe hops.",
                "<strong>Semantic-to-Symbolic Bridging:</strong> LLMs excel at translating prose tool outputs (like <code>'14 million'</code>) into typed numeric arguments (<code>14000000</code>) for downstream math tools.",
                "<strong>Explicit Synthesis Guardrails:</strong> Instructing the agent to <em>'Always state the final result clearly and completely'</em> prevents terse replies that omit computed values.",
            ],
        },
    ],
};
