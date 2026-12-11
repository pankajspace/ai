/* ==========================================================================
   10-shipment-exception-desk — Interactive Animated Demo Walkthrough Data
   Covers:
   1) LCEL Exception Triage & Policy Escalation Pipeline (POST /api/triage)
   2) Daily Triage Ledger & Category Payout Aggregation (GET /api/log & /api/summary)
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "10-shipment-exception-desk",
    icon: "🚚",
    title: "Shipment Exception Desk",
    tagline: "Northwind Logistics LangChain LCEL triage pipeline with deterministic policy payouts, tier-aware manager escalation, and daily KPI rollups",
    docLink: {
        href: "explanation/shipment-exception-desk.html",
        label: "📖 Full Architecture & Code Deep-Dive",
    },
    demos: [
        {
            id: "lcel-triage-pipeline",
            number: "01",
            title: "🚚 LCEL Exception Triage & Policy Escalation Pipeline",
            concept:
                "5-step hybrid AI + deterministic workflow: LangChain LCEL classify_chain categorizes free-text reports, Python policy calculators price payouts, tier-aware rules gate escalation ($100 Standard vs $50 Premium + auto-escalate unknown), and branched LCEL chains draft communications.",
            endpoint: "POST /api/triage",
            explainerHref: "explanation/shipment-exception-desk.html",
            actionLabel: "🚀 Triage & Process Exception",
            busyLabel: "Processing via LangChain LCEL pipeline…",
            nodes: [
                { kind: "1. Intake", name: "Flask /api/triage", sub: "Validate Text · $ · Tier" },
                { kind: "2. LCEL", name: "classify_chain", sub: "prompt | llm | clean" },
                { kind: "3. Policy", name: "Payout Calculator", sub: "tools.py USD Rules" },
                { kind: "4. Gate", name: "Tier Escalation", sub: "Std $100 · Prem $50" },
                { kind: "5. Branch", name: "Draft + Session Log", sub: "Email vs Mgr Briefing" },
            ],
            scenarios: [
                {
                    label: "Mild Delay ($50 · Standard → Auto-Resolved $15.00)",
                    chipLabel: "Mild Delay ($50 · Auto)",
                    options: [
                        { label: "Shipment Value", value: "$50.00 USD" },
                        { label: "Customer Account Tier", value: "Standard ($100 Cap)" },
                    ],
                    fields: [
                        {
                            label: "Exception Report Text",
                            value: "My shipment was scheduled for delivery yesterday afternoon. Tracking now indicates a weather delay at the regional depot and delivery is rescheduled for tomorrow.",
                        },
                    ],
                    metrics: [
                        { k: "Classified As", v: "DELAYED" },
                        { k: "Approved Payout", v: "$15.00 ($15 min floor)" },
                        { k: "Action Route", v: "✅ Auto-Resolved" },
                        { k: "Draft Chain", v: "draft_email_chain" },
                    ],
                    output:
                        "✅ AUTO-RESOLVED & APPROVED (Northwind Guarantee):\n\n• Step 1 [Classify]: Report classified as `'DELAYED'` via LCEL `classify_chain`.\n• Step 2 [Compensate]: `calculate_delay_compensation(50.0)` → 20% of $50.00 ($10.00) raised to `$15.00` minimum courtesy credit.\n• Step 3 [Escalation Check]: Auto-Resolved — `$15.00 <= $100.00` Standard tier auto-approval limit.\n• Step 4 [Draft]: `draft_email_chain` generated empathetic customer resolution email confirming `$15.00` credit within 2–3 business days.\n• Step 5 [Session]: Logged to daily triage ledger.",
                    steps: [
                        {
                            title: "Load Mild Delay Preset & Validate Intake Form",
                            layer: "Client UI & Gateway",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "value = $50.00 · tier = 'standard'",
                            narrative:
                                "User clicks the <strong>Mild Delay ($50)</strong> preset button. Submitting sends <code>POST /api/triage</code> where Flask validates non-empty text, non-negative float <code>shipment_value</code>, and <code>customer_tier in {'standard', 'premium'}</code>.",
                            payload: `POST /api/triage HTTP/1.1
{
  "report_text": "My shipment was scheduled for delivery yesterday afternoon. Tracking now indicates a weather delay...",
  "shipment_value": 50.0,
  "customer_tier": "standard"
}`,
                            desc: "Strict boundary checks in <code>app.py</code> reject negative values or unknown tiers with HTTP 400 before any LLM call.",
                        },
                        {
                            title: "Step 1: LCEL classify_chain Categorizes Report",
                            layer: "LCEL Classifier",
                            uiState: "submitting",
                            buttonText: "Step 1: LCEL classify_chain…",
                            statusText: "Running _classify_prompt | llm | StrOutputParser() | RunnableLambda(_clean_category)…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "chains.py · classify_chain.invoke() -> 'delayed'",
                            narrative:
                                "LangChain Expression Language pipes <code>_classify_prompt</code> through <code>ChatOpenAI(gpt-4o-mini, temperature=0.0)</code>, <code>StrOutputParser()</code>, and <code>RunnableLambda(_clean_category)</code>, normalizing output to <code>\"delayed\"</code>.",
                            payload: `classify_chain = _classify_prompt | llm | StrOutputParser() | RunnableLambda(_clean_category)
# Raw LLM output: "delayed" -> _clean_category() -> "delayed"`,
                            desc: "<code>RunnableLambda(_clean_category)</code> guarantees the downstream router only ever sees one of 4 canonical strings.",
                        },
                        {
                            title: "Step 2: Deterministic Python Delay Compensation",
                            layer: "Policy Calculator",
                            uiState: "processing",
                            statusText: "Computing 20% delay formula with $15.00 courtesy floor…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "tools.py · max(50.0 * 0.20, 15.0) = $15.00",
                            narrative:
                                "Pure Python executes <code>calculate_delay_compensation(50.0)</code>: <code>20%</code> of <code>$50.00</code> is <code>$10.00</code>, which is raised to the <code>$15.00</code> minimum courtesy credit (capped at shipment value).",
                            payload: `base_compensation = 50.0 * 0.20          # $10.00
compensation = min(max(10.0, 15.0), 50.0) # $15.00
# -> {"category": "delayed", "amount": 15.0, "currency": "USD", "reason": "Delay compensation: 20% of $50.00 (with $15.00 minimum credit...)"}`,
                            desc: "Financial policy formulas live in deterministic unit-tested Python functions, never inside LLM prompts.",
                        },
                        {
                            title: "Step 3: Evaluate Tier-Based Escalation Threshold",
                            layer: "Escalation Gate",
                            uiState: "processing",
                            statusText: "Checking $15.00 against Standard tier $100.00 threshold…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "pipeline.py · $15.00 <= $100.00 -> escalated = False",
                            narrative:
                                "<code>evaluate_escalation('delayed', 15.0, 'standard')</code> checks <code>ESCALATION_THRESHOLDS['standard'] ($100.00)</code>. Because <code>$15.00 &lt;= $100.00</code>, the claim is marked <strong>Auto-Resolved</strong>.",
                            payload: `ESCALATION_THRESHOLDS = {"standard": 100.0, "premium": 50.0}
# category != "unknown" and 15.0 <= 100.0 -> (False, "Compensation ($15.00) is within Standard tier auto-approval limit ($100.00).")`,
                            desc: "Low-dollar routine delays resolve without consuming operations manager bandwidth.",
                        },
                        {
                            title: "Steps 4 & 5: Draft Customer Email & Append to Session Ledger",
                            layer: "Branched Draft & Log",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "draft_email_chain + log_exception() -> HTTP 200",
                            narrative:
                                "Because <code>escalated == False</code>, the pipeline invokes <code>draft_email_chain</code> to write a warm customer resolution email citing <code>$15.00</code>, appends the record to <code>_SESSION_RECORDS</code>, and returns the 5-step audit trail.",
                            payload: `{
  "category": "delayed",
  "compensation_amount": 15.0,
  "escalated": false,
  "action_taken": "Auto-Resolved",
  "steps": ["Step 1 [Classify]...", "Step 2 [Compensate]...", "Step 3 [Escalation Check]...", "Step 4 [Draft]...", "Step 5 [Session]..."]
}`,
                            desc: "Frontend displays the green Auto-Resolved banner, 5-step audit trail, customer email draft, and updated ledger row.",
                        },
                    ],
                },
                {
                    label: "High Loss ($500 · Standard → Manager Escalated $500.00)",
                    chipLabel: "High Loss ($500 · Escalated)",
                    options: [
                        { label: "Shipment Value", value: "$500.00 USD" },
                        { label: "Customer Account Tier", value: "Standard ($100 Cap)" },
                    ],
                    fields: [
                        {
                            label: "Exception Report Text",
                            value: "Our pallet of high-end consumer electronics was marked delivered, but our warehouse never received it. The carrier has officially confirmed the cargo was lost in transit.",
                        },
                    ],
                    metrics: [
                        { k: "Classified As", v: "LOST" },
                        { k: "Calculated Payout", v: "$500.00 (100% Value)" },
                        { k: "Action Route", v: "🚨 Manager Queue" },
                        { k: "Draft Chain", v: "escalate_chain" },
                    ],
                    output:
                        "🚨 ESCALATED TO OPERATIONS MANAGER:\n\n• Step 1 [Classify]: Classified as `'LOST'`.\n• Step 2 [Compensate]: `calculate_lost_compensation(500.0)` → 100% full replacement value = `$500.00`.\n• Step 3 [Escalation Check]: Escalated to Manager — `$500.00` exceeds Standard tier threshold (`$100.00`).\n• Step 4 [Draft]: Routed to `escalate_chain` → `[ESCALATION REQUIRED] LOST — Standard Tier ($500.00 at risk)` internal briefing with carrier trace & Dock POD audit actions.\n• Step 5 [Session]: Logged to daily triage ledger.",
                    steps: [
                        {
                            title: "Submit High-Value Lost Cargo Report ($500)",
                            layer: "Client UI & Gateway",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "value = $500.00 · tier = 'standard'",
                            narrative: "User selects the <strong>High Loss ($500)</strong> preset reporting a lost electronics pallet.",
                            payload: `{ "shipment_value": 500.0, "customer_tier": "standard" }`,
                            desc: "High-value replacement claim enters <code>POST /api/triage</code>.",
                        },
                        {
                            title: "Step 1: LCEL classify_chain Emits 'lost'",
                            layer: "LCEL Classifier",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "category = 'lost'",
                            narrative: "<code>classify_chain</code> maps <em>'marked delivered, never received... confirmed lost in transit'</em> to <code>\"lost\"</code>.",
                            payload: `classify_chain.invoke({"report_text": "..."}) -> "lost"`,
                            desc: "Deterministic <code>temperature=0.0</code> classification.",
                        },
                        {
                            title: "Step 2: 100% Replacement Payout Calculation",
                            layer: "Policy Calculator",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "calculate_lost_compensation(500.0) -> $500.00",
                            narrative: "Lost cargo policy awards 100% full replacement value (<code>$500.00</code>).",
                            payload: `{"category": "lost", "amount": 500.0, "currency": "USD"}`,
                            desc: "Full replacement exposure computed.",
                        },
                        {
                            title: "Step 3: Threshold Breach Triggers Manager Escalation",
                            layer: "Escalation Gate",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "🚨 $500 > $100 Cap" },
                            meta: "$500.00 > $100.00 Standard limit -> escalated = True",
                            narrative: "Because <code>$500.00 &gt; $100.00</code>, <code>evaluate_escalation()</code> blocks auto-payout and routes the claim to an Operations Manager.",
                            payload: `escalated = True\nreason = "Compensation amount ($500.00) exceeds Standard tier threshold ($100.00)."`,
                            desc: "Prevents automated treasury leakage on major freight losses.",
                        },
                        {
                            title: "Steps 4 & 5: Draft Internal Manager Briefing & Log",
                            layer: "Branched Draft & Log",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "warn", "done"],
                            meta: "escalate_chain -> [ESCALATION REQUIRED]",
                            narrative: "Pipeline branches to <code>escalate_chain</code> (drafting an internal Ops Manager briefing instead of a customer promise email) and logs the escalated record.",
                            payload: `{ "category": "lost", "compensation_amount": 500.0, "escalated": true, "action_taken": "Escalated to Manager" }`,
                            desc: "Red escalation banner and internal manager memo rendered.",
                        },
                    ],
                },
                {
                    label: "Premium Damage ($120 · Premium → Tier-Escalated $60 > $50 Cap)",
                    chipLabel: "Premium Damage ($120 · $50 Cap)",
                    options: [
                        { label: "Shipment Value", value: "$120.00 USD" },
                        { label: "Customer Account Tier", value: "Premium ($50 White-Glove Cap)" },
                    ],
                    fields: [
                        {
                            label: "Exception Report Text",
                            value: "Package carton arrived torn and contents slightly scratched. We are a priority enterprise account.",
                        },
                    ],
                    metrics: [
                        { k: "Classified As", v: "DAMAGED" },
                        { k: "Calculated Payout", v: "$60.00 (50% Partial)" },
                        { k: "Tier Policy Nuance", v: "🚨 $60 > $50 Prem Cap" },
                        { k: "Standard Equivalent", v: "Would Auto-Pay <=$100" },
                    ],
                    output:
                        "🚨 WHITE-GLOVE TIER ESCALATION (Premium Account Policy):\n\n• Step 1 [Classify]: Classified as `'DAMAGED'`.\n• Step 2 [Compensate]: `calculate_damage_compensation(120.0)` → 50% partial damage = `$60.00`.\n• Step 3 [Escalation Check]: Escalated to Manager — `$60.00` exceeds **Premium** tier threshold (`$50.00`)! (Note: A Standard account at `$60.00` would auto-resolve under `$100.00`, but Premium accounts trigger early human white-glove outreach above `$50.00`.)\n• Step 4 [Draft]: `escalate_chain` generated `[ESCALATION REQUIRED] DAMAGED — Premium Tier` briefing.",
                    steps: [
                        {
                            title: "Select Premium Enterprise Damage Preset ($120)",
                            layer: "Client UI & Gateway",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "value = $120.00 · tier = 'premium'",
                            narrative: "User loads <strong>Premium Damage ($120)</strong>, toggling the account tier radio button to <code>Premium</code>.",
                            payload: `{ "shipment_value": 120.0, "customer_tier": "premium" }`,
                            desc: "Demonstrates how business metadata alters AI pipeline routing.",
                        },
                        {
                            title: "Step 1: Classify Torn Carton as 'damaged'",
                            layer: "LCEL Classifier",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "category = 'damaged'",
                            narrative: "<code>classify_chain</code> classifies <em>'carton arrived torn and contents slightly scratched'</em> as <code>\"damaged\"</code>.",
                            payload: `category = "damaged"`,
                            desc: "Clean single-word category output.",
                        },
                        {
                            title: "Step 2: Compute 50% Partial Damage Payout ($60.00)",
                            layer: "Policy Calculator",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "120.0 * 0.50 = $60.00",
                            narrative: "<code>calculate_damage_compensation(120.0)</code> calculates <code>$60.00</code> (50% partial damage policy).",
                            payload: `{"category": "damaged", "amount": 60.0, "currency": "USD"}`,
                            desc: "Identical math regardless of customer tier.",
                        },
                        {
                            title: "Step 3: Lower $50 Premium Threshold Triggers White-Glove Escalation",
                            layer: "Escalation Gate",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "🚨 $60 > $50 Prem Cap" },
                            meta: "Premium cap = $50.00 (vs Standard $100.00)",
                            narrative:
                                "Key domain insight: Premium accounts have a <em>lower</em> escalation threshold (<code>$50.00</code> vs <code>$100.00</code>) so enterprise clients receive dedicated manager attention earlier!",
                            payload: `threshold = ESCALATION_THRESHOLDS["premium"]  # 50.0\n60.0 > 50.0 -> escalated = True`,
                            desc: "Encodes nuanced SLA retention policy cleanly in 4 lines of Python.",
                        },
                        {
                            title: "Steps 4 & 5: Generate Enterprise Manager Briefing & Log",
                            layer: "Branched Draft & Log",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "warn", "done"],
                            meta: "Escalated + Logged to session",
                            narrative: "<code>escalate_chain</code> drafts an enterprise priority manager briefing and logs the <code>$60.00</code> damaged claim.",
                            payload: `{ "category": "damaged", "customer_tier": "premium", "compensation_amount": 60.0, "escalated": true }`,
                            desc: "Audit trail highlights the Premium threshold reason.",
                        },
                    ],
                },
                {
                    label: "Garbled Report ($10 · Standard → Unknown Auto-Escalated)",
                    chipLabel: "⚠️ Garbled ($10 · Unknown)",
                    options: [
                        { label: "Shipment Value", value: "$10.00 USD" },
                        { label: "Customer Account Tier", value: "Standard ($100 Cap)" },
                    ],
                    fields: [
                        {
                            label: "Corrupted / Garbled Exception Text",
                            value: "asdf1234 !!@@##$$ order ?? xx zz 998234 lkjasdf invalid token received",
                        },
                    ],
                    metrics: [
                        { k: "Classified As", v: "⚠️ UNKNOWN" },
                        { k: "Auto Payout", v: "$0.00 (Safety Hold)" },
                        { k: "Action Route", v: "🚨 Mandatory Review" },
                        { k: "Guardrail Rule", v: "unknown → Always Esc" },
                    ],
                    output:
                        "⚠️ UNCLASSIFIABLE REPORT — AUTO-ESCALATED FOR MANUAL REVIEW:\n\n• Step 1 [Classify]: Corrupted payload classified as `'UNKNOWN'` (`_clean_category` fallback guardrail).\n• Step 2 [Compensate]: `calculate_unknown_compensation(10.0)` → `$0.00` automatic payout.\n• Step 3 [Escalation Check]: Escalated to Manager — Even though `$0.00 <= $100.00` and shipment is only `$10.00`, `category == 'unknown'` escalates unconditionally so corrupted EDI/webhook payloads never fail silently!\n• Step 4 [Draft]: `escalate_chain` generated manual operations triage briefing.",
                    steps: [
                        {
                            title: "Ingest Corrupted / Gibberish Webhook Payload ($10)",
                            layer: "Client UI & Gateway",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "preset = 'unknown' · value = $10.00",
                            narrative: "User selects the <strong>Garbled ($10)</strong> preset simulating a corrupted carrier EDI message or gibberish form submission.",
                            payload: `{
  "report_text": "asdf1234 !!@@##$$ order ?? xx zz 998234 lkjasdf invalid token received",
  "shipment_value": 10.0,
  "customer_tier": "standard"
}`,
                            desc: "Production intake queues inevitably receive malformed text—pipelines must fail safe, never guess a payout.",
                        },
                        {
                            title: "Step 1: classify_chain + _clean_category() Emit 'unknown'",
                            layer: "LCEL Classifier",
                            uiState: "submitting",
                            buttonText: "Classifying noisy payload…",
                            statusText: "Classifier + _clean_category() guardrail evaluating gibberish…",
                            nodeStates: ["done", "warn", "idle", "idle", "idle"],
                            nodeSubs: { 1: "⚠️ 'unknown' fallback" },
                            meta: "chains.py · _clean_category() -> 'unknown'",
                            narrative:
                                "Both the classifier system prompt and <code>_clean_category()</code> enforce a closed 4-label set: when input is unreadable gibberish (or if an LLM output is malformed), it safely resolves to <code>\"unknown\"</code>.",
                            payload: `def _clean_category(raw_output: str) -> str:
    cleaned = raw_output.strip().lower().replace('"', "").replace("'", "")
    for cat in ["delayed", "damaged", "lost", "unknown"]:
        if cat in cleaned:
            return cat
    return "unknown"  # <-- fail-safe fallback`,
                            desc: "Dual-layer defense (prompt instruction + deterministic Python post-filter) prevents invalid categories.",
                        },
                        {
                            title: "Step 2: Zero Automatic Compensation on Unknown Category",
                            layer: "Policy Calculator",
                            uiState: "processing",
                            statusText: "Issuing $0.00 automatic payout for unclassified report…",
                            nodeStates: ["done", "warn", "warn", "idle", "idle"],
                            nodeSubs: { 2: "⚠️ $0.00 Hold" },
                            meta: "calculate_unknown_compensation(10.0) -> $0.00",
                            narrative:
                                "<code>calculate_unknown_compensation()</code> locks automatic disbursement to <code>$0.00</code> so ambiguous inputs never trigger unauthorized credits.",
                            payload: `{
  "category": "unknown",
  "amount": 0.0,
  "currency": "USD",
  "reason": "Unclassified exception: no automatic compensation calculated; routed for manual review"
}`,
                            desc: "Zero-dollar hold protects against adversarial prompt noise.",
                        },
                        {
                            title: "Step 3: Unconditional 'unknown' Escalation Override",
                            layer: "Escalation Gate",
                            uiState: "processing",
                            statusText: "⚠️ category == 'unknown' overrides $100 threshold -> Escalating!",
                            nodeStates: ["done", "warn", "warn", "warn", "idle"],
                            nodeSubs: { 3: "🚨 Unknown Override!" },
                            meta: "if category == 'unknown': return True (regardless of $0 <= $100)",
                            narrative:
                                "Even though <code>$0.00</code> is well below the <code>$100.00</code> Standard threshold, <code>evaluate_escalation()</code> checks <code>if category == \"unknown\"</code> <em>first</em>—forcing manual human review!",
                            payload: `if category == "unknown":
    return True, "Unclassifiable or garbled report requires manual operations review."`,
                            desc: "Without this explicit check, a `$0.00` payout would have been falsely marked Auto-Resolved and closed!",
                        },
                        {
                            title: "Steps 4 & 5: Route to Manual Ops Queue & Record in Ledger",
                            layer: "Branched Draft & Log",
                            uiState: "complete",
                            nodeStates: ["done", "warn", "warn", "warn", "done"],
                            meta: "Escalated to Manager · $0.00 auto-paid",
                            narrative:
                                "<code>escalate_chain</code> drafts an operational investigation memo requesting carrier clarification, and <code>log_exception()</code> records the incident for daily escalation-rate tracking.",
                            payload: `{
  "category": "unknown",
  "compensation_amount": 0.0,
  "escalated": true,
  "escalation_reason": "Unclassifiable or garbled report requires manual operations review."
}`,
                            desc: "Complete fail-safe audit trail displayed in the dashboard.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/pipeline.py",
            code: `ESCALATION_THRESHOLDS = {"standard": 100.0, "premium": 50.0}

def evaluate_escalation(category: str, compensation_amount: float, customer_tier: str) -> tuple[bool, str]:
    tier = customer_tier.strip().lower()
    threshold = ESCALATION_THRESHOLDS.get(tier, 100.0)
    if category == "unknown":
        return True, "Unclassifiable or garbled report requires manual operations review."
    if compensation_amount > threshold:
        return True, f"Compensation (\${compensation_amount:.2f}) exceeds {tier.capitalize()} tier threshold (\${threshold:.2f})."
    return False, f"Compensation (\${compensation_amount:.2f}) is within {tier.capitalize()} tier auto-approval limit (\${threshold:.2f})."

def process_exception(report_text: str, shipment_value: float, customer_tier: str = "standard") -> dict:
    category = classify_chain.invoke({"report_text": report_text})
    comp_result = ROUTER[category](shipment_value)
    escalated, reason = evaluate_escalation(category, comp_result["amount"], customer_tier)
    draft = (escalate_chain if escalated else draft_email_chain).invoke({...})
    return log_exception({"category": category, "compensation_amount": comp_result["amount"], "escalated": escalated, "draft": draft})`,
            takeaways: [
                "<strong>Hybrid AI + Rules Architecture:</strong> Use LCEL chains for unstructured text understanding and drafting, but keep payout percentages and SLA thresholds in pure Python.",
                "<strong>Post-Filter LLM Classifications:</strong> Wrapping <code>classify_chain</code> with <code>RunnableLambda(_clean_category)</code> guarantees closed-set routing safety.",
                "<strong>Fail-Safe Unknown Override:</strong> Always check <code>category == 'unknown'</code> <em>before</em> numeric threshold checks so `$0.00` unclassifiable claims never auto-close.",
            ],
        },
        {
            id: "daily-ledger-aggregation",
            number: "02",
            title: "📊 Daily Triage Ledger & Category Payout Aggregation",
            concept:
                "Real-time operational analytics over in-memory session records: rolls up individual triage events into Total Exceptions, Total Compensation Paid, Escalation Rate, Costliest Category by cumulative dollars, and per-category payout shares.",
            endpoint: "GET /api/log · GET /api/summary",
            explainerHref: "explanation/shipment-exception-desk.html",
            actionLabel: "🔄 Refresh Daily Rollup",
            busyLabel: "Aggregating session ledger & category KPIs…",
            nodes: [
                { kind: "1. Trigger", name: "Post-Triage / Tab", sub: "Promise.all refresh" },
                { kind: "2. Ledger", name: "GET /api/log", sub: "_SESSION_RECORDS[]" },
                { kind: "3. Rollup", name: "GET /api/summary", sub: "Totals + Esc Rate %" },
                { kind: "4. Ranking", name: "Category Grouping", sub: "Cumulative $ Share" },
                { kind: "5. Dashboard", name: "4 KPI Cards + Table", sub: "Costliest Category" },
            ],
            scenarios: [
                {
                    label: "4-Preset Shift Rollup ($575.00 Paid · 75% Escalation · LOST Costliest)",
                    chipLabel: "4-Preset Shift ($575 · LOST)",
                    options: [
                        { label: "Session Records", value: "4 Processed Claims (Delay, Loss, Prem Damage, Unknown)" },
                        { label: "Fetch Pattern", value: "Parallel GET /api/log + GET /api/summary" },
                    ],
                    fields: [
                        {
                            label: "Logged Session Claims in _SESSION_RECORDS",
                            value: "1) Delayed $50 Std → $15.00 (Resolved) · 2) Lost $500 Std → $500.00 (Escalated) · 3) Damaged $120 Prem → $60.00 (Escalated) · 4) Unknown $10 Std → $0.00 (Escalated)",
                        },
                    ],
                    metrics: [
                        { k: "Total Exceptions", v: "4 Claims" },
                        { k: "Total Compensation", v: "$575.00" },
                        { k: "Escalation Rate", v: "75.0% (3 esc / 1 res)" },
                        { k: "Costliest Category", v: "LOST ($500 · 87.0%)" },
                    ],
                    output:
                        "📊 Northwind Logistics — Daily Aggregation Summary (4 Claims):\n\n• Total Exceptions Processed: `4`\n• Total Compensation Paid: `$575.00` (`$15.00 + $500.00 + $60.00 + $0.00`)\n• Escalation Rate: `75.0%` (`3` escalated / `1` auto-resolved)\n• Costliest Category: **LOST** (`$500.00` cumulative payout — `87.0%` share)\n\nCategory Payout Breakdown:\n1. LOST — 1 claim | `$500.00` | 1 escalated | `87.0%` share\n2. DAMAGED — 1 claim | `$60.00` | 1 escalated | `10.4%` share\n3. DELAYED — 1 claim | `$15.00` | 0 escalated | `2.6%` share\n4. UNKNOWN — 1 claim | `$0.00` | 1 escalated | `0.0%` share",
                    steps: [
                        {
                            title: "Trigger Concurrent Dashboard Refresh",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "main.js · Promise.all([fetch('/api/log'), fetch('/api/summary')])",
                            narrative:
                                "After each triage submission (or clicking <strong>🔄 Refresh</strong>), <code>refreshData()</code> fires parallel <code>GET /api/log</code> and <code>GET /api/summary</code> requests—exempt from the 30 POST/hr rate limiter.",
                            payload: `const [logRes, summaryRes] = await Promise.all([
  fetch(\`\${API}/api/log\`),
  fetch(\`\${API}/api/summary\`)
]);`,
                            desc: "Parallel GET fetches update both the chronological audit table and KPI summary tab in one round-trip.",
                        },
                        {
                            title: "Fetch Chronological Audit Ledger (/api/log)",
                            layer: "Session Store",
                            uiState: "submitting",
                            buttonText: "GET /api/log & /api/summary…",
                            statusText: "Reading timestamped records from _SESSION_RECORDS…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "session.py · get_triage_log() -> 4 entries",
                            narrative:
                                "<code>get_triage_log()</code> returns defensive copies of all 4 timestamped triage dicts stored in <code>_SESSION_RECORDS</code>, which the UI reverses so newest incidents appear at the top.",
                            payload: `[
  { "timestamp": "2026-10-19 09:14:02", "category": "delayed", "shipment_value": 50.0,  "compensation_amount": 15.0,  "customer_tier": "standard", "escalated": false },
  { "timestamp": "2026-10-19 09:14:18", "category": "lost",    "shipment_value": 500.0, "compensation_amount": 500.0, "customer_tier": "standard", "escalated": true },
  { "timestamp": "2026-10-19 09:14:35", "category": "damaged", "shipment_value": 120.0, "compensation_amount": 60.0,  "customer_tier": "premium",  "escalated": true },
  { "timestamp": "2026-10-19 09:14:51", "category": "unknown", "shipment_value": 10.0,  "compensation_amount": 0.0,   "customer_tier": "standard", "escalated": true }
]`,
                            desc: "Every row preserves category, declared value, calculated payout, tier, status badge, and decision reason.",
                        },
                        {
                            title: "Compute Top-Line Compensation & Escalation KPIs",
                            layer: "KPI Aggregator",
                            uiState: "processing",
                            statusText: "Summing payouts ($575.00) and computing escalation rate (3/4 = 75.0%)…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "session.py · generate_daily_summary()",
                            narrative:
                                "<code>generate_daily_summary()</code> sums <code>compensation_amount</code> (<code>$575.00</code>), counts <code>escalated == True</code> (<code>3</code> vs <code>1</code> resolved), and calculates <code>escalation_rate = 75.0%</code>.",
                            payload: `total_exceptions   = 4
total_compensation = 15.0 + 500.0 + 60.0 + 0.0  # $575.00
escalated_count    = 3
resolved_count     = 1
escalation_rate    = (3 / 4) * 100.0            # 75.0%`,
                            desc: "Deterministic Python rollups avoid asking an LLM to add ledger columns (where arithmetic drift is common).",
                        },
                        {
                            title: "Group By Category & Rank Cumulative Dollar Exposure",
                            layer: "Category Rollup",
                            uiState: "processing",
                            statusText: "Computing per-category claim counts, payouts, and % share…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "max(payout_per_category) -> 'lost' ($500.00)",
                            narrative:
                                "The aggregator groups records across <code>['delayed', 'damaged', 'lost', 'unknown']</code>, ranks them by cumulative dollars paid, identifies <code>LOST ($500.00)</code> as Costliest Category, and computes each category's percentage share of total payouts.",
                            payload: `category_breakdown = {
  "lost":    { "count": 1, "total_compensation": 500.0, "escalated": 1 }, // 87.0%
  "damaged": { "count": 1, "total_compensation": 60.0,  "escalated": 1 }, // 10.4%
  "delayed": { "count": 1, "total_compensation": 15.0,  "escalated": 0 }, //  2.6%
  "unknown": { "count": 1, "total_compensation": 0.0,   "escalated": 1 }  //  0.0%
}`,
                            desc: "Sorting by cumulative payout exposes where financial exposure concentrates across the shift.",
                        },
                        {
                            title: "Render KPI Cards & Sorted Category Breakdown Table",
                            layer: "Dashboard Render",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Rendered in #summary-tab",
                            narrative:
                                "<code>renderSummary()</code> updates the 4 KPI cards and populates <code>#breakdown-table-body</code> sorted from highest dollar share to lowest.",
                            payload: `{
  "total_exceptions": 4,
  "total_compensation": 575.0,
  "escalation_rate": 75.0,
  "costliest_category": "lost",
  "costliest_category_amount": 500.0
}`,
                            desc: "Operations leads get an instant real-time financial pulse of the exception desk.",
                        },
                    ],
                },
                {
                    label: "High-Frequency Small Claims Flip Costliest Category (DAMAGED > LOST)",
                    chipLabel: "Cumulative Flip (DAMAGED $540 > LOST $500)",
                    options: [
                        { label: "Session Records", value: "8 Claims (6× Auto-Resolved $90 Damage + 1× $500 Loss + 1× $15 Delay)" },
                        { label: "Aggregation Insight", value: "Cumulative volume beats single outlier!" },
                    ],
                    fields: [
                        {
                            label: "High-Volume Packaging Shift Ledger",
                            value: "6× Standard Damaged parcels ($180 value → $90.00 auto-resolved each = $540.00 total) + 1× Lost pallet ($500.00 escalated) + 1× Mild Delay ($15.00 auto-resolved)",
                        },
                    ],
                    metrics: [
                        { k: "Total Exceptions", v: "8 Claims" },
                        { k: "Total Compensation", v: "$1,055.00" },
                        { k: "Escalation Rate", v: "12.5% (1 esc / 7 res)" },
                        { k: "Costliest Category", v: "DAMAGED ($540 · 51.2%)" },
                    ],
                    output:
                        "📊 Cumulative Volume Insight — Costliest Category Flips to **DAMAGED**:\n\n• Even though every single DAMAGED claim ($90.00) stayed *under* the $100 Standard threshold and auto-resolved without alerting a manager, 6 damaged claims accumulated `$540.00` (51.2% of total spend) — overtaking the single `$500.00` LOST escalation (47.4%)!\n• Escalation Rate: Only `12.5%` (1/8 escalated), proving why operations teams need cumulative category payout aggregation alongside per-ticket escalation alerts.",
                    steps: [
                        {
                            title: "Process Shift With Repeated Mid-Sized Damage Claims",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "6× $90 auto-resolved damages + 1× $500 loss + 1× $15 delay",
                            narrative: "During a shift with rough hub handling, six `$180` Standard parcels suffer partial damage (`$90.00` payout each — all auto-approved under `$100`!).",
                            payload: `6 * $90.00 (Auto-Resolved) = $540.00 cumulative DAMAGED spend`,
                            desc: "Individual ticket escalation alerts never fire on `$90` Standard claims—only shift aggregation catches systemic packaging bleed.",
                        },
                        {
                            title: "Fetch All 8 Session Records via GET /api/log",
                            layer: "Session Store",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "len(_SESSION_RECORDS) == 8",
                            narrative: "Ledger holds 7 Auto-Resolved rows and 1 Escalated row.",
                            payload: `resolved_count = 7, escalated_count = 1`,
                            desc: "87.5% straight-through automated resolution.",
                        },
                        {
                            title: "Compute Shift Totals ($1,055.00 & 12.5% Escalation Rate)",
                            layer: "KPI Aggregator",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "$540 + $500 + $15 = $1,055.00",
                            narrative: "<code>generate_daily_summary()</code> totals <code>$1,055.00</code> paid across 8 claims with a <code>12.5%</code> escalation rate.",
                            payload: `total_compensation = 1055.0, escalation_rate = 12.5`,
                            desc: "Exact float summation in Python.",
                        },
                        {
                            title: "Cumulative Grouping Flips Costliest Category to DAMAGED",
                            layer: "Category Rollup",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "damaged ($540.00) > lost ($500.00)!",
                            narrative: "As noted in <code>session.py</code>, ranking by cumulative category dollars reveals that 6 small <code>DAMAGED</code> payouts (<code>$540.00</code>) cost more than the single large <code>LOST</code> freight claim (<code>$500.00</code>)!",
                            payload: `payout_per_category = {"damaged": 540.0, "lost": 500.0, "delayed": 15.0, "unknown": 0.0}\ncostliest_category = "damaged"  # 51.2% share`,
                            desc: "Surfaces hidden systemic cost drivers that per-ticket thresholds miss.",
                        },
                        {
                            title: "Highlight DAMAGED in Costliest Category KPI Card",
                            layer: "Dashboard Render",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "KPI Highlight: DAMAGED ($540.00 total payout)",
                            narrative: "Dashboard highlights <strong>DAMAGED ($540.00)</strong> at the top of the breakdown table so warehouse ops can investigate packaging quality.",
                            payload: `{ "costliest_category": "damaged", "costliest_category_amount": 540.0, "escalation_rate": 12.5 }`,
                            desc: "Completes the closed-loop operational feedback cycle.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/session.py",
            code: `def generate_daily_summary() -> Dict[str, Any]:
    total_exceptions = len(_SESSION_RECORDS)
    total_compensation = sum(float(r.get("compensation_amount", 0.0)) for r in _SESSION_RECORDS)
    escalated_count = sum(1 for r in _SESSION_RECORDS if r.get("escalated"))
    escalation_rate = (escalated_count / total_exceptions) * 100.0

    categories = ["delayed", "damaged", "lost", "unknown"]
    category_breakdown = {
        cat: {
            "count": sum(1 for r in _SESSION_RECORDS if r.get("category") == cat),
            "total_compensation": round(sum(float(r.get("compensation_amount", 0.0)) for r in _SESSION_RECORDS if r.get("category") == cat), 2),
            "escalated": sum(1 for r in _SESSION_RECORDS if r.get("category") == cat and r.get("escalated")),
        }
        for cat in categories
    }
    costliest_category = max(categories, key=lambda k: category_breakdown[k]["total_compensation"])
    return {"total_exceptions": total_exceptions, "total_compensation": round(total_compensation, 2), "escalation_rate": round(escalation_rate, 2), "costliest_category": costliest_category, "category_breakdown": category_breakdown}`,
            takeaways: [
                "<strong>Cumulative Rollups Catch Hidden Bleed:</strong> Many small auto-approved claims can quietly outspend one large escalated incident—always pair per-ticket thresholds with shift-level category aggregation.",
                "<strong>Separate Read Analytics from Mutating POST Quotas:</strong> Exposing <code>/api/log</code> and <code>/api/summary</code> as lightweight <code>GET</code> routes keeps dashboard refreshes fast and rate-limit-free.",
                "<strong>Zero-LLM Analytics Layer:</strong> Once an LLM classifies unstructured intake into typed ledger rows, downstream KPIs belong in deterministic Python/SQL.",
            ],
        },
    ],
};
