/* ==========================================================================
   09-interviewiq — Interactive Animated Demo Walkthrough Data
   Covers:
   1) Evaluator ReAct Loop & STAR Diagnostic (POST /evaluate + 3 scoring tools)
   2) Adaptive Interviewer Agent — Pick Next Question (GET /next-question)
   3) Mid-Session AI Coach Chat & Final Executive Report (POST /coach, GET /report)
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "09-interviewiq",
    icon: "🎙️",
    title: "InterviewIQ",
    tagline: "Two-agent AI mock-interview coach with ReAct STAR/filler/relevance tool diagnostics, adaptive question selection, and anti-recency-bias session memory",
    docLink: {
        href: "explanation/interviewiq.html",
        label: "📖 Full Architecture & Code Deep-Dive",
    },
    demos: [
        {
            id: "evaluator-react-loop",
            number: "01",
            title: "🎯 Evaluator ReAct Loop & STAR Diagnostic",
            concept:
                "Authentic ReAct tool-calling evaluator: the LLM dynamically invokes score_relevance, check_star_structure, and detect_filler_words before synthesizing coaching feedback and persisting the turn in InterviewSessionMemory.",
            endpoint: "POST /evaluate",
            explainerHref: "explanation/interviewiq.html",
            actionLabel: "Evaluate Answer",
            busyLabel: "Running ReAct tool-calling diagnostic…",
            nodes: [
                { kind: "1. Candidate", name: "Answer Workspace", sub: "Question + Rubric" },
                { kind: "2. Gateway", name: "Flask /evaluate", sub: "Lookup Q + 30/hr Cap" },
                { kind: "3. ReAct LLM", name: "EvaluatorAgent", sub: "Selects 3 diagnostic tools" },
                { kind: "4. Python Tools", name: "3 Deterministic Tools", sub: "Relevance · STAR · Fillers" },
                { kind: "5. Memory + UI", name: "Session & Coach Card", sub: "add_turn() + Feedback" },
            ],
            scenarios: [
                {
                    label: "Strong Behavioral STAR Answer (92/100 · STAR 100% · 0 Fillers)",
                    chipLabel: "⚡ Strong STAR (92/100)",
                    options: [
                        { label: "Category", value: "Behavioral (Question 1 of 5)" },
                        { label: "Expected Concepts", value: "12 rubric keywords" },
                    ],
                    fields: [
                        {
                            label: "Interview Question",
                            value: "Tell me about a time you had a major conflict or disagreement with a teammate and how you handled it.",
                        },
                        {
                            label: "Candidate Response",
                            value: "In my previous role, our team faced a major conflict and disagreement over API design. My task was achieving alignment and resolution. I facilitated technical reviews, actively listened to every perspective, and proposed a compromise. As a result, we delivered a 35% latency reduction.",
                        },
                    ],
                    metrics: [
                        { k: "Relevance Score", v: "92 / 100 (9/12 kw)" },
                        { k: "STAR Framework", v: "100% (S · T · A · R ✅)" },
                        { k: "Filler Words", v: "0 (0.0% Density)" },
                        { k: "Tools Invoked", v: "3 ReAct Tool Calls" },
                    ],
                    output:
                        "📊 Instant Diagnostic & AI Coach Observation (Turn #1 Logged):\n\n• `score_relevance` → 92/100 (Matched 9/12 rubric concepts via inflection-aware regex: conflict, disagreement, team, alignment, resolution, perspective, listen, compromise; missed: communication, collaborate, respect).\n• `check_star_structure` → 100.0% (`['Situation', 'Task', 'Action', 'Result']` all present, including quantifiable `35%` Result).\n• `detect_filler_words` → 0 fillers (`0.0%` density across 44 words).\n\n💬 Coach Feedback: \"Excellent behavioral response! You hit all four STAR stages cleanly—anchoring the API conflict (S/T), detailing how you facilitated reviews and listened (A), and closing with a concrete 35% latency win (R). Mentioning ongoing team collaboration norms would push relevance to 100.\"",
                    steps: [
                        {
                            title: "Load Behavioral Question & Candidate Response",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "question_id = 1 (Behavioral) · 44 words",
                            narrative:
                                "The candidate loads a structured STAR answer for Question #1 (Teammate Conflict) and clicks <strong>Evaluate Answer</strong>.",
                            payload: `{
  "question_id": 1,
  "category": "Behavioral",
  "expected_keywords": ["conflict", "disagreement", "perspective", "listen", "communication", "compromise", "resolution", "collaborate", "respect", "team", "alignment", "outcome"]
}`,
                            desc: "The frontend displays expected domain concept chips and tracks live character count.",
                        },
                        {
                            title: "POST /evaluate & Lookup Question Rubric",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /evaluate…",
                            statusText: "Validating answer, checking 30/hr quota, and fetching Question #1 rubric…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py · get_question_by_id(1)",
                            narrative:
                                "Flask validates the non-empty answer, enforces the 30 POST/hr SQLite rate limit, looks up Question #1's 12 expected keywords from <code>interview_bank.py</code>, and calls <code>_agent.evaluate_answer(q, answer)</code>.",
                            payload: `POST /evaluate HTTP/1.1
{
  "question_id": 1,
  "answer": "In my previous role, our team faced a major conflict and disagreement over API design..."
}`,
                            desc: "Rubric keywords stay server-authoritative in <code>interview_bank.py</code> so client payloads cannot spoof scoring.",
                        },
                        {
                            title: "ReAct Turn 1: LLM Dynamically Requests 3 Diagnostic Tools",
                            layer: "EvaluatorAgent Loop",
                            uiState: "processing",
                            statusText: "LLM emitting parallel tool_calls for relevance, STAR, and fillers…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "agent.py · _run_loop() + _create_with_retry()",
                            narrative:
                                "Guided by <code>SYSTEM_PROMPT</code>, the LLM inspects <code>TOOLS_SCHEMA</code> and emits three parallel function calls—never guessing numerical scores on its own! <code>_create_with_retry()</code> guards against Groq <code>tool_use_failed</code> token glitches.",
                            payload: `"tool_calls": [
  { "id": "call_rel",  "function": { "name": "score_relevance",     "arguments": "{\\"answer\\": \\"...\\", \\"expected_keywords\\": [...]}" } },
  { "id": "call_star", "function": { "name": "check_star_structure", "arguments": "{\\"answer\\": \\"...\\"}" } },
  { "id": "call_fil",  "function": { "name": "detect_filler_words",  "arguments": "{\\"answer\\": \\"...\\"}" } }
]`,
                            desc: "Separating deterministic scoring (Python tools) from qualitative coaching (LLM) prevents hallucinated grades.",
                        },
                        {
                            title: "Execute Deterministic Regex Tools in tools.py",
                            layer: "Python Tool Engine",
                            uiState: "processing",
                            statusText: "Running inflection-aware keyword matcher, STAR regexes, and filler scanner…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            meta: "tools.py · 92/100 | STAR 100% | 0 fillers",
                            narrative:
                                "Python executes all three tools and returns structured dicts (not flat strings!): inflection-aware regexes match <code>listened → listen</code> (9/12 = 75% coverage → calibrated <code>92/100</code>), all 4 STAR cue groups match (<code>100.0%</code>), and 0 fillers are detected.",
                            payload: `results_out = {
  "score_relevance":      { "score": 92, "total_matched": 9, "total_expected": 12, "unmatched_keywords": ["communication", "collaborate", "respect"] },
  "check_star_structure": { "star_score": 100.0, "is_star_complete": true, "covered_components": ["Situation", "Task", "Action", "Result"] },
  "detect_filler_words":  { "total_filler_count": 0, "filler_density_per_100_words": 0.0, "detected_fillers": {} }
}`,
                            desc: "Returning structured dicts allows <code>InterviewSessionMemory</code> to compute exact numerical aggregations later.",
                        },
                        {
                            title: "Synthesize Coaching Feedback & Append to Session Memory",
                            layer: "Memory & UI Update",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "memory.add_turn(turn_id=1) · HTTP 200 OK",
                            narrative:
                                "On ReAct Turn 2, the LLM reads the 3 tool dicts and writes encouraging, specific feedback. <code>self.memory.add_turn()</code> appends Turn #1 to <code>InterviewSessionMemory</code>, lighting up all 4 <code>S-T-A-R</code> pills in the UI!",
                            payload: `{
  "turn": 1,
  "relevance_evaluation": { "score": 92 },
  "star_evaluation":      { "star_score": 100.0, "is_star_complete": true },
  "filler_evaluation":    { "total_filler_count": 0, "filler_density_per_100_words": 0.0 },
  "feedback": "Excellent behavioral response! You hit all four STAR stages cleanly..."
}`,
                            desc: "Frontend updates the 3 diagnostic stat cards, coach box, and Live Session Scorecard table simultaneously.",
                        },
                    ],
                },
                {
                    label: "Weak Filler-Heavy Answer (28/100 · STAR 25% · High Fillers)",
                    chipLabel: "⚠️ Weak Filler Answer (28/100)",
                    options: [
                        { label: "Category", value: "Behavioral (Question 1 of 5)" },
                        { label: "Expected Concepts", value: "12 rubric keywords" },
                    ],
                    fields: [
                        {
                            label: "Interview Question",
                            value: "Tell me about a time you had a major conflict or disagreement with a teammate and how you handled it.",
                        },
                        {
                            label: "Candidate Response",
                            value: "Um, at my previous company, basically like a teammate had a disagreement with my PR, you know. Honestly I sort of told them my code worked right, so they eventually merged it.",
                        },
                    ],
                    metrics: [
                        { k: "Relevance Score", v: "⚠️ 28 / 100 (2/12 kw)" },
                        { k: "STAR Framework", v: "⚠️ 25% (Only 'S')" },
                        { k: "Filler Words", v: "⚠️ 7 (21.9% Density)" },
                        { k: "Missing STAR", v: "Task · Action · Result" },
                    ],
                    output:
                        "📊 Instant Diagnostic & AI Coach Observation:\n\n• `score_relevance` → 28/100 (Matched only 2/12 concepts: `disagreement`, `teammate/team`; missed `listen`, `perspective`, `compromise`, `resolution`, `alignment`, `outcome`).\n• `check_star_structure` → 25.0% (Covered `['Situation']` via 'at my previous company'; Missing `['Task', 'Action', 'Result']`).\n• `detect_filler_words` → 7 fillers (`21.9%` density!): `um (1), basically (1), like (1), you know (1), honestly (1), sort of (1), right (1)`.\n\n💬 Coach Feedback: \"You set the Situation, but 7 filler words (21.9% density) undercut clarity, and Task, Action, and Result are missing. Reframe around listening to your teammate's perspective (Action), finding an engineering compromise, and measuring the post-merge outcome (Result).\"",
                    steps: [
                        {
                            title: "Load Casual Filler-Heavy Candidate Response",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "question_id = 1 · Casual conversational answer",
                            narrative: "Candidate clicks <strong>⚠️ Load Weak Answer</strong>, populating an unstructured response heavy with conversational crutches (<em>um, basically, like, you know, honestly, sort of</em>).",
                            payload: `{ "question_id": 1, "answer": "Um, at my previous company, basically like a teammate had a disagreement..." }`,
                            desc: "Simulates a realistic under-prepared behavioral answer.",
                        },
                        {
                            title: "POST /evaluate to Flask Server",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /evaluate",
                            narrative: "Flask validates the payload and invokes <code>EvaluatorAgent.evaluate_answer()</code>.",
                            payload: `POST /evaluate -> Question #1 rubric (12 expected keywords)`,
                            desc: "Request dispatched to the ReAct evaluator.",
                        },
                        {
                            title: "LLM Invokes All 3 Diagnostic Tools",
                            layer: "EvaluatorAgent Loop",
                            uiState: "processing",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "3 tool_calls emitted",
                            narrative: "EvaluatorAgent requests <code>score_relevance</code>, <code>check_star_structure</code>, and <code>detect_filler_words</code>.",
                            payload: `tool_calls = ["score_relevance", "check_star_structure", "detect_filler_words"]`,
                            desc: "Identical objective rubric applied regardless of answer quality.",
                        },
                        {
                            title: "Tools Flag Low Coverage (28/100), Missing T-A-R & 21.9% Fillers",
                            layer: "Python Tool Engine",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "⚠️ 28/100 · 7 Fillers" },
                            meta: "2/12 kw (28/100) · STAR 25% · 7 fillers",
                            narrative:
                                "Deterministic regex tools expose all three weaknesses simultaneously: <code>2/12</code> keyword ratio falls in the <code>&lt;25%</code> curve band (<code>28/100</code>), only <code>Situation</code> matches (<code>25%</code> STAR), and 7 fillers produce a <code>21.9%</code> filler density!",
                            payload: `{
  "score_relevance":      { "score": 28, "total_matched": 2, "unmatched_keywords": ["conflict", "perspective", "listen", "compromise", "resolution"] },
  "check_star_structure": { "star_score": 25.0, "covered_components": ["Situation"], "missing_components": ["Task", "Action", "Result"] },
  "detect_filler_words":  { "total_filler_count": 7, "filler_density_per_100_words": 21.9 }
}`,
                            desc: "Pinpoints exact missing rubric concepts and exact filler word counts.",
                        },
                        {
                            title: "Deliver Targeted Repair Plan & Log Weak Turn",
                            layer: "Memory & UI Update",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "warn", "done"],
                            meta: "Turn logged for Interviewer & Coach follow-up",
                            narrative: "LLM translates the raw tool diagnostics into constructive coaching, and <code>InterviewSessionMemory</code> records the <code>28/100</code> score so the Interviewer and Coach agents can adapt next.",
                            payload: `{ "turn": 1, "relevance": 28, "star_score": 25.0, "fillers": 7 }`,
                            desc: "UI highlights only the 'S' badge in STAR and flags high filler density in amber.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/agent.py",
            code: `def _run_loop(self, messages: list, results_out: dict | None = None) -> str:
    for _ in range(MAX_TOOL_ROUNDS):
        response = self._create_with_retry(
            model=self._model, messages=messages, tools=TOOLS_SCHEMA, tool_choice="auto"
        )
        msg = response.choices[0].message
        if not msg.tool_calls:
            return msg.content or ""

        messages.append(msg)
        for call in msg.tool_calls:
            args = json.loads(call.function.arguments) if call.function.arguments else {}
            result = self._tool_functions[call.function.name](args)
            if results_out is not None and call.function.name != "generate_final_report":
                results_out[call.function.name] = result
            messages.append({
                "role": "tool",
                "tool_call_id": call.id,
                "content": result if isinstance(result, str) else json.dumps(result),
            })`,
            takeaways: [
                "<strong>Tools Return Dicts, Not Strings:</strong> Returning typed Python dicts from <code>tools.py</code> lets the LLM coach clearly <em>and</em> lets <code>InterviewSessionMemory</code> aggregate exact numbers.",
                "<strong>Inflection-Aware Keyword Curves:</strong> Expanding stems (<code>resolution → resolve/resolving</code>, <code>listen → listened</code>) prevents unfair false negatives on natural phrasing.",
                "<strong>Offline Graceful Degradation:</strong> When no API key is configured, <code>_deterministic_evaluate()</code> runs the exact same 3 tools offline.",
            ],
        },
        {
            id: "adaptive-interviewer-agent",
            number: "02",
            title: "🧭 Adaptive Interviewer Agent (Pick Next Question)",
            concept:
                "Minimalist two-agent orchestration: a specialized InterviewerAgent reads shared InterviewSessionMemory (read-only, zero scoring tools) to drill weak skill families (<60/100) or switch families for breadth after strong answers.",
            endpoint: "GET /next-question",
            explainerHref: "explanation/interviewiq.html",
            actionLabel: "🧭 Interviewer: Pick Next",
            busyLabel: "InterviewerAgent inspecting session scorecard…",
            nodes: [
                { kind: "1. Action", name: "Pick Next Button", sub: "GET /next-question" },
                { kind: "2. Shared State", name: "Session Memory", sub: "Read-only scorecard" },
                { kind: "3. Recap", name: "build_summary()", sub: "Family + <60 check" },
                { kind: "4. Agent #2", name: "InterviewerAgent", sub: "LLM + Rules fallback" },
                { kind: "5. Navigate", name: "Question Stepper", sub: "Auto-loads chosen Q" },
            ],
            scenarios: [
                {
                    label: "Weak Technical Score (22/100) → System Design Engineering Probe",
                    chipLabel: "Weak Tech → System Design Probe",
                    options: [
                        { label: "Prior Session Turns", value: "T1 Behavioral 92/100 · T2 Technical 22/100" },
                        { label: "Weak Threshold", value: "< 60 / 100 (Stay in Family)" },
                    ],
                    fields: [
                        {
                            label: "Shared Session Memory Snapshot",
                            value: "Turn 1 [Behavioral · people]: 92/100 | Turn 2 [Technical · engineering]: 22/100 (WEAK) | Remaining: Problem-Solving, Leadership, System Design",
                        },
                    ],
                    metrics: [
                        { k: "Last Turn Verdict", v: "22/100 (< 60 WEAK)" },
                        { k: "Active Family", v: "engineering (Stay)" },
                        { k: "Chosen Category", v: "System Design (Q5)" },
                        { k: "Decision Source", v: "llm (JSON verified)" },
                    ],
                    output:
                        "🧭 InterviewerAgent Decision (`GET /next-question`):\n\n• Chosen Question: Question #5 — **System Design** (*\"How would you design a distributed URL shortening service like TinyURL capable of handling billions of redirects?\"*)\n• Candidate-Facing Reason: *\"Your Technical microservices answer scored 22/100, so we're staying in the engineering family with System Design to give you another shot at distributed architecture skills.\"*\n• Policy Applied: Relevance `22 < 60` (`WEAK_THRESHOLD`) → stay within `engineering` (`Technical`, `System Design`, `Problem-Solving`) rather than jumping back to `people`.",
                    steps: [
                        {
                            title: "Click '🧭 Interviewer: Pick Next' After Turn 2",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "GET /next-question (exempt from POST rate limit)",
                            narrative:
                                "After scoring <code>92/100</code> on Behavioral and <code>22/100</code> on Technical, the candidate clicks <strong>🧭 Interviewer: Pick Next</strong>. Notice it uses <code>GET</code> because it only reads memory—preserving the 30 POST/hr quota for evaluations and coaching!",
                            payload: `GET /next-question HTTP/1.1
# Shared _memory holds 2 completed turns (Q1 Behavioral=92, Q2 Technical=22)`,
                            desc: "Using HTTP GET for read-only agent planning avoids burning mutating POST rate-limit budget.",
                        },
                        {
                            title: "Filter Unanswered Bank & Read Shared Memory",
                            layer: "Shared Memory",
                            uiState: "submitting",
                            buttonText: "Reading session memory…",
                            statusText: "Filtering unanswered questions from interview_bank.py…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "answered_ids = {1, 2} -> remaining = [Q3, Q4, Q5]",
                            narrative:
                                "<code>_interviewer.choose_next(_memory)</code> inspects <code>memory.turns</code> without touching any Evaluator tools, computing <code>available = ['Problem-Solving', 'Leadership', 'System Design']</code>.",
                            payload: `answered_ids = {1, 2}
available = ["Problem-Solving", "Leadership", "System Design"]
CATEGORY_FAMILIES = {
  "Behavioral": "people", "Leadership": "people",
  "Technical": "engineering", "System Design": "engineering", "Problem-Solving": "engineering"
}`,
                            desc: "Two agents collaborate through a clean shared memory object—no A2A network hops or microservice sprawl needed.",
                        },
                        {
                            title: "Build Plain-English Session Recap for Agent #2",
                            layer: "Context Builder",
                            uiState: "processing",
                            statusText: "Formatting turn history and WEAK (<60) signal via build_summary()…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "interviewer_agent.py · build_summary()",
                            narrative:
                                "<code>build_summary()</code> compresses raw memory into a crisp 5-line prompt highlighting each turn's score, flagging <code>Most recent answer: Technical (22/100, weak)</code>, and listing allowed categories.",
                            payload: `Answers so far (2):
- Turn 1 [Behavioral]: relevance 92/100, STAR 100.0%, fillers 0
- Turn 2 [Technical]: relevance 22/100, STAR 0.0%, fillers 0
Most recent answer: Technical (22/100, weak).
Available categories: Problem-Solving, Leadership, System Design.`,
                            desc: "Giving Agent #2 a distilled scorecard summary instead of raw transcripts saves 90%+ prompt tokens.",
                        },
                        {
                            title: "InterviewerAgent Selects Same-Family Probe (with Rules Fallback)",
                            layer: "InterviewerAgent",
                            uiState: "processing",
                            statusText: "Applying stay-in-family remediation policy (engineering -> System Design)…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "_ask_llm() + _parse_reply() + _rule_based() safety net",
                            narrative:
                                "Following its specialized system prompt (<em>after relevance &lt; 60, stay in the same family</em>), the Interviewer picks <code>System Design</code> in the <code>engineering</code> family. <code>_parse_reply()</code> validates that the chosen category is genuinely in <code>available</code> (falling back to <code>_rule_based()</code> if the LLM hallucinates).",
                            payload: `// Interviewer LLM JSON response:
{
  "category": "System Design",
  "reason": "Your Technical answer scored 22/100, so let's stay in engineering with System Design to practice distributed architecture."
}`,
                            desc: "Validating LLM choices against <code>available</code> + deterministic <code>_rule_based()</code> fallback guarantees 100% uptime.",
                        },
                        {
                            title: "Switch Active Question & Display Rationale Banner",
                            layer: "UI Navigation",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "question_id = 5 (System Design) loaded",
                            narrative:
                                "Flask returns <code>question_id: 5</code>, <code>category: \"System Design\"</code>, and <code>reason</code>; the UI reveals the <code>#interviewerPick</code> banner and jumps the question stepper directly to Q5 (TinyURL).",
                            payload: `{
  "done": false,
  "question_id": 5,
  "category": "System Design",
  "reason": "Your Technical answer scored 22/100, so let's stay in engineering with System Design to practice distributed architecture.",
  "source": "llm"
}`,
                            desc: "Candidate sees transparent coaching rationale for why the interview adapted.",
                        },
                    ],
                },
                {
                    label: "Strong Engineering Turn (96/100) → Leadership Escalation",
                    chipLabel: "Strong Score → Leadership Switch",
                    options: [
                        { label: "Prior Session Turns", value: "T1 Behavioral 92 · T2 Technical 98 · T3 SysDesign 96" },
                        { label: "Breadth Rule", value: ">= 60 / 100 (Switch Family)" },
                    ],
                    fields: [
                        {
                            label: "Shared Session Memory Snapshot",
                            value: "Turn 1 [Behavioral · people]: 92/100 | Turn 2 [Technical · engineering]: 98/100 | Turn 3 [System Design · engineering]: 96/100 (STRONG) | Remaining: Problem-Solving, Leadership",
                        },
                    ],
                    metrics: [
                        { k: "Last Turn Verdict", v: "96/100 (>= 60 STRONG)" },
                        { k: "Family Switch", v: "engineering → people" },
                        { k: "Chosen Category", v: "Leadership (Q4)" },
                        { k: "Decision Source", v: "llm (Breadth Rule)" },
                    ],
                    output:
                        "🧭 InterviewerAgent Decision (`GET /next-question`):\n\n• Chosen Question: Question #4 — **Leadership** (*\"Tell me about a high-stakes project you led where you had to manage tight deadlines and shifting requirements.\"*)\n• Candidate-Facing Reason: *\"Strong System Design answer (96/100) — switching from engineering back to people/executive skills with Leadership to test breadth under tight deadlines.\"*\n• Policy Applied: Relevance `96 >= 60` (`STRONG`) → switch family (`engineering` → `people`) to evaluate executive leadership and stakeholder management.",
                    steps: [
                        {
                            title: "Request Next Question After Strong 96/100 Engineering Turn",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "3 strong turns recorded in memory",
                            narrative: "Candidate nails System Design (<code>96/100</code>) and clicks <strong>🧭 Interviewer: Pick Next</strong>.",
                            payload: `GET /next-question -> answered_ids = {1, 2, 5}`,
                            desc: "Remaining unanswered categories are <code>Problem-Solving</code> (engineering) and <code>Leadership</code> (people).",
                        },
                        {
                            title: "Inspect Remaining Categories in Shared Memory",
                            layer: "Shared Memory",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "available = ['Problem-Solving', 'Leadership']",
                            narrative: "InterviewerAgent identifies one remaining <code>engineering</code> category and one remaining <code>people</code> category.",
                            payload: `available = ["Problem-Solving", "Leadership"]`,
                            desc: "Both families have an open candidate slot.",
                        },
                        {
                            title: "Summarize Strong Engineering Momentum",
                            layer: "Context Builder",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Most recent: System Design (96/100, strong)",
                            narrative: "<code>build_summary()</code> marks the most recent turn <code>strong</code> (<code>96 &gt;= 60</code>).",
                            payload: `Most recent answer: System Design (96/100, strong).\nAvailable categories: Problem-Solving, Leadership.`,
                            desc: "Signals the breadth-switching policy.",
                        },
                        {
                            title: "Switch Family from Engineering to Leadership",
                            layer: "InterviewerAgent",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "engineering != people -> pick Leadership",
                            narrative: "Agent switches families from <code>engineering</code> to <code>people</code>, selecting <strong>Leadership</strong> (Question #4).",
                            payload: `{"category": "Leadership", "reason": "Strong System Design answer (96/100) — switching to Leadership to test breadth."}`,
                            desc: "Mirrors how real human bar-raisers pivot across competency pillars once a pillar is proven.",
                        },
                        {
                            title: "Load Question #4 (High-Stakes Leadership)",
                            layer: "UI Navigation",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "question_id = 4 (Leadership) active",
                            narrative: "Frontend displays the Leadership escalation banner and loads Question #4's 12 executive rubric keywords.",
                            payload: `{ "done": false, "question_id": 4, "category": "Leadership", "source": "llm" }`,
                            desc: "Stepper transitions smoothly to Question #4.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/interviewer_agent.py",
            code: `def choose_next(self, memory) -> dict | None:
    answered_ids = {t["question_id"] for t in memory.turns}
    remaining = [q for q in QUESTIONS if q["id"] not in answered_ids]
    if not remaining:
        return None
    available = list(dict.fromkeys(q["category"] for q in remaining))

    # Ask specialized LLM planner first; fall back deterministically to _rule_based()
    decision = self._ask_llm(memory, available) if (self._client and len(available) > 1) else None
    if decision is None:
        decision = self._rule_based(memory, available)

    question = next(q for q in remaining if q["category"] == decision["category"])
    return {**decision, "question": question}`,
            takeaways: [
                "<strong>Single-Responsibility Multi-Agent Design:</strong> <code>EvaluatorAgent</code> scores answers with tools; <code>InterviewerAgent</code> plans curriculum with zero tools, sharing only read-only session memory.",
                "<strong>Distilled Cross-Agent Context:</strong> Passing a 5-line scorecard summary instead of full answer transcripts prevents context bloat and keeps routing snappy.",
                "<strong>Constrained Choice + Rule Fallback:</strong> Validating the LLM's category pick against <code>available</code> with a <code>_rule_based()</code> fallback guarantees valid state transitions.",
            ],
        },
        {
            id: "coach-chat-and-report",
            number: "03",
            title: "🤖 Mid-Session AI Coach Chat & Final Executive Report",
            concept:
                "Eliminates LLM recency bias during mid-session meta-questions ('What is my weakest area so far?') by calling generate_final_report over InterviewSessionMemory's global 3-key tuple sort, and compiles the Final Executive Assessment.",
            endpoint: "POST /coach · GET /report",
            explainerHref: "explanation/interviewiq.html",
            actionLabel: "Ask Coach / Pull Report",
            busyLabel: "Aggregating full session memory without recency bias…",
            nodes: [
                { kind: "1. Candidate", name: "Coach Chat / Report", sub: "Meta-query or Final btn" },
                { kind: "2. Gateway", name: "Flask /coach | /report", sub: "Routes to Agent/Memory" },
                { kind: "3. Tool Call", name: "generate_final_report", sub: "LLM invokes session tool" },
                { kind: "4. Anti-Bias", name: "get_weakest_area()", sub: "min(rel, star, -fillers)" },
                { kind: "5. Output", name: "Grounded Coaching", sub: "Chat reply / Modal report" },
            ],
            scenarios: [
                {
                    label: "Mid-Session Meta-Query: 'What is my weakest area so far?'",
                    chipLabel: "🔍 Weakest Area? (Anti-Recency Bias)",
                    options: [
                        { label: "Endpoint", value: "POST /coach" },
                        { label: "Session State", value: "T1: 92 · T2: 28 (Weakest!) · T3: 94 (Latest)" },
                    ],
                    fields: [
                        {
                            label: "Candidate Coach Chat Question",
                            value: "What is my weakest area so far, and what specific concepts did I miss?",
                        },
                    ],
                    metrics: [
                        { k: "Latest Turn (T3)", v: "94/100 (Recency Trap)" },
                        { k: "Global Weakest", v: "Turn 2 Technical (28)" },
                        { k: "Tool Invoked", v: "generate_final_report" },
                        { k: "Session Average", v: "71.3 / 100 (3 Turns)" },
                    ],
                    output:
                        "🤖 InterviewIQ Coach Reply (Grounded in Full-Session Tool Aggregation):\n\n\"Across your 3 answers so far (71/100 average relevance), your weakest area is **Turn 2 — Technical (Microservices Architecture)** at **28/100** (even though your most recent Problem-Solving answer was a strong 94/100!).\n\nOn Turn 2, you missed core distributed-systems concepts including **api gateway, kafka/message queue, circuit breaker, database per service, and idempotency**. Before your next engineering turn, focus on decoupling data stores and handling async failure modes.\"",
                    steps: [
                        {
                            title: "Ask Mid-Session Meta-Question After a Strong Turn 3",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "T1=92, T2=28, T3=94 -> Candidate asks 'What is my weakest area?'",
                            narrative:
                                "Notice the classic recency-bias trap: Turn 1 scored <code>92</code>, Turn 2 dipped to <code>28</code>, and the most recent Turn 3 scored <code>94</code>. Naive chat-history LLMs overly weight Turn 3—let's see how InterviewIQ prevents that.",
                            payload: `{
  "query": "What is my weakest area so far, and what specific concepts did I miss?"
}`,
                            desc: "Quick-prompt pill sends <code>POST /coach</code> without interrupting the active question.",
                        },
                        {
                            title: "POST /coach Dispatches EvaluatorAgent.ask_agent()",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /coach…",
                            statusText: "Routing meta-question into EvaluatorAgent.ask_agent()…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py · _agent.ask_agent(message)",
                            narrative:
                                "Flask routes the query into <code>_agent.ask_agent()</code>, which reuses the exact same ReAct <code>_run_loop()</code> and <code>TOOLS_SCHEMA</code>.",
                            payload: `messages = [
  {"role": "system", "content": SYSTEM_PROMPT},
  {"role": "user",   "content": "What is my weakest area so far, and what specific concepts did I miss?"}
]`,
                            desc: "Reusing one unified ReAct loop handles both per-answer scoring and session-level meta-coaching.",
                        },
                        {
                            title: "LLM Invokes generate_final_report() Tool",
                            layer: "ReAct Tool Call",
                            uiState: "processing",
                            statusText: "LLM calling generate_final_report({}) to inspect all turns…",
                            nodeStates: ["done", "done", "tool", "idle", "idle"],
                            meta: "tool_call: generate_final_report({})",
                            narrative:
                                "Because each HTTP call starts with a fresh <code>messages</code> list (and session state lives in <code>InterviewSessionMemory</code>), the LLM calls <code>generate_final_report()</code> to fetch exact statistics across every turn.",
                            payload: `"tool_calls": [{
  "id": "call_rep_01",
  "function": { "name": "generate_final_report", "arguments": "{}" }
}]`,
                            desc: "Storing structured history in Python memory rather than raw chat context prevents multi-turn prompt drift.",
                        },
                        {
                            title: "3-Key Tuple Sort Pinpoints Global Weakest Turn (Turn 2)",
                            layer: "Anti-Recency Memory",
                            uiState: "processing",
                            statusText: "Computing min(turns, key=lambda t: (rel, star, -fillers))…",
                            nodeStates: ["done", "done", "done", "tool", "idle"],
                            meta: "agent.py · get_weakest_area() -> Turn 2 (28/100)",
                            narrative:
                                "<code>memory.get_weakest_area()</code> ranks all turns by <code>(relevance ASC, star_score ASC, -filler_count ASC)</code>. Turn 2 (<code>(28, 0, 0)</code>) beats Turn 1 (<code>(92, 100, 0)</code>) and Turn 3 (<code>(94, 100, 0)</code>), surfacing Turn 2's exact <code>unmatched_keywords</code>!",
                            payload: `# sort_key(turn) = (rel, star, -fillers):
# Turn 1 [Behavioral]:      (92, 100.0, 0)
# Turn 2 [Technical]:       (28,   0.0, 0)  <-- min() GLOBAL WEAKEST!
# Turn 3 [Problem-Solving]: (94, 100.0, 0)
# Unmatched on Turn 2: ["api gateway", "kafka", "circuit breaker", "database per service", "idempotency"]`,
                            desc: "Deterministic Python sorting makes recency bias mathematically impossible.",
                        },
                        {
                            title: "Coach Synthesizes Actionable Study Advice",
                            layer: "Coach Chat Reply",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Appended to #chatMessages",
                            narrative:
                                "The LLM receives the full multi-turn summary from <code>generate_final_report</code> and replies with Turn 2's exact score (<code>28/100</code>) and missing microservices concepts.",
                            payload: `{
  "response": "Across your 3 answers so far (71/100 average), your weakest area is Turn 2 — Technical (28/100). Focus on api gateway, kafka, circuit breaker, database per service, and idempotency..."
}`,
                            desc: "Chat bubble renders in the right-hand Coach panel.",
                        },
                    ],
                },
                {
                    label: "Final Hiring Readiness Executive Report (GET /report)",
                    chipLabel: "🏆 Final Executive Report",
                    options: [
                        { label: "Endpoint", value: "GET /report" },
                        { label: "Completed Session", value: "4 Questions Answered across 4 Categories" },
                    ],
                    fields: [
                        {
                            label: "Session Scorecard Rollup Input",
                            value: "T1 Behavioral (92, STAR 100%, 0 fil) · T2 Technical (28, STAR 0%, 2 fil) · T3 Problem-Solving (94, STAR 100%, 0 fil) · T4 Leadership (91, STAR 100%, 1 fil)",
                        },
                    ],
                    metrics: [
                        { k: "Avg Relevance", v: "76.3 / 100 (4 Qs)" },
                        { k: "STAR Mastery", v: "75.0% (3/4 >= 75%)" },
                        { k: "Total Fillers", v: "3 (avg 0.8 / turn)" },
                        { k: "Strongest / Weakest", v: "Prob-Solv 94 / Tech 28" },
                    ],
                    output:
                        "🏆 InterviewIQ Final Assessment Report:\n\n• Top-Line KPIs: 4 Questions Answered | Average Relevance: 76.3/100 | STAR Framework Mastery: 75.0% | Total Fillers: 3 (0.8/turn).\n• Strongest Area: Problem-Solving (94/100 — Production Incident Diagnosis).\n• Weakest Area (Needs Focus): Technical (28/100 — Missing: api gateway, kafka, circuit breaker, database per service, idempotency).\n• Coach Recommendations:\n  1. Knowledge Depth: Solid baseline (76.3/100); deepen distributed microservices trade-offs.\n  2. Delivery: Clean, articulate delivery with minimal filler words (0.8/turn).\n  3. Structure: Consistently strong STAR narrative (75.0% mastery) with measurable Results.",
                    steps: [
                        {
                            title: "Click '🏆 Final Report' Button",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "GET /report · Opens #modalOverlay",
                            narrative: "Candidate finishes 4 interview turns and clicks <strong>🏆 Final Report</strong> to generate the executive readiness breakdown.",
                            payload: `GET /report HTTP/1.1`,
                            desc: "Uses HTTP GET so generating or re-opening the final report never consumes POST quota.",
                        },
                        {
                            title: "Flask Invokes memory.generate_final_report_dict()",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py · report()",
                            narrative: "Flask calls <code>_memory.generate_final_report_dict()</code> directly on the session store.",
                            payload: `_memory.generate_final_report_dict()`,
                            desc: "Instant zero-latency aggregation from structured turn dicts.",
                        },
                        {
                            title: "Aggregate Session Averages, STAR Mastery & Category Stats",
                            layer: "Session Aggregator",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "avg_relevance=76.3 · star_rate=75.0% · total_fillers=3",
                            narrative: "Computes session-wide relevance average, counts turns achieving <code>&gt;= 75%</code> STAR compliance, sums filler frequencies, and groups per-category averages via <code>get_category_breakdown()</code>.",
                            payload: `star_compliant = sum(1 for t in turns if star_score >= 75)  # 3 / 4 = 75.0%\ncategory_breakdown = {"Behavioral": 92.0, "Technical": 28.0, "Problem-Solving": 94.0, "Leadership": 91.0}`,
                            desc: "Every KPI is reproducibly derived from recorded tool evaluations.",
                        },
                        {
                            title: "Rank Strongest & Weakest Turns Without Recency Bias",
                            layer: "Anti-Recency Memory",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "max() -> Problem-Solving (94) | min() -> Technical (28)",
                            narrative: "<code>get_strongest_area()</code> and <code>get_weakest_area()</code> apply the 3-key tuple comparator to surface both bookends and extract up to 5 missed concepts on the weakest turn.",
                            payload: `strongest = {"category": "Problem-Solving", "relevance_score": 94}\nweakest   = {"category": "Technical", "relevance_score": 28, "unmatched_keywords": ["api gateway", "kafka", "circuit breaker", "database per service", "idempotency"]}`,
                            desc: "Surfaces exact gap keywords for post-interview study.",
                        },
                        {
                            title: "Render Markdown Executive Modal Report",
                            layer: "Executive Report",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #reportContent",
                            narrative: "Returns both structured JSON metrics and formatted Markdown rendered inside the full-screen report modal.",
                            payload: `{
  "total_questions": 4,
  "average_relevance": 76.3,
  "star_compliance_rate": 75.0,
  "total_fillers": 3
}`,
                            desc: "Complete hiring-readiness scorecard presented to the learner.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/agent.py",
            code: `def get_weakest_area(self) -> dict | None:
    if not self._turns:
        return None

    # 3-key tuple sort explicitly avoids LLM recency bias:
    # lower relevance, lower STAR %, higher filler count = weaker turn
    def sort_key(turn):
        r = turn["results"]
        rel = r.get("score_relevance", {}).get("score", 50)
        star = r.get("check_star_structure", {}).get("star_score", 50)
        fillers = r.get("detect_filler_words", {}).get("total_filler_count", 0)
        return (rel, star, -fillers)

    weakest = min(self._turns, key=sort_key)
    rel_data = weakest["results"].get("score_relevance", {})
    return {
        "turn_id": weakest["turn_id"],
        "category": weakest["category"],
        "relevance_score": rel_data.get("score", 0),
        "unmatched_keywords": rel_data.get("unmatched_keywords", []),
    }`,
            takeaways: [
                "<strong>Defeat Recency Bias with Structured Memory:</strong> LLMs naturally over-weight the latest chat turn; delegating session rollups to a Python <code>min()/max()</code> tool guarantees global accuracy.",
                "<strong>Unified ReAct Loop for Meta-Queries:</strong> Exposing <code>generate_final_report</code> as an agent tool lets candidates ask free-form progress questions at any point mid-interview.",
                "<strong>Zero-Token Executive Reports:</strong> Because every turn's tool outputs are stored as typed dicts, <code>GET /report</code> compiles instant executive summaries at zero extra LLM cost.",
            ],
        },
    ],
};
