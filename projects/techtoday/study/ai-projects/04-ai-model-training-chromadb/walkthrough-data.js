/* ==========================================================================
   04-ai-model-training-chromadb — Interactive Animated Demo Walkthrough Data
   Covers: 1) QuickBite Delivery ETA (scikit-learn RandomForestRegressor)
           2) ScalerGPT ChromaDB Notes (Persistent/Ephemeral Chroma RAG)
           3) DeskBuddy Redis Agent (Stateful Tool Agent + Redis Memory)
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "04-ai-model-training-chromadb",
    icon: "🏋️",
    title: "AI Model Training & ChromaDB",
    tagline: "Supervised RandomForestRegressor training & serving, ChromaDB curriculum notes RAG, and Redis-backed stateful agent memory",
    docLink: {
        href: "theory/docker.html",
        label: "📖 Theory Guide: Docker, ChromaDB & Redis",
    },
    demos: [
        {
            id: "model-training",
            number: "01",
            title: "🍔 QuickBite Delivery ETA",
            concept:
                "Supervised scikit-learn RandomForestRegressor (60 trees) trained on 5,000 synthetic delivery records, persisted via joblib (eta_model.pkl), and served in sub-5ms.",
            endpoint: "POST /api/model-training",
            explainerHref: "explanation/model-training.html",
            actionLabel: "Predict Delivery ETA",
            busyLabel: "Loading eta_model.pkl & running RandomForest…",
            nodes: [
                { kind: "1. Client", name: "4 Order Features", sub: "dist, prep, rider, rain" },
                { kind: "2. Gateway", name: "Flask /api/model-training", sub: "Float/int validation" },
                { kind: "3. Artifact", name: "get_or_train_model()", sub: "5k rows -> eta_model.pkl" },
                { kind: "4. Inference", name: "RandomForest (60)", sub: "model.predict(DataFrame)" },
                { kind: "5. Output", name: "ETA Response", sub: "eta_minutes + message" },
            ],
            scenarios: [
                {
                    label: "Mid-City Rainy Order (Default)",
                    chipLabel: "4.5km · Rain",
                    options: [
                        { label: "Distance", value: "4.5 km (Mid-city)" },
                        { label: "Kitchen Prep", value: "15 min (Standard)" },
                        { label: "Rider", value: "Rider Available (1)" },
                        { label: "Weather", value: "Rain / Storm (1)" },
                    ],
                    fields: [],
                    metrics: [
                        { k: "Predicted ETA", v: "41.1 min 🍔" },
                        { k: "Ensemble", v: "60 Decision Trees" },
                        { k: "Training Set", v: "5,000 synthetic orders" },
                        { k: "Inference Time", v: "2.4 ms (In-Memory)" },
                    ],
                    output:
                        "🍔 Predicted Arrival: 41.1 min\n\n📊 Feature Contribution Breakdown (Learned by RandomForest):\n• Base dispatch overhead: ~8.0 min\n• Trip distance (4.5 km × ~3.0 min/km): +13.5 min\n• Kitchen prep (15 min × ~0.7): +10.5 min\n• Rain / storm penalty (is_raining=1): +9.0 min\n• Rider available (rider_available=1): +0.0 min wait",
                    steps: [
                        {
                            title: "Select 4 Tabular Order Features in UI",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "distance=4.5, prep=15, rider=1, rain=1",
                            narrative:
                                "User configures a mid-city rainy evening order: <code>4.5 km</code>, <code>15 min</code> kitchen prep, <code>Rider Available</code>, and <code>Rain / Storm</code>.",
                            payload: `{
  "distance_km": 4.5,
  "prep_time_min": 15,
  "rider_available": 1,
  "is_raining": 1
}`,
                            desc: "Tabular numerical prediction (ETA, pricing, fraud scoring) belongs to supervised ML models—not LLMs!",
                        },
                        {
                            title: "POST /api/model-training & Positive Input Guard",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/model-training…",
                            statusText: "Validating positive distance & prep_time floats…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py:model_training_service()",
                            narrative:
                                "Flask casts the four JSON fields to <code>float</code> and <code>int</code>, rejects non-positive distances or prep times with HTTP 400, and calls <code>predict_delivery_eta()</code>.",
                            payload: `POST /api/model-training HTTP/1.1
{ "distance_km": 4.5, "prep_time_min": 15.0, "rider_available": 1, "is_raining": 1 }`,
                            desc: "Type normalization ensures binary indicators (<code>0</code> or <code>1</code>) match the exact column schema used during training.",
                        },
                        {
                            title: "Train Once (5,000 Rows) or Load Cached eta_model.pkl",
                            layer: "Model Artifact",
                            uiState: "processing",
                            statusText: "Checking _cached_model and /tmp/eta_model.pkl…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "joblib.dump / joblib.load (/tmp/eta_model.pkl)",
                            narrative:
                                "On cold start, <code>get_or_train_model()</code> synthesizes 5,000 historical orders (<code>seed=42</code>), fits <code>RandomForestRegressor(n_estimators=60)</code>, saves <code>/tmp/eta_model.pkl</code> via <code>joblib</code>, and caches it in <code>_cached_model</code>.",
                            payload: `# Trained once if MODEL_PATH (/tmp/eta_model.pkl) is absent:
# eta_min = 8 + dist*3 + prep*0.7 + rain*9 + (1 - rider)*6 + Normal(0, 2)
model = RandomForestRegressor(n_estimators=60, random_state=42).fit(X, y)
joblib.dump(model, MODEL_PATH)`,
                            desc: "Separating training/serialization from per-request inference turns a ~250 ms fit step into a ~2 ms memory lookup.",
                        },
                        {
                            title: "Run 60-Tree Ensemble Inference on Single-Row DataFrame",
                            layer: "Scikit-Learn",
                            uiState: "processing",
                            statusText: "Averaging leaf predictions across 60 decision trees…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "X.shape == (1, 4) -> eta = 41.1",
                            narrative:
                                "Python wraps the 4 features in a 1-row <code>pd.DataFrame</code> so column names align with training features, and averages all 60 regression trees to predict <strong>41.1 minutes</strong>.",
                            payload: `X = pd.DataFrame([{
  "distance_km": 4.5, "prep_time_min": 15.0,
  "rider_available": 1, "is_raining": 1
}])
eta = round(float(model.predict(X)[0]), 1)  # -> 41.1`,
                            desc: "Averaging 60 bootstrapped trees smooths out the <code>Normal(0, 2)</code> random noise present in individual deliveries.",
                        },
                        {
                            title: "Return Predicted Arrival JSON",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 41.1 min",
                            narrative:
                                "Flask returns the structured prediction payload and renders <code>Predicted Arrival: 41.1 min 🍔</code>.",
                            payload: `{
  "distance_km": 4.5,
  "prep_time_min": 15.0,
  "rider_available": 1,
  "is_raining": 1,
  "eta_minutes": 41.1,
  "message": "Your food arrives in 41.1 min 🍔"
}`,
                            desc: "Zero external API cost, deterministic sub-5ms latency, and full offline reliability.",
                        },
                    ],
                },
                {
                    label: "Nearby Fast Food · Clear Sky",
                    chipLabel: "1.5km · Fast",
                    options: [
                        { label: "Distance", value: "1.5 km (Nearby)" },
                        { label: "Kitchen Prep", value: "10 min (Fast food)" },
                        { label: "Rider", value: "Rider Available (1)" },
                        { label: "Weather", value: "Clear Sky (0)" },
                    ],
                    fields: [],
                    metrics: [
                        { k: "Predicted ETA", v: "19.6 min 🍔" },
                        { k: "Artifact Hit", v: "_cached_model (RAM)" },
                        { k: "Weather Penalty", v: "+0 min (Clear)" },
                        { k: "Inference Time", v: "1.8 ms" },
                    ],
                    output:
                        "🍔 Predicted Arrival: 19.6 min\n\n📊 Feature Contribution Breakdown:\n• Base dispatch overhead: ~8.0 min\n• Short distance (1.5 km × ~3.0): +4.5 min\n• Fast-food prep (10 min × ~0.7): +7.0 min\n• Clear sky & rider ready: +0.0 min penalties",
                    steps: [
                        {
                            title: "Switch Dropdowns to Nearby Clear-Sky Fast Food",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "distance=1.5, prep=10, rider=1, rain=0",
                            narrative:
                                "User picks <code>1.5 km</code>, <code>10 min</code> fast-food prep, <code>Rider Available</code>, and <code>Clear Sky</code>.",
                            payload: `{ "distance_km": 1.5, "prep_time_min": 10, "rider_available": 1, "is_raining": 0 }`,
                            desc: "Ideal conditions test the lower-bound ETA region of the regression forest.",
                        },
                        {
                            title: "Submit Order Vector to Flask",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/model-training…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Validated positive floats",
                            narrative: "Flask validates inputs and calls <code>predict_delivery_eta(1.5, 10.0, 1, 0)</code>.",
                            payload: `predict_delivery_eta(1.5, 10.0, 1, 0)`,
                            desc: "Input schema verified.",
                        },
                        {
                            title: "Instant In-Memory _cached_model Hit",
                            layer: "Model Artifact",
                            uiState: "processing",
                            statusText: "Returning warm _cached_model singleton (0 disk I/O)…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "if _cached_model is not None: return _cached_model",
                            narrative:
                                "Because the model is already cached in worker RAM, Python skips both training and <code>joblib.load()</code> disk reads!",
                            payload: `if _cached_model is not None:
    return _cached_model  # -> RandomForestRegressor(n_estimators=60)`,
                            desc: "Two-tier caching (RAM singleton + disk <code>.pkl</code>) ensures worker restarts and hot requests are both fast.",
                        },
                        {
                            title: "Predict 19.6-Minute Fast Arrival",
                            layer: "Scikit-Learn",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "model.predict(X)[0] -> 19.6",
                            narrative:
                                "Dropping distance by 3 km, prep by 5 min, and removing rain cuts predicted delivery time by more than half—from 41.1 down to <strong>19.6 min</strong>.",
                            payload: `round(float(model.predict(X)[0]), 1)  # -> 19.6`,
                            desc: "Tree splits accurately capture non-noisy feature effects learned from the 5,000 training rows.",
                        },
                        {
                            title: "Display 19.6-Minute ETA",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 19.6 min",
                            narrative: "UI renders the 19.6-minute prediction.",
                            payload: `{ "eta_minutes": 19.6, "message": "Your food arrives in 19.6 min 🍔" }`,
                            desc: "Fast-delivery scenario complete.",
                        },
                    ],
                },
                {
                    label: "Suburbs Fine Dining · Storm & No Rider",
                    chipLabel: "9km · Storm · No Rider",
                    options: [
                        { label: "Distance", value: "9.0 km (Suburbs)" },
                        { label: "Kitchen Prep", value: "30 min (Fine dining)" },
                        { label: "Rider", value: "Waiting for Rider (0)" },
                        { label: "Weather", value: "Rain / Storm (1)" },
                    ],
                    fields: [],
                    metrics: [
                        { k: "Predicted ETA", v: "70.8 min 🍔" },
                        { k: "Rain Penalty", v: "+9.0 min" },
                        { k: "No-Rider Penalty", v: "+6.0 min" },
                        { k: "Inference Time", v: "1.9 ms" },
                    ],
                    output:
                        "🍔 Predicted Arrival: 70.8 min (High-Delay Conditions)\n\n📊 Feature Contribution Breakdown:\n• Base dispatch: ~8.0 min\n• Suburban trip (9.0 km × ~3.0): +27.0 min\n• Fine-dining kitchen prep (30 min × ~0.7): +21.0 min\n• Rain / storm penalty (is_raining=1): +9.0 min\n• Waiting for available rider (rider_available=0): +6.0 min",
                    steps: [
                        {
                            title: "Configure Worst-Case Peak-Hour Storm Order",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "distance=9.0, prep=30, rider=0, rain=1",
                            narrative:
                                "User tests peak-hour stress conditions: <code>9.0 km</code> suburbs, <code>30 min</code> fine dining, <code>Waiting for Rider</code>, and <code>Rain / Storm</code>.",
                            payload: `{ "distance_km": 9.0, "prep_time_min": 30, "rider_available": 0, "is_raining": 1 }`,
                            desc: "Combines both binary delay penalties simultaneously.",
                        },
                        {
                            title: "POST /api/model-training",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "rider_available=0, is_raining=1",
                            narrative: "Flask validates and forwards all four features.",
                            payload: `predict_delivery_eta(9.0, 30.0, 0, 1)`,
                            desc: "Zero-valued binary flags pass validation cleanly.",
                        },
                        {
                            title: "Reuse Warm RandomForest Artifact",
                            layer: "Model Artifact",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "_cached_model hit",
                            narrative: "Warm model retrieved from worker memory.",
                            payload: `_cached_model -> RandomForestRegressor(n_estimators=60)`,
                            desc: "Zero cold-start overhead.",
                        },
                        {
                            title: "Ensemble Captures Stacked Rain + Rider Penalties",
                            layer: "Scikit-Learn",
                            uiState: "processing",
                            statusText: "Evaluating upper-tail leaf nodes (~70.8 min)…",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "Peak delay: 70.8 min" },
                            meta: "+15 min combined weather/rider delay",
                            narrative:
                                "The forest routes down the <code>is_raining == 1</code> and <code>rider_available == 0</code> branches, predicting <strong>70.8 minutes</strong>.",
                            payload: `eta = round(float(model.predict(X)[0]), 1)  # -> 70.8`,
                            desc: "Tree ensembles naturally model discrete step penalties alongside continuous linear trends.",
                        },
                        {
                            title: "Return 70.8-Minute High-Delay ETA",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 70.8 min",
                            narrative: "UI renders the 70.8-minute estimate.",
                            payload: `{ "eta_minutes": 70.8, "message": "Your food arrives in 70.8 min 🍔" }`,
                            desc: "Accurate peak-load ETA prevents customer surprise.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/01_model_training.py",
            code: `def get_or_train_model() -> RandomForestRegressor:
    global _cached_model
    if _cached_model is not None:
        return _cached_model

    if not MODEL_PATH.exists():
        np.random.seed(42)
        df = pd.DataFrame({
            "distance_km": np.random.uniform(0.5, 12, 5000),
            "prep_time_min": np.random.uniform(5, 30, 5000),
            "rider_available": np.random.randint(0, 2, 5000),
            "is_raining": np.random.randint(0, 2, 5000),
        })
        df["eta_min"] = (
            8 + df.distance_km * 3 + df.prep_time_min * 0.7
            + df.is_raining * 9 + (1 - df.rider_available) * 6 + np.random.normal(0, 2, 5000)
        )
        X, y = df.drop(columns=["eta_min"]), df["eta_min"]
        joblib.dump(RandomForestRegressor(n_estimators=60, random_state=42).fit(X, y), MODEL_PATH)

    _cached_model = joblib.load(MODEL_PATH)
    return _cached_model`,
            takeaways: [
                "<strong>Right Model for the Job:</strong> Structured numerical regression (ETA, churn, pricing) is 100x faster, cheaper, and more accurate with scikit-learn trees than with generative LLMs.",
                "<strong>Two-Tier Artifact Caching:</strong> Persisting <code>eta_model.pkl</code> with <code>joblib</code> avoids retraining across restarts, while <code>_cached_model</code> avoids disk I/O across requests.",
                "<strong>Named DataFrame Inference:</strong> Passing a named <code>pd.DataFrame([order_row])</code> guarantees exact feature-column ordering during <code>model.predict()</code>.",
            ],
        },
        {
            id: "chromadb",
            number: "02",
            title: "📚 ScalerGPT ChromaDB Notes",
            concept:
                "ChromaDB collection ('notes') auto-ingesting curriculum markdown files from docs/ with OpenAI text-embedding-3-small, source metadata tags, and grounded GPT-4o-mini synthesis.",
            endpoint: "POST /api/chromadb",
            explainerHref: "explanation/chromadb.html",
            actionLabel: "Query Notes",
            busyLabel: "Searching ChromaDB 'notes' collection…",
            nodes: [
                { kind: "1. Client", name: "Student Query", sub: "Curriculum question" },
                { kind: "2. Chroma Client", name: "Http / Ephemeral", sub: "CHROMA_HOST or RAM" },
                { kind: "3. Ingest & Embed", name: "docs/*.md Upsert", sub: "text-embedding-3-small" },
                { kind: "4. Retrieve", name: "collection.query", sub: "n_results=3 + metadata" },
                { kind: "5. Generate", name: "ScalerGPT Prompt", sub: "Answer + cited files" },
            ],
            scenarios: [
                {
                    label: "Docker Cache Layers (requirements.txt)",
                    chipLabel: "Docker Cache Layers",
                    fields: [
                        {
                            label: "Curriculum Question",
                            value: "Why should I copy requirements.txt before the rest of my code?",
                        },
                    ],
                    metrics: [
                        { k: "Docs Indexed", v: "15 chunks (3 .md files)" },
                        { k: "Embedding Model", v: "text-embedding-3-small" },
                        { k: "Top Cited File", v: "docker-basics.md::4" },
                        { k: "Top-k Retrieved", v: "3 chunks" },
                    ],
                    output:
                        "📚 ScalerGPT Answer:\nEvery Dockerfile instruction creates a cached layer, and Docker reuses unchanged layers from cache. Copying requirements.txt and installing dependencies BEFORE copying the rest of your source code keeps builds fast because dependencies change rarely while application code changes constantly.\n\n🗂️ Retrieved ChromaDB Sources (docs_indexed: 15):\n• [docker-basics.md] \"Layer caching is what makes Docker builds fast. Every instruction in a Dockerfile creates a layer, and Docker reuses unchanged layers from cache...\"\n• [docker-basics.md] \"A Dockerfile is the recipe. It is a plain text file listing the steps needed to build an image...\"",
                    steps: [
                        {
                            title: "Ask Docker Build Optimization Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Preset: Docker Cache Layers",
                            narrative:
                                "Student selects <strong>Docker Cache Layers</strong> (<code>Why should I copy requirements.txt before the rest of my code?</code>).",
                            payload: `POST /api/chromadb
{ "question": "Why should I copy requirements.txt before the rest of my code?" }`,
                            desc: "Question targets a specific paragraph inside <code>src/python/docs/docker-basics.md</code>.",
                        },
                        {
                            title: "Connect to Chroma Server or Fallback EphemeralClient",
                            layer: "Chroma Connection",
                            uiState: "submitting",
                            buttonText: "Connecting to ChromaDB…",
                            statusText: "Resolving CHROMA_HOST (HttpClient) or local EphemeralClient…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "HttpClient(chroma:8000) or EphemeralClient()",
                            narrative:
                                "<code>_get_collection()</code> checks <code>CHROMA_HOST</code>: in Docker Compose it connects over HTTP to <code>chroma:8000</code>; in standalone Flask it transparently uses <code>chromadb.EphemeralClient()</code>.",
                            payload: `if chroma_host:
    _chroma_client = chromadb.HttpClient(host=chroma_host, port=8000)
else:
    _chroma_client = chromadb.EphemeralClient()`,
                            desc: "Dual-mode client wiring lets the exact same code run in multi-container Docker Compose and single-process dev mode.",
                        },
                        {
                            title: "Idempotent Upsert of docs/*.md with Source Metadata",
                            layer: "Ingestion Pipeline",
                            uiState: "processing",
                            statusText: "Checking collection.count() -> indexing 15 chunks from 3 .md files…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "compose-and-volumes.md, docker-basics.md, rag-notes.md",
                            narrative:
                                "When <code>collection.count() == 0</code>, Python splits all 3 markdown files on <code>\\n\\n</code> (filtering headings ≤40 chars), tags each chunk with <code>{'source': path.name}</code>, and upserts 15 deterministic IDs like <code>docker-basics.md::4</code>.",
                            payload: `# 3 files x 5 paragraphs > 40 chars = 15 chunks upserted once:
ids       = ["compose-and-volumes.md::0", ..., "docker-basics.md::4", ..., "rag-notes.md::4"]
metadatas = [{"source": "compose-and-volumes.md"}, ..., {"source": "docker-basics.md"}, ...]
collection.upsert(ids=ids, documents=documents, metadatas=metadatas)`,
                            desc: "Using deterministic IDs (<code>filename::index</code>) with <code>collection.upsert()</code> prevents duplicate chunks on re-ingestion.",
                        },
                        {
                            title: "Query Top-3 Chunks & Build Grounded ScalerGPT Prompt",
                            layer: "Vector Retrieval",
                            uiState: "processing",
                            statusText: "collection.query(n_results=3) -> hit docker-basics.md::4…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "1536-D text-embedding-3-small match",
                            narrative:
                                "<code>collection.query(query_texts=[question], n_results=3)</code> embeds the question with <code>text-embedding-3-small</code>, retrieves <code>docker-basics.md::4</code> at rank #1, and injects the 3 chunks into ScalerGPT's system prompt.",
                            payload: `hits = collection.query(query_texts=[question], n_results=3)
# Top hit (source: "docker-basics.md"):
# "Layer caching is what makes Docker builds fast. Every instruction in a Dockerfile creates a layer, and Docker reuses unchanged layers from cache. This is why you copy requirements.txt and install dependencies BEFORE copying the rest of your source code..."`,
                            desc: "Preserving <code>metadatas</code> alongside <code>documents</code> tells us exactly which markdown file each retrieved chunk came from.",
                        },
                        {
                            title: "Synthesize Grounded Answer & Return File Citations",
                            layer: "OpenAI Generation",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · docs_indexed = 15",
                            narrative:
                                "<code>gpt-4o-mini</code> answers strictly from the retrieved context and returns the answer, <code>docs_indexed: 15</code>, and source-tagged chunk citations.",
                            payload: `{
  "answer": "Every Dockerfile instruction creates a cached layer...",
  "docs_indexed": 15,
  "sources": [
    {"source": "docker-basics.md", "content": "Layer caching is what makes Docker builds fast..."}
  ]
}`,
                            desc: "Persistent collection reuse means subsequent student queries skip step 3's ingestion completely!",
                        },
                    ],
                },
                {
                    label: "RAG Pipeline Components",
                    chipLabel: "RAG Components",
                    fields: [
                        {
                            label: "Curriculum Question",
                            value: "What are the essential components of a RAG pipeline?",
                        },
                    ],
                    metrics: [
                        { k: "Docs Indexed", v: "15 (Warm Collection)" },
                        { k: "Ingestion Cost", v: "0 (Already Indexed!)" },
                        { k: "Top Cited File", v: "rag-notes.md::1..3" },
                        { k: "Top-k Retrieved", v: "3 chunks" },
                    ],
                    output:
                        "📚 ScalerGPT Answer:\nAccording to the notes, a RAG pipeline has three core stages supported by embeddings, chunking, and a vector database:\n1. Retrieval — embed the user's question and search a vector database (such as Chroma) for the most semantically similar chunks.\n2. Augmentation — insert those retrieved chunks into the prompt as context.\n3. Generation — have the LLM write an answer grounded in that supplied context rather than its own memory.\n\n🗂️ Retrieved ChromaDB Sources:\n• [rag-notes.md] \"The pipeline has three stages. First, retrieval... Second, augmentation... Third, generation...\"\n• [rag-notes.md] \"A vector database such as Chroma stores these embeddings alongside the original text...\"",
                    steps: [
                        {
                            title: "Select RAG Components Preset",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Cross-file query -> rag-notes.md",
                            narrative:
                                "Student clicks <strong>RAG Components</strong> (<code>What are the essential components of a RAG pipeline?</code>).",
                            payload: `{ "question": "What are the essential components of a RAG pipeline?" }`,
                            desc: "Tests semantic routing across multiple curriculum markdown files in the same Chroma collection.",
                        },
                        {
                            title: "Reuse Active ChromaDB Client",
                            layer: "Chroma Connection",
                            uiState: "submitting",
                            buttonText: "Querying ChromaDB…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "_chroma_client singleton reused",
                            narrative: "Reuses the connected Chroma client and retrieves the existing <code>'notes'</code> collection.",
                            payload: `collection = _chroma_client.get_or_create_collection(name="notes", embedding_function=openai_ef)`,
                            desc: "Persistent collections stay warm across requests.",
                        },
                        {
                            title: "Skip Ingestion (collection.count() == 15)",
                            layer: "Ingestion Pipeline",
                            uiState: "processing",
                            statusText: "collection.count() == 15 -> skipping disk read & upsert…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            nodeSubs: { 2: "Skipped (15 cached)" },
                            meta: "Zero re-embedding cost",
                            narrative:
                                "Because <code>collection.count()</code> is already <code>15</code>, ScalerGPT skips file reading and embedding upsert—jumping straight to vector search!",
                            payload: `if collection.count() == 0:  # False (15 == 15) -> skipped!`,
                            desc: "Unlike Project 03's single-paragraph ephemeral store, persistent ChromaDB indexes documents once and serves thousands of queries.",
                        },
                        {
                            title: "Retrieve Top-3 Chunks from rag-notes.md",
                            layer: "Vector Retrieval",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "3 chunks from rag-notes.md",
                            narrative:
                                "Chroma ranks 3 paragraphs from <code>rag-notes.md</code> (three stages, embeddings, and Chroma vector DB) above all Docker paragraphs.",
                            payload: `retrieved_metas = [
  {"source": "rag-notes.md"},
  {"source": "rag-notes.md"},
  {"source": "rag-notes.md"}
]`,
                            desc: "Semantic search naturally isolates the right topic file without manual filename filters.",
                        },
                        {
                            title: "Generate Grounded 3-Stage Summary with Citations",
                            layer: "OpenAI Generation",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Cited rag-notes.md",
                            narrative:
                                "ScalerGPT synthesizes the 3 stages (Retrieval, Augmentation, Generation) and displays the cited <code>rag-notes.md</code> excerpts.",
                            payload: `{ "docs_indexed": 15, "sources": [{"source": "rag-notes.md", "content": "The pipeline has three stages..."}] }`,
                            desc: "Multi-chunk synthesis stays strictly faithful to curriculum notes.",
                        },
                    ],
                },
                {
                    label: "Volumes vs Bind Mounts (Grounding Guardrail)",
                    chipLabel: "Volumes",
                    fields: [
                        {
                            label: "Curriculum Question",
                            value: "What is the difference between bind mounts and named volumes?",
                        },
                    ],
                    metrics: [
                        { k: "Docs Indexed", v: "15 chunks" },
                        { k: "Top Cited File", v: "compose-and-volumes.md::3" },
                        { k: "Covered in Notes", v: "Volumes ✓ / Bind Mounts ✗" },
                        { k: "Hallucination Guard", v: "Active (ONLY context)" },
                    ],
                    output:
                        "📚 ScalerGPT Answer:\nBased on the provided notes, volumes provide persistent storage outside the container lifecycle so data survives `docker compose down` (unless deleted with `docker compose down -v`). However, the provided context does not mention bind mounts, so I don't know the difference between bind mounts and named volumes from these notes alone.\n\n🗂️ Retrieved ChromaDB Source:\n• [compose-and-volumes.md] \"Volumes provide persistent storage. Containers are disposable and lose everything written to their filesystem when removed. A volume lives outside the container lifecycle...\"",
                    steps: [
                        {
                            title: "Ask Partially-Covered Curriculum Question",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Preset: Volumes (Partial coverage test!)",
                            narrative:
                                "Student clicks <strong>Volumes</strong> (<code>What is the difference between bind mounts and named volumes?</code>). Our <code>compose-and-volumes.md</code> covers <strong>volumes</strong>, but never mentions <strong>bind mounts</strong>!",
                            payload: `{ "question": "What is the difference between bind mounts and named volumes?" }`,
                            desc: "Partial-coverage queries are the ultimate test of whether a RAG assistant obeys grounding rules or leaks pretraining knowledge.",
                        },
                        {
                            title: "Access Warm 'notes' Collection",
                            layer: "Chroma Connection",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "15 chunks ready",
                            narrative: "Connects to the warm 15-chunk Chroma collection.",
                            payload: `collection.count()  # -> 15`,
                            desc: "No re-indexing required.",
                        },
                        {
                            title: "Retrieve compose-and-volumes.md::3",
                            layer: "Vector Retrieval",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Top hit: compose-and-volumes.md",
                            narrative:
                                "Chroma retrieves the persistent-volumes paragraph from <code>compose-and-volumes.md</code> alongside two Docker Compose paragraphs.",
                            payload: `# compose-and-volumes.md::3
"Volumes provide persistent storage. Containers are disposable and lose everything written to their filesystem when removed. A volume lives outside the container lifecycle, so data survives docker compose down..."`,
                            desc: "Retriever finds the closest relevant chunk even when one term (<em>bind mounts</em>) is absent from the corpus.",
                        },
                        {
                            title: "Grounding System Prompt Blocks Uncited Extrapolation",
                            layer: "Grounding Guardrail",
                            uiState: "processing",
                            statusText: "Enforcing 'Answer using ONLY the context below'…",
                            nodeStates: ["done", "done", "done", "warn", "active"],
                            nodeSubs: { 3: "Bind mounts absent in docs!" },
                            meta: "Partial refusal triggered",
                            narrative:
                                "ScalerGPT's system prompt (<code>Answer using ONLY the context below. If the context does not contain the answer, say you don't know</code>) prevents GPT-4o mini from inventing uncited bind-mount details.",
                            payload: `system_prompt = (
  "You are ScalerGPT, a helpful teaching assistant. "
  "Answer the user's question using ONLY the context below. "
  "If the context does not contain the answer, say you don't know.\\n\\n"
  f"CONTEXT:\\n{context}"
)`,
                            desc: "Trustworthy enterprise RAG assistants explain what the docs cover and explicitly flag what is missing.",
                        },
                        {
                            title: "Return Honest Grounded Answer + Source Citation",
                            layer: "OpenAI Generation",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · Zero hallucination",
                            narrative:
                                "ScalerGPT explains persistent volumes from <code>compose-and-volumes.md</code> and transparently states that bind mounts are not in the notes.",
                            payload: `{
  "answer": "Based on the provided notes, volumes provide persistent storage... However, the provided context does not mention bind mounts...",
  "sources": [{"source": "compose-and-volumes.md", "content": "Volumes provide persistent storage..."}]
}`,
                            desc: "Users can immediately verify why the model answered as it did by reading the attached source card.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/02_chromadb.py",
            code: `def _get_collection():
    # Connect to Chroma container (HttpClient) or fallback in-memory EphemeralClient
    client = chromadb.HttpClient(host=CHROMA_HOST, port=8000) if CHROMA_HOST else chromadb.EphemeralClient()
    openai_ef = embedding_functions.OpenAIEmbeddingFunction(api_key=API_KEY, model_name="text-embedding-3-small")
    collection = client.get_or_create_collection(name="notes", embedding_function=openai_ef)

    if collection.count() == 0:
        for path in sorted(DOCS_DIR.glob("*.md")):
            chunks = [c.strip() for c in path.read_text().split("\\n\\n") if len(c.strip()) > 40]
            collection.upsert(
                ids=[f"{path.name}::{i}" for i in range(len(chunks))],
                documents=chunks,
                metadatas=[{"source": path.name} for _ in chunks],
            )
    return collection`,
            takeaways: [
                "<strong>Container-Ready Vector Store:</strong> Switching between <code>chromadb.HttpClient(host='chroma', port=8000)</code> and <code>EphemeralClient()</code> keeps local development effortless while scaling cleanly in Docker Compose.",
                "<strong>Deterministic Upsert IDs & Metadata:</strong> Using IDs like <code>docker-basics.md::4</code> with <code>metadatas=[{'source': path.name}]</code> prevents duplicates and powers file-level citations.",
                "<strong>Honest Partial Refusals:</strong> Strictly grounded prompts ensure the assistant reports what the corpus states and admits when a concept (like bind mounts) isn't in the indexed notes.",
            ],
        },
        {
            id: "redis",
            number: "03",
            title: "🤖 DeskBuddy Redis Agent",
            concept:
                "Stateful OpenAI tool-calling agent (calculator + get_datetime) with bounded 5-lap execution loop and Redis list persistence (history:{session_id}) with automatic in-memory fallback.",
            endpoint: "POST /api/redis",
            explainerHref: "explanation/redis.html",
            actionLabel: "Send to DeskBuddy",
            busyLabel: "Loading Redis session & running 5-lap agent loop…",
            nodes: [
                { kind: "1. Client", name: "Session Turn", sub: "session_id + message" },
                { kind: "2. Load State", name: "Redis LRANGE", sub: "history:demo (+fallback)" },
                { kind: "3. Agent Loop", name: "OpenAI (max 5 laps)", sub: "Think -> tool_calls?" },
                { kind: "4. Tools", name: "calc / datetime", sub: "Safe eval & ISO clock" },
                { kind: "5. Save State", name: "Redis RPUSH", sub: "Persists full transcript" },
            ],
            scenarios: [
                {
                    label: "Step 1: Math & Clock (2 Parallel Tools)",
                    chipLabel: "Step 1: Math & Clock",
                    fields: [
                        { label: "Session ID", value: "demo (0 stored messages before turn)" },
                        { label: "User Message", value: "What is 23*47, and what time is it right now?" },
                    ],
                    metrics: [
                        { k: "Redis Key", v: "history:demo" },
                        { k: "Tools Executed", v: "calculator + get_datetime" },
                        { k: "Loop Laps Used", v: "2 / 5 max laps" },
                        { k: "Stored Messages", v: "5 messages saved" },
                    ],
                    output:
                        "🤖 DeskBuddy:\n23 × 47 equals 1,081, and the current date and time is 2026-10-19T14:32:10.\n\n🔧 Tool Calls Trace (2):\n1. calculator({\"expression\": \"23*47\"}) -> {\"result\": 1081}\n2. get_datetime({}) -> {\"now\": \"2026-10-19T14:32:10\"}\n\n🗄️ Storage: redis (history:demo · 5 messages persisted)",
                    steps: [
                        {
                            title: "Send Turn 1 Compound Query on session_id='demo'",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "session_id='demo' · Turn 1",
                            narrative:
                                "User clicks <strong>Step 1: Math &amp; Clock</strong> (<code>What is 23*47, and what time is it right now?</code>). Unlike Project 02's browser-held history, the client sends only <code>session_id: 'demo'</code>!",
                            payload: `POST /api/redis
{
  "session_id": "demo",
  "message": "What is 23*47, and what time is it right now?",
  "reset_session": false
}`,
                            desc: "Server-side session storage in Redis keeps browser payloads tiny and shares conversation state across multiple gunicorn/Flask containers.",
                        },
                        {
                            title: "Load Session Transcript via Redis LRANGE (with Fallback)",
                            layer: "Redis Store",
                            uiState: "submitting",
                            buttonText: "LRANGE history:demo…",
                            statusText: "Pinging Redis (1.5s timeout) and loading history:demo…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "LRANGE history:demo 0 -1 -> []",
                            narrative:
                                "<code>_load_history('demo')</code> pings Redis (<code>socket_connect_timeout=1.5</code>; falls back gracefully to <code>_fallback_memory</code> if Redis isn't running), reads <code>LRANGE history:demo 0 -1</code> (empty on Turn 1), and appends the user message.",
                            payload: `# Redis command:
LRANGE history:demo 0 -1   # -> [] (0 prior messages)
# Appended in memory:
history = [{"role": "user", "content": "What is 23*47, and what time is it right now?"}]`,
                            desc: "A 1.5-second socket connect timeout + automatic in-memory fallback ensures local development works even without a Redis container.",
                        },
                        {
                            title: "Agent Loop Lap 1: Request calculator & get_datetime",
                            layer: "Bounded Loop (Lap 1/5)",
                            uiState: "processing",
                            statusText: "Lap 1/5: OpenAI emits 2 parallel tool_calls…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "for _ in range(5): Lap 1",
                            narrative:
                                "Inside the bounded <code>for _ in range(5):</code> safety fuse, Lap 1 calls <code>gpt-4o-mini</code> with <code>TOOL_DEFS</code> and receives two parallel tool calls.",
                            payload: `msg.tool_calls = [
  {"id": "call_calc_1", "function": {"name": "calculator",   "arguments": "{\\"expression\\": \\"23*47\\"}"}},
  {"id": "call_time_2", "function": {"name": "get_datetime", "arguments": "{}"}}
]`,
                            desc: "Capping the loop at <code>range(5)</code> guarantees a misbehaving prompt can never trigger an infinite billing loop.",
                        },
                        {
                            title: "Execute Sandboxed Calculator & System Clock Tools",
                            layer: "Tool Execution",
                            uiState: "processing",
                            statusText: "Running eval('23*47', {'__builtins__': {}}) & datetime.now()…",
                            nodeStates: ["done", "done", "active", "tool", "idle"],
                            nodeSubs: { 3: "1081 + ISO timestamp" },
                            meta: "2 role='tool' messages appended",
                            narrative:
                                "<code>call_tool()</code> evaluates <code>23*47</code> with builtins stripped (<code>{'__builtins__': {}}</code> &rarr; <code>1081</code>), reads the server clock, logs both to <code>tool_calls_trace</code>, and appends <code>role='tool'</code> messages.",
                            payload: `tool_calls_trace = [
  {"tool": "calculator",   "args": {"expression": "23*47"}, "result": {"result": 1081}},
  {"tool": "get_datetime", "args": {},                      "result": {"now": "2026-10-19T14:32:10"}}
]`,
                            desc: "Passing <code>{'__builtins__': {}}</code> blocks access to Python built-ins like <code>__import__</code> or <code>open</code>.",
                        },
                        {
                            title: "Lap 2 Synthesis & Persist 5 Messages via Redis RPUSH",
                            layer: "Redis Persistence",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "RPUSH history:demo (5 JSON items)",
                            narrative:
                                "On Lap 2, <code>msg.tool_calls</code> is empty so the loop breaks! DeskBuddy appends the final assistant message and writes all 5 messages (<code>user</code>, <code>assistant[tool_calls]</code>, <code>2x tool</code>, <code>assistant</code>) into Redis <code>history:demo</code>.",
                            payload: `# Persisted in Redis list "history:demo" (5 messages):
DEL history:demo
RPUSH history:demo '{"role":"user","content":"What is 23*47, and what time is it right now?"}'
RPUSH history:demo '{"role":"assistant","tool_calls":[...]}'
RPUSH history:demo '{"role":"tool","tool_call_id":"call_calc_1","content":"{\\"result\\": 1081}"}'
RPUSH history:demo '{"role":"tool","tool_call_id":"call_time_2","content":"{\\"now\\": \\"2026-10-19T14:32:10\\"}"}'
RPUSH history:demo '{"role":"assistant","content":"23 × 47 equals 1,081, and the current date and time is 2026-10-19T14:32:10."}'`,
                            desc: "Storing the complete tool trace in Redis means future turns can inspect both past answers and raw intermediate tool outputs!",
                        },
                    ],
                },
                {
                    label: "Step 2: Recall & Multiply (Session Memory + Tool)",
                    chipLabel: "Step 2: Recall & Multiply",
                    fields: [
                        { label: "Session ID", value: "demo (5 prior messages loaded from Redis)" },
                        { label: "User Message", value: "Now multiply that previous result by 2." },
                    ],
                    metrics: [
                        { k: "Redis Loaded", v: "5 prior messages" },
                        { k: "Resolved Pronoun", v: "'previous result' -> 1081" },
                        { k: "Tool Executed", v: "calculator('1081*2') -> 2162" },
                        { k: "Stored Messages", v: "9 messages saved" },
                    ],
                    output:
                        "🤖 DeskBuddy:\nMultiplying the previous result (1,081) by 2 gives 2,162.\n\n🔧 Tool Calls Trace (1):\n1. calculator({\"expression\": \"1081*2\"}) -> {\"result\": 2162}\n\n🗄️ Storage: redis (history:demo · 9 messages persisted)",
                    steps: [
                        {
                            title: "Send Follow-Up Referencing 'That Previous Result'",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Turn 2 · Pronoun resolution test",
                            narrative:
                                "User clicks <strong>Step 2: Recall &amp; Multiply</strong> (<code>Now multiply that previous result by 2.</code>). Notice the request payload carries <em>only</em> <code>session_id: 'demo'</code> and the new sentence—no client history array!",
                            payload: `POST /api/redis
{
  "session_id": "demo",
  "message": "Now multiply that previous result by 2."
}`,
                            desc: "Tests stateful server-side recall combined with a fresh tool execution.",
                        },
                        {
                            title: "Restore 5-Message Transcript from Redis history:demo",
                            layer: "Redis Store",
                            uiState: "submitting",
                            buttonText: "LRANGE history:demo…",
                            statusText: "Restoring 5 JSON messages from Redis key history:demo…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "LRANGE history:demo 0 -1 -> 5 msgs",
                            narrative:
                                "<code>r.lrange('history:demo', 0, -1)</code> pulls Turn 1's entire 5-message transcript (including <code>{\"result\": 1081}</code>) from Redis and appends Turn 2's prompt as message #6.",
                            payload: `history = [json.loads(m) for m in r.lrange("history:demo", 0, -1)]  # 5 msgs
history.append({"role": "user", "content": "Now multiply that previous result by 2."})`,
                            desc: "Even if a completely different container worker handles Turn 2, Redis supplies the exact conversation state.",
                        },
                        {
                            title: "Lap 1: Resolve '1081' from Memory & Call calculator('1081*2')",
                            layer: "Bounded Loop (Lap 1/5)",
                            uiState: "processing",
                            statusText: "LLM resolved 'that previous result' = 1081 -> calling calculator…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Memory + Tool synergy",
                            narrative:
                                "Reading Turn 1 from Redis history, <code>gpt-4o-mini</code> resolves <em>'that previous result'</em> to <code>1081</code> and emits <code>calculator(expression='1081*2')</code>!",
                            payload: `msg.tool_calls = [{
  "id": "call_calc_3",
  "function": {"name": "calculator", "arguments": "{\\"expression\\": \\"1081*2\\"}"}
}]`,
                            desc: "Redis memory supplies the missing operand while the calculator tool guarantees exact arithmetic.",
                        },
                        {
                            title: "Execute calculator('1081*2') -> 2162",
                            layer: "Tool Execution",
                            uiState: "processing",
                            statusText: "Evaluating 1081 * 2 -> 2162…",
                            nodeStates: ["done", "done", "active", "tool", "idle"],
                            nodeSubs: { 3: "1081 * 2 = 2162" },
                            meta: "result = {'result': 2162}",
                            narrative:
                                "Python computes <code>2162</code> and appends the <code>role='tool'</code> observation to the transcript.",
                            payload: `{"role": "tool", "tool_call_id": "call_calc_3", "content": "{\\"result\\": 2162}"}`,
                            desc: "Deterministic tool execution completes in microseconds.",
                        },
                        {
                            title: "Lap 2 Exit & Persist All 9 Messages to Redis",
                            layer: "Redis Persistence",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · stored_messages_count = 9",
                            narrative:
                                "Lap 2 generates the final answer, and <code>_save_history('demo', history)</code> updates <code>history:demo</code> to 9 stored messages.",
                            payload: `{
  "session_id": "demo",
  "answer": "Multiplying the previous result (1,081) by 2 gives 2,162.",
  "tool_calls": [{"tool": "calculator", "args": {"expression": "1081*2"}, "result": {"result": 2162}}],
  "stored_messages_count": 9,
  "storage_backend": "redis"
}`,
                            desc: "Session state now spans two full multi-tool turns in Redis.",
                        },
                    ],
                },
                {
                    label: "Step 3: History Check (Pure Memory Recall)",
                    chipLabel: "Step 3: History Check",
                    fields: [
                        { label: "Session ID", value: "demo (9 prior messages loaded from Redis)" },
                        { label: "User Message", value: "What did we calculate first?" },
                    ],
                    metrics: [
                        { k: "Redis Loaded", v: "9 prior messages" },
                        { k: "Tools Executed", v: "0 (Answered from memory)" },
                        { k: "Loop Laps Used", v: "1 / 5 max laps" },
                        { k: "Stored Messages", v: "11 messages saved" },
                    ],
                    output:
                        "🤖 DeskBuddy:\nFirst, we calculated 23 * 47, which gave 1,081 (and also checked the current date and time).\n\n🔧 Tool Calls Trace (0):\n• None — answered directly from Redis session history in 1 lap\n\n🗄️ Storage: redis (history:demo · 11 messages persisted)",
                    steps: [
                        {
                            title: "Ask Meta-Question About Turn 1",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Turn 3 · Pure recall query",
                            narrative:
                                "User clicks <strong>Step 3: History Check</strong> (<code>What did we calculate first?</code>) to verify long-range recall across multiple tool turns.",
                            payload: `{ "session_id": "demo", "message": "What did we calculate first?" }`,
                            desc: "Requires recalling Turn 1 even after Turn 2 overwrote the latest calculation with <code>1081*2</code>.",
                        },
                        {
                            title: "Load 9-Message Transcript from Redis",
                            layer: "Redis Store",
                            uiState: "submitting",
                            buttonText: "LRANGE history:demo…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "9 stored messages hydrated",
                            narrative:
                                "<code>_load_history('demo')</code> hydrates all 9 messages (Turn 1 + Turn 2) from Redis.",
                            payload: `len(history)  # 9 prior messages + 1 new user message = 10`,
                            desc: "Full tool-call audit history is present in the loaded list.",
                        },
                        {
                            title: "Lap 1 Answers Directly Without Calling Tools",
                            layer: "Bounded Loop (Lap 1/5)",
                            uiState: "processing",
                            statusText: "No tool needed -> breaking loop on Lap 1…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            nodeSubs: { 3: "0 tools called (idle)" },
                            meta: "if not msg.tool_calls: break",
                            narrative:
                                "Seeing <code>calculator({'expression': '23*47'}) -> 1081</code> at the top of the transcript, <code>gpt-4o-mini</code> answers directly on Lap 1 with <code>msg.tool_calls == None</code> and breaks out of the loop!",
                            payload: `if not msg.tool_calls:
    break  # Exits on Lap 1 of 5!`,
                            desc: "Tools stay idle when Redis session memory already holds the answer.",
                        },
                        {
                            title: "Append Turn 3 Pair & Save 11 Messages to Redis",
                            layer: "Redis Persistence",
                            uiState: "processing",
                            statusText: "Persisting 11 messages to history:demo…",
                            nodeStates: ["done", "done", "done", "idle", "active"],
                            nodeSubs: { 3: "Skipped (0 tool_calls)" },
                            meta: "RPUSH history:demo (11 items)",
                            narrative:
                                "<code>_save_history('demo', history)</code> persists the 11-message list back to Redis (and clicking <strong>Reset Session</strong> calls <code>DEL history:demo</code> whenever the user wants a clean slate).",
                            payload: `r.delete("history:demo")
for m in history:  # 11 messages
    r.rpush("history:demo", json.dumps(m))`,
                            desc: "Explicit <code>reset_session=True</code> support lets users wipe <code>history:demo</code> at any time.",
                        },
                        {
                            title: "Return Turn-1 Recall Answer",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "idle", "done"],
                            nodeSubs: { 3: "Skipped (memory recall)" },
                            meta: "HTTP 200 OK · stored_messages_count = 11",
                            narrative:
                                "DeskBuddy reports <code>23 * 47 = 1,081</code> along with <code>tool_calls: []</code> and <code>stored_messages_count: 11</code>.",
                            payload: `{
  "session_id": "demo",
  "answer": "First, we calculated 23 * 47, which gave 1,081 (and also checked the current date and time).",
  "tool_calls": [],
  "stored_messages_count": 11,
  "storage_backend": "redis"
}`,
                            desc: "Completes the 3-turn stateful tool + Redis memory lifecycle.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/03_redis.py",
            code: `def _load_history(session_id: str) -> tuple[list[dict], str]:
    key = f"history:{session_id}"
    r = _get_redis()
    if r is not None:
        return [json.loads(m) for m in r.lrange(key, 0, -1)], "redis"
    return list(_fallback_memory.get(key, [])), "in-memory (redis fallback)"

def run_redis_agent(session_id: str = "demo", message: str = "", reset_session: bool = False) -> dict:
    history, backend = _load_history(session_id)
    history.append({"role": "user", "content": message})

    # Bounded agent loop (max 5 laps safety fuse: Think -> Act -> Observe)
    tool_calls_trace = []
    for _ in range(5):
        msg = llm.chat.completions.create(model=model, messages=history, tools=TOOL_DEFS).choices[0].message
        if not msg.tool_calls:
            break
        history.append(msg.model_dump(exclude_none=True))
        for tc in msg.tool_calls:
            args = json.loads(tc.function.arguments)
            result = call_tool(tc.function.name, args)
            tool_calls_trace.append({"tool": tc.function.name, "args": args, "result": result})
            history.append({"role": "tool", "tool_call_id": tc.id, "content": json.dumps(result)})

    answer = (msg.content if msg else "") or ""
    history.append({"role": "assistant", "content": answer})
    _save_history(session_id, history)
    return {"answer": answer, "tool_calls": tool_calls_trace, "stored_messages_count": len(history), "storage_backend": backend}`,
            takeaways: [
                "<strong>Externalized Session Memory in Redis:</strong> Storing JSON messages under <code>history:{session_id}</code> lets stateless web containers share multi-turn agent memory horizontally.",
                "<strong>Graceful Degradation Fallback:</strong> Probing Redis with a 1.5s connect timeout and falling back to an in-memory dictionary keeps the app runnable even when Redis is offline.",
                "<strong>Bounded Agent Loop Fuse:</strong> Wrapping ReAct tool execution in <code>for _ in range(5):</code> prevents runaway loops and unbounded token spend.",
            ],
        },
    ],
};
