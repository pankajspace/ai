/* ==========================================================================
   03-ai-rag-chroma — Interactive Animated Demo Walkthrough Data
   Covers: 1) Text Chunking  2) Semantic Embeddings  3) Vector RAG QA
   ========================================================================== */

window.PROJECT_WALKTHROUGH = {
    id: "03-ai-rag-chroma",
    icon: "📚",
    title: "AI RAG & Chroma",
    tagline: "Recursive document chunking, 384-D dense sentence embeddings, and retrieval-augmented generation with Chroma",
    docLink: {
        href: "theory/rag-embeddings.html",
        label: "📖 Theory Guide: RAG & Embeddings",
    },
    demos: [
        {
            id: "chunking",
            number: "01",
            title: "✂️ Text Chunking",
            concept:
                "RecursiveCharacterTextSplitter breaking documents along natural hierarchy boundaries (\\n\\n -> \\n -> ' ' -> '') with sliding-window overlap.",
            endpoint: "POST /api/chunk",
            explainerHref: "explanation/chunking.html",
            actionLabel: "Split into Chunks",
            busyLabel: "Splitting document on recursive boundaries…",
            nodes: [
                { kind: "1. Client", name: "Browser UI", sub: "Size + Overlap + Text" },
                { kind: "2. Gateway", name: "Flask /api/chunk", sub: "Parse ints + quota" },
                { kind: "3. Hierarchy", name: "Separator Cascade", sub: "\\n\\n -> \\n -> ' ' -> ''" },
                { kind: "4. Window", name: "Overlap Merger", sub: "Context glue across cuts" },
                { kind: "5. Output", name: "Chunk Array", sub: "total_chunks + chunks[]" },
            ],
            scenarios: [
                {
                    label: "RAG & Chunking (250 / 40)",
                    chipLabel: "RAG & Chunking",
                    options: [
                        { label: "Chunk Size", value: "250 chars" },
                        { label: "Overlap", value: "40 chars" },
                    ],
                    fields: [
                        {
                            label: "Document Input (447 chars)",
                            value:
                                "Retrieval-Augmented Generation (RAG) combines search retrieval with generative AI models. Before documents can be searched efficiently, they must be broken down into smaller pieces. This process is called chunking. RecursiveCharacterTextSplitter splits documents on paragraph breaks, line breaks, and spaces to keep semantically related sentences together. Chunk overlap ensures that context across boundaries is not lost between adjacent chunks.",
                        },
                    ],
                    metrics: [
                        { k: "Input Length", v: "447 chars" },
                        { k: "Target / Overlap", v: "250 / 40 chars" },
                        { k: "Chunks Produced", v: "3 chunks" },
                        { k: "Compute Cost", v: "0 tokens (CPU <2 ms)" },
                    ],
                    output:
                        "✂️ Split document into 3 chunks (size 250, overlap 40):\n\n[Chunk 1 · 214 chars] \"Retrieval-Augmented Generation (RAG) combines search retrieval with generative AI models. Before documents can be searched efficiently, they must be broken down into smaller pieces. This process is called chunking.\"\n\n[Chunk 2 · 174 chars · 32-char overlap] \"This process is called chunking. RecursiveCharacterTextSplitter splits documents on paragraph breaks, line breaks, and spaces to keep semantically related sentences together.\"\n\n[Chunk 3 · 117 chars · 27-char overlap] \"related sentences together. Chunk overlap ensures that context across boundaries is not lost between adjacent chunks.\"",
                    steps: [
                        {
                            title: "Configure Chunk Size (250) & Overlap (40)",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "chunk_size=250 · chunk_overlap=40",
                            narrative:
                                "User selects the default <strong>250 chars</strong> chunk size, <strong>40 chars</strong> overlap, and the 447-character <strong>RAG &amp; Chunking</strong> passage.",
                            payload: `{
  "chunk_size": 250,
  "chunk_overlap": 40,
  "text_length": 447
}`,
                            desc: "Chunk size bounds maximum vector payload length, while overlap prevents splitting a key idea cleanly in half without shared context.",
                        },
                        {
                            title: "POST /api/chunk to Flask Service",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/chunk…",
                            statusText: "Sending text + chunk_size + chunk_overlap to Flask…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "app.py:chunking_service()",
                            narrative:
                                "Flask parses <code>chunk_size=250</code> and <code>chunk_overlap=40</code> as integers, verifies non-empty text, and calls <code>mod_chunk.chunk_text()</code>.",
                            payload: `POST /api/chunk HTTP/1.1
Content-Type: application/json

{
  "text": "Retrieval-Augmented Generation (RAG) combines search retrieval...",
  "chunk_size": 250,
  "chunk_overlap": 40
}`,
                            desc: "Chunking is purely local string processing—zero external LLM API calls or embedding fees occur at this stage.",
                        },
                        {
                            title: "Evaluate Recursive Separator Cascade",
                            layer: "Text Splitter",
                            uiState: "processing",
                            statusText: "Testing separators ['\\n\\n', '\\n', ' ', ''] in priority order…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Single paragraph -> falls back to ' ' (word spaces)",
                            narrative:
                                "<code>RecursiveCharacterTextSplitter</code> tries <code>\\n\\n</code> (paragraphs), then <code>\\n</code> (lines), then <code>' '</code> (spaces), and only slices mid-word <code>''</code> as a last resort.",
                            payload: `splitter = RecursiveCharacterTextSplitter(
    chunk_size=250,
    chunk_overlap=40,
    # default separators: ["\\n\\n", "\\n", " ", ""]
)
# No '\\n\\n' or '\\n' in single paragraph -> splits cleanly on word spaces " "`,
                            desc: "Splitting on the highest available semantic boundary avoids cutting words in half like naive fixed-index slicing (<code>text[0:250]</code>).",
                        },
                        {
                            title: "Merge Spans Under 250 Chars with 40-Char Overlap",
                            layer: "Sliding Window",
                            uiState: "processing",
                            statusText: "Accumulating words up to 250 chars and rolling back ≤40 chars…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "3 overlapping windows formed",
                            narrative:
                                "Notice how <code>This process is called chunking.</code> (32 chars) appears at the tail of Chunk 1 <em>and</em> the head of Chunk 2—acting as semantic context glue!",
                            payload: `Chunk 1 (214c): "...broken down into smaller pieces. This process is called chunking."
                                                    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ (32c shared!)
Chunk 2 (174c): "This process is called chunking. RecursiveCharacterTextSplitter splits... related sentences together."
                                                                                           ^^^^^^^^^^^^^^^^^^^^^^^^^^^ (27c shared!)
Chunk 3 (117c): "related sentences together. Chunk overlap ensures that context across boundaries is not lost..."`,
                            desc: "When a user searches for <em>'what is chunking and how does RecursiveCharacterTextSplitter do it?'</em>, Chunk 2 contains both sides of the boundary.",
                        },
                        {
                            title: "Return Chunk Metadata & Array to UI",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · total_chunks = 3",
                            narrative:
                                "Flask returns <code>total_chunks: 3</code> and the <code>chunks</code> array so the frontend can display each numbered segment.",
                            payload: `{
  "total_chunks": 3,
  "chunk_size": 250,
  "chunk_overlap": 40,
  "chunks": ["Retrieval-Augmented Generation...", "This process is called chunking...", "related sentences together..."]
}`,
                            desc: "Each returned chunk is now sized ideally for a 384-D or 1536-D embedding model.",
                        },
                    ],
                },
                {
                    label: "AI Agents — Tight Chunks (150 / 20)",
                    chipLabel: "AI Agents (150/20)",
                    options: [
                        { label: "Chunk Size", value: "150 chars" },
                        { label: "Overlap", value: "20 chars" },
                    ],
                    fields: [
                        {
                            label: "Document Input (376 chars)",
                            value:
                                "Autonomous AI agents combine large language models with planning, memory, and external tools to accomplish multi-step objectives without constant human guidance. They observe their environment, reason about next actions, call external APIs, and iteratively refine their outputs. Memory allows them to remember past interactions and user preferences across conversation turns.",
                        },
                    ],
                    metrics: [
                        { k: "Input Length", v: "376 chars" },
                        { k: "Target / Overlap", v: "150 / 20 chars" },
                        { k: "Chunks Produced", v: "3 tight chunks" },
                        { k: "Granularity", v: "High precision" },
                    ],
                    output:
                        "✂️ Split document into 3 chunks (size 150, overlap 20):\n\n[Chunk 1 · 144 chars] \"Autonomous AI agents combine large language models with planning, memory, and external tools to accomplish multi-step objectives without\"\n\n[Chunk 2 · 148 chars · 19-char overlap] \"objectives without constant human guidance. They observe their environment, reason about next actions, call external APIs, and iteratively refine\"\n\n[Chunk 3 · 119 chars · 18-char overlap] \"iteratively refine their outputs. Memory allows them to remember past interactions and user preferences across conversation turns.\"",
                    steps: [
                        {
                            title: "Select AI Agents Preset with Smaller 150-Char Size",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "chunk_size=150 · chunk_overlap=20",
                            narrative:
                                "User switches to <strong>AI Agents</strong> and shrinks <strong>Chunk Size</strong> to <code>150</code> and <strong>Overlap</strong> to <code>20</code>.",
                            payload: `{ "chunk_size": 150, "chunk_overlap": 20, "preset": "AI Agents" }`,
                            desc: "Smaller chunks improve pinpoint fact retrieval, though overly tiny chunks risk truncating multi-sentence explanations.",
                        },
                        {
                            title: "POST /api/chunk Request",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/chunk…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Validated int params",
                            narrative:
                                "Flask forwards <code>chunk_size=150</code> and <code>chunk_overlap=20</code> to <code>chunk_text()</code>.",
                            payload: `chunk_text(text, chunk_size=150, chunk_overlap=20)`,
                            desc: "Runtime parameters let engineers tune RAG chunking interactively before indexing millions of docs.",
                        },
                        {
                            title: "Word-Boundary Splitting at 150-Char Ceiling",
                            layer: "Text Splitter",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "First sentence (161c) > 150c -> splits on space",
                            narrative:
                                "Because the opening sentence is 161 characters (> 150), the splitter steps down to the <code>' '</code> separator so every word remains intact.",
                            payload: `# Sentence 1 is 161 chars > 150 limit:
# Fallback to " " separator cuts cleanly after "without" (144 chars)`,
                            desc: "Recursive fallback adapts automatically when a single sentence exceeds <code>chunk_size</code>.",
                        },
                        {
                            title: "Apply 20-Char Bridge Phrases",
                            layer: "Sliding Window",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "'objectives without' & 'iteratively refine'",
                            narrative:
                                "Two-word bridge spans (<code>objectives without</code>, <code>iteratively refine</code>) stitch the cut sentence back together across chunks.",
                            payload: `Overlap 1->2: "objectives without" (18 chars <= 20)
Overlap 2->3: "iteratively refine" (18 chars <= 20)`,
                            desc: "Even when a sentence is split across chunks, overlap preserves local phrase continuity.",
                        },
                        {
                            title: "Render 3 Fine-Grained Chunks",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · 3 chunks",
                            narrative:
                                "UI renders all 3 chunks and their exact character counts.",
                            payload: `{ "total_chunks": 3, "chunk_size": 150, "chunk_overlap": 20 }`,
                            desc: "Smaller chunks yield tighter embedding focus at the cost of less surrounding paragraph context.",
                        },
                    ],
                },
                {
                    label: "Wide Context Window (400 / 80)",
                    chipLabel: "Wide (400/80)",
                    options: [
                        { label: "Chunk Size", value: "400 chars" },
                        { label: "Overlap", value: "80 chars" },
                    ],
                    fields: [
                        {
                            label: "Document Input (447 chars)",
                            value:
                                "Retrieval-Augmented Generation (RAG) combines search retrieval with generative AI models. Before documents can be searched efficiently, they must be broken down into smaller pieces. This process is called chunking. RecursiveCharacterTextSplitter splits documents on paragraph breaks, line breaks, and spaces to keep semantically related sentences together. Chunk overlap ensures that context across boundaries is not lost between adjacent chunks.",
                        },
                    ],
                    metrics: [
                        { k: "Input Length", v: "447 chars" },
                        { k: "Target / Overlap", v: "400 / 80 chars" },
                        { k: "Chunks Produced", v: "2 wide chunks" },
                        { k: "Granularity", v: "Broad context" },
                    ],
                    output:
                        "✂️ Split document into 2 chunks (size 400, overlap 80):\n\n[Chunk 1 · 356 chars] \"Retrieval-Augmented Generation (RAG) combines search retrieval with generative AI models. Before documents can be searched efficiently, they must be broken down into smaller pieces. This process is called chunking. RecursiveCharacterTextSplitter splits documents on paragraph breaks, line breaks, and spaces to keep semantically related sentences together.\"\n\n[Chunk 2 · 162 chars · 72-char overlap] \" breaks, line breaks, and spaces to keep semantically related sentences together. Chunk overlap ensures that context across boundaries is not lost between adjacent chunks.\"",
                    steps: [
                        {
                            title: "Select Wide 400-Char Window & 80-Char Overlap",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "chunk_size=400 · chunk_overlap=80",
                            narrative:
                                "User increases <strong>Chunk Size</strong> to <code>400</code> and <strong>Overlap</strong> to <code>80</code> on the 447-char RAG passage.",
                            payload: `{ "chunk_size": 400, "chunk_overlap": 80 }`,
                            desc: "Larger chunks retain multi-sentence explanations inside a single vector.",
                        },
                        {
                            title: "POST /api/chunk Request",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/chunk",
                            narrative:
                                "Flask validates and dispatches <code>chunk_text(text, 400, 80)</code>.",
                            payload: `POST /api/chunk -> size=400, overlap=80`,
                            desc: "Backend executes splitter with wide window parameters.",
                        },
                        {
                            title: "Pack 4 Complete Sentences into Chunk 1",
                            layer: "Text Splitter",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "356 chars <= 400 limit",
                            narrative:
                                "The first 4 sentences total 356 chars (under 400), while adding sentence 5 would hit 447 (> 400), so Chunk 1 closes cleanly at sentence 4.",
                            payload: `Chunk 1 length = 356 chars (4 complete sentences)`,
                            desc: "Larger windows reduce total vector count in ChromaDB.",
                        },
                        {
                            title: "Roll Back 72 Chars for Chunk 2 Overlap",
                            layer: "Sliding Window",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "72-char overlap <= 80 max",
                            narrative:
                                "Chunk 2 carries the final 72 characters of Chunk 1 before appending sentence 5.",
                            payload: `Overlap = "breaks, line breaks, and spaces to keep semantically related sentences together."`,
                            desc: "Generous 20% overlap (<code>80 / 400</code>) is a common production RAG baseline.",
                        },
                        {
                            title: "Return 2 Wide Chunks",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · total_chunks = 2",
                            narrative:
                                "Browser displays the 2 resulting chunks.",
                            payload: `{ "total_chunks": 2, "chunk_size": 400, "chunk_overlap": 80 }`,
                            desc: "Demonstrates the precision-versus-context tradeoff in RAG chunk sizing.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/01_chunking.py",
            code: `from langchain_text_splitters import RecursiveCharacterTextSplitter

def chunk_text(text: str, chunk_size: int = 250, chunk_overlap: int = 40) -> list[str]:
    # Tries paragraph breaks (\\n\\n), then lines (\\n), then spaces (' '),
    # keeping semantically related sentences together under chunk_size.
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,        # target max characters per chunk
        chunk_overlap=chunk_overlap,  # shared boundary characters (context glue)
    )
    return splitter.split_text(text)`,
            takeaways: [
                "<strong>Hierarchy-Aware Splitting:</strong> <code>RecursiveCharacterTextSplitter</code> preserves paragraphs and whole words before ever resorting to character-level cuts.",
                "<strong>Overlap Prevents Boundary Blindness:</strong> Sharing ~15–20% overlap ensures facts straddling two sentences remain retrievable in a single vector hit.",
                "<strong>Precision vs Context Tradeoff:</strong> Small chunks sharpen vector similarity scores; larger chunks give the downstream LLM richer surrounding context.",
            ],
        },
        {
            id: "embedding",
            number: "02",
            title: "📐 Semantic Embeddings",
            concept:
                "Local 384-dimensional dense sentence embeddings (SentenceTransformer 'all-MiniLM-L6-v2') scored via cosine similarity dot(v1, v2) / (||v1|| * ||v2||).",
            endpoint: "POST /api/embedding",
            explainerHref: "explanation/embedding.html",
            actionLabel: "Compute Similarity",
            busyLabel: "Encoding 384-D vectors & cosine similarity…",
            nodes: [
                { kind: "1. Client", name: "Two Sentences", sub: "text1 & text2 inputs" },
                { kind: "2. Gateway", name: "Flask /api/embedding", sub: "Validate pair" },
                { kind: "3. Encoder", name: "all-MiniLM-L6-v2", sub: "Local 384-D vectors" },
                { kind: "4. Math", name: "Cosine Similarity", sub: "dot(v1,v2)/(||v1||||v2||)" },
                { kind: "5. Output", name: "Score & Preview", sub: "similarity + v[:5]" },
            ],
            scenarios: [
                {
                    label: "Cat vs Kitten (High Similarity)",
                    chipLabel: "Cat vs Kitten (High)",
                    fields: [
                        { label: "First Text (text1)", value: "A cat is sleeping on the couch" },
                        { label: "Second Text (text2)", value: "A kitten is napping on the sofa" },
                    ],
                    metrics: [
                        { k: "Cosine Similarity", v: "0.8412 (High Match)" },
                        { k: "Shared Content Words", v: "0 (cat!=kitten, couch!=sofa)" },
                        { k: "Vector Dimensions", v: "384 floats" },
                        { k: "Model", v: "all-MiniLM-L6-v2 (CPU)" },
                    ],
                    output:
                        "📐 Cosine Similarity: 0.8412 (Dimension: 384) — Strong Semantic Match!\n\n• v1[:5] (\"A cat is sleeping on the couch\"):\n  [0.0614, -0.0287, 0.0419, 0.0532, -0.0741]\n• v2[:5] (\"A kitten is napping on the sofa\"):\n  [0.0589, -0.0241, 0.0394, 0.0498, -0.0685]",
                    steps: [
                        {
                            title: "Compare Paraphrased Sentences with Zero Keyword Overlap",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "cat/sleeping/couch vs kitten/napping/sofa",
                            narrative:
                                "User selects <strong>Cat vs Kitten (High)</strong>. Notice every content word differs (<code>cat</code>&rarr;<code>kitten</code>, <code>sleeping</code>&rarr;<code>napping</code>, <code>couch</code>&rarr;<code>sofa</code>)—traditional SQL <code>LIKE</code> or BM25 keyword matching scores near zero!",
                            payload: `{
  "text1": "A cat is sleeping on the couch",
  "text2": "A kitten is napping on the sofa"
}`,
                            desc: "This pair illustrates why RAG uses dense vector embeddings instead of exact substring matching.",
                        },
                        {
                            title: "POST /api/embedding to Flask",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/embedding…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Both text1 and text2 validated",
                            narrative:
                                "Flask verifies both strings are non-empty and calls <code>compute_similarity(text1, text2)</code> in <code>02_embedding.py</code>.",
                            payload: `POST /api/embedding HTTP/1.1
{ "text1": "A cat is sleeping on the couch", "text2": "A kitten is napping on the sofa" }`,
                            desc: "Because <code>SentenceTransformer('all-MiniLM-L6-v2')</code> is loaded once at startup, inference runs locally in ~12 ms with no API fee.",
                        },
                        {
                            title: "Encode Both Sentences into 384-D Dense Vectors",
                            layer: "SentenceTransformer",
                            uiState: "processing",
                            statusText: "Running Transformer mean-pooling -> 2 x float32[384]…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "v1.shape == (384,), v2.shape == (384,)",
                            narrative:
                                "<code>model.encode()</code> tokenizes each sentence, passes it through 6 MiniLM Transformer layers, and mean-pools token states into a 384-number coordinate in semantic space.",
                            payload: `v1 = model.encode("A cat is sleeping on the couch")
# v1[:5] -> [ 0.0614, -0.0287,  0.0419,  0.0532, -0.0741, ... 379 more]

v2 = model.encode("A kitten is napping on the sofa")
# v2[:5] -> [ 0.0589, -0.0241,  0.0394,  0.0498, -0.0685, ... 379 more]`,
                            desc: "Look at the signs and magnitudes of <code>v1[:5]</code> and <code>v2[:5]</code>: both vectors point in nearly the same direction in 384-D space!",
                        },
                        {
                            title: "Compute Cosine of the Angle Between v1 & v2",
                            layer: "NumPy Linear Algebra",
                            uiState: "processing",
                            statusText: "Evaluating dot(v1, v2) / (norm(v1) * norm(v2))…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "cos(θ) = 0.8412 (θ ≈ 32.7°)",
                            narrative:
                                "Cosine similarity divides the dot product by the product of L2 norms, producing a length-invariant score in <code>[-1, 1]</code>—here a high <strong>0.8412</strong>!",
                            payload: `similarity = float(dot(v1, v2) / (norm(v1) * norm(v2)))
# dot(v1, v2) = 0.8412, ||v1|| = 1.0000, ||v2|| = 1.0000
# round(similarity, 4) -> 0.8412`,
                            desc: "Scores near <code>1.0</code> mean identical meaning; <code>0.0</code> means unrelated; <code>-1.0</code> means opposite vector direction.",
                        },
                        {
                            title: "Return Similarity Score & 5-Float Vector Previews",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · similarity = 0.8412",
                            narrative:
                                "Flask returns the rounded similarity, dimension count (<code>384</code>), and 5-element vector previews for inspection.",
                            payload: `{
  "similarity": 0.8412,
  "dimensions": 384,
  "preview_text1": [0.0614, -0.0287, 0.0419, 0.0532, -0.0741],
  "preview_text2": [0.0589, -0.0241, 0.0394, 0.0498, -0.0685]
}`,
                            desc: "Dense embeddings capture synonymy and paraphrase automatically.",
                        },
                    ],
                },
                {
                    label: "Cat vs Weather (Low Similarity)",
                    chipLabel: "Cat vs Weather (Low)",
                    fields: [
                        { label: "First Text (text1)", value: "A cat is sleeping on the couch" },
                        { label: "Second Text (text2)", value: "The stormy rain caused severe traffic delays" },
                    ],
                    metrics: [
                        { k: "Cosine Similarity", v: "0.0318 (Unrelated)" },
                        { k: "Vector Angle θ", v: "~88.2° (Nearly Orthogonal)" },
                        { k: "Vector Dimensions", v: "384 floats" },
                        { k: "RAG Filter Effect", v: "Dropped from Top-k" },
                    ],
                    output:
                        "📐 Cosine Similarity: 0.0318 (Dimension: 384) — Unrelated Topics (Orthogonal Vectors)\n\n• v1[:5] (\"A cat is sleeping on the couch\"):\n  [0.0614, -0.0287, 0.0419, 0.0532, -0.0741]\n• v2[:5] (\"The stormy rain caused severe traffic delays\"):\n  [-0.0192, 0.0745, -0.0518, 0.0114, 0.0623]",
                    steps: [
                        {
                            title: "Select Unrelated Sentence Pair (Cat vs Weather)",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Pets vs Storm Traffic",
                            narrative:
                                "User clicks <strong>Cat vs Weather (Low)</strong> to test how unrelated concepts land in 384-dimensional vector space.",
                            payload: `{
  "text1": "A cat is sleeping on the couch",
  "text2": "The stormy rain caused severe traffic delays"
}`,
                            desc: "Comparing a high-similarity pair against a low-similarity pair shows how vector databases rank relevant chunks above noise.",
                        },
                        {
                            title: "Submit Pair to /api/embedding",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            buttonText: "POST /api/embedding…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/embedding",
                            narrative:
                                "Flask validates both texts and invokes the cached MiniLM encoder.",
                            payload: `compute_similarity("A cat is sleeping on the couch", "The stormy rain caused severe traffic delays")`,
                            desc: "Reuses the warm in-memory <code>SentenceTransformer</code> weights.",
                        },
                        {
                            title: "Encode Divergent 384-D Coordinates",
                            layer: "SentenceTransformer",
                            uiState: "processing",
                            statusText: "Encoding pet sentence and weather/traffic sentence…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Opposite coordinate signs across dimensions",
                            narrative:
                                "Notice <code>v1[:5]</code> and <code>v2[:5]</code> now have uncorrelated signs and magnitudes across dimensions.",
                            payload: `v1[:5] = [ 0.0614, -0.0287,  0.0419,  0.0532, -0.0741]
v2[:5] = [-0.0192,  0.0745, -0.0518,  0.0114,  0.0623]`,
                            desc: "Unrelated topics map to nearly perpendicular directions (~90°) in high-dimensional space.",
                        },
                        {
                            title: "Dot Product Cancels Out Near Zero (0.0318)",
                            layer: "NumPy Linear Algebra",
                            uiState: "processing",
                            statusText: "Positive & negative dimension products cancel -> 0.0318…",
                            nodeStates: ["done", "done", "done", "warn", "idle"],
                            nodeSubs: { 3: "cos(θ) = 0.0318 (Low!)" },
                            meta: "θ ≈ 88.2° (orthogonal)",
                            narrative:
                                "Across 384 dimensions, positive and negative products cancel out, yielding a near-zero cosine similarity of <strong>0.0318</strong>.",
                            payload: `similarity = float(dot(v1, v2) / (norm(v1) * norm(v2)))
# -> 0.0318 (vs 0.8412 for Cat vs Kitten!)`,
                            desc: "This huge gap (<code>0.8412</code> vs <code>0.0318</code>) is how ChromaDB separates matching knowledge chunks from irrelevant ones.",
                        },
                        {
                            title: "Display Low Similarity & Vector Contrast",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · similarity = 0.0318",
                            narrative:
                                "Browser displays the near-zero score and contrasting vector previews.",
                            payload: `{ "similarity": 0.0318, "dimensions": 384 }`,
                            desc: "Confirms semantic embeddings reject off-topic sentences cleanly.",
                        },
                    ],
                },
                {
                    label: "Coding vs Debugging (High Domain Match)",
                    chipLabel: "Coding vs Debugging (High)",
                    fields: [
                        { label: "First Text (text1)", value: "Software engineers write code to solve business problems" },
                        { label: "Second Text (text2)", value: "Developers debug software and fix logic defects in programs" },
                    ],
                    metrics: [
                        { k: "Cosine Similarity", v: "0.7185 (Strong Match)" },
                        { k: "Domain Alignment", v: "Software Engineering" },
                        { k: "Vector Dimensions", v: "384 floats" },
                        { k: "Latency", v: "11 ms (Local CPU)" },
                    ],
                    output:
                        "📐 Cosine Similarity: 0.7185 (Dimension: 384) — Strong Technical Domain Match!\n\n• v1[:5]: [-0.0312, 0.0485, -0.0194, 0.0276, 0.0541]\n• v2[:5]: [-0.0268, 0.0521, -0.0149, 0.0318, 0.0479]",
                    steps: [
                        {
                            title: "Select Technical Domain Pair (Coding vs Debugging)",
                            layer: "Client UI",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Engineers/code vs Developers/debug",
                            narrative:
                                "User clicks <strong>Coding vs Debugging (High)</strong> to test technical vocabulary alignment.",
                            payload: `{
  "text1": "Software engineers write code to solve business problems",
  "text2": "Developers debug software and fix logic defects in programs"
}`,
                            desc: "Tests conceptual similarity across related engineering activities.",
                        },
                        {
                            title: "POST /api/embedding Request",
                            layer: "Flask Blueprint",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "POST /api/embedding",
                            narrative: "Flask validates and forwards both sentences.",
                            payload: `POST /api/embedding -> 2 technical sentences`,
                            desc: "Quota check and payload validation succeed.",
                        },
                        {
                            title: "MiniLM Encodes Software Engineering Semantics",
                            layer: "SentenceTransformer",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "384-D embeddings computed",
                            narrative:
                                "Pretrained contrastive weights place <code>engineers/write code</code> and <code>developers/debug programs</code> in the same neighborhood.",
                            payload: `v1[:5] = [-0.0312, 0.0485, -0.0194, 0.0276, 0.0541]
v2[:5] = [-0.0268, 0.0521, -0.0149, 0.0318, 0.0479]`,
                            desc: "Contrastive sentence training aligns related domain concepts.",
                        },
                        {
                            title: "Cosine Similarity Evaluates to 0.7185",
                            layer: "NumPy Linear Algebra",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "cos(θ) = 0.7185",
                            narrative:
                                "Cosine similarity scores <strong>0.7185</strong>—slightly lower than near-exact paraphrases (<code>0.8412</code>), far higher than unrelated text (<code>0.0318</code>).",
                            payload: `round(similarity, 4)  # -> 0.7185`,
                            desc: "Demonstrates nuanced continuous grading rather than binary keyword hits.",
                        },
                        {
                            title: "Render Technical Similarity Result",
                            layer: "JSON Response",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative: "UI renders the score and vector previews.",
                            payload: `{ "similarity": 0.7185, "dimensions": 384 }`,
                            desc: "Completed embedding comparison displayed.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/02_embedding.py",
            code: `from numpy import dot
from numpy.linalg import norm
from sentence_transformers import SentenceTransformer

# 1. Load compact 384-dimensional local embedding model once at startup
model = SentenceTransformer("all-MiniLM-L6-v2")

def compute_similarity(text1: str, text2: str) -> dict:
    # 2. Encode sentences into 384-D dense float32 vectors
    v1 = model.encode(text1)
    v2 = model.encode(text2)

    # 3. Cosine similarity = dot(v1, v2) / (||v1|| * ||v2||)
    similarity = float(dot(v1, v2) / (norm(v1) * norm(v2)))

    return {
        "similarity": round(similarity, 4),
        "dimensions": len(v1),
        "preview_text1": [round(float(x), 4) for x in v1[:5]],
        "preview_text2": [round(float(x), 4) for x in v2[:5]],
    }`,
            takeaways: [
                "<strong>Meaning Beyond Keywords:</strong> SentenceTransformers map synonyms and paraphrases (<em>cat/couch</em> vs <em>kitten/sofa</em>) to nearby 384-D vectors even with zero shared words.",
                "<strong>Startup Singleton Loading:</strong> Instantiating <code>SentenceTransformer('all-MiniLM-L6-v2')</code> once at module import keeps per-request CPU latency around ~10 ms.",
                "<strong>Cosine Similarity Normalization:</strong> Dividing <code>dot(v1, v2)</code> by <code>||v1|| * ||v2||</code> measures vector angle rather than raw magnitude, keeping scores comparable across short and long texts.",
            ],
        },
        {
            id: "rag",
            number: "03",
            title: "🔍 Vector RAG QA",
            concept:
                "Complete 4-stage RAG pipeline: Split (200/40) -> Ephemeral Chroma Vector Index (all-MiniLM-L6-v2) -> Top-3 Similarity Search -> Strictly Grounded GPT-4o-mini Generation.",
            endpoint: "POST /api/rag",
            explainerHref: "explanation/rag.html",
            actionLabel: "Answer via RAG",
            busyLabel: "Chunking -> Chroma Index -> Top-3 Retrieval -> GPT-4o-mini…",
            nodes: [
                { kind: "1. Split", name: "TextSplitter", sub: "size=200, overlap=40" },
                { kind: "2. Index", name: "Chroma.from_texts", sub: "384-D MiniLM vectors" },
                { kind: "3. Retrieve", name: "similarity_search", sub: "Top-3 chunks + cleanup" },
                { kind: "4. Augment", name: "Grounded Prompt", sub: "ONLY use {context}" },
                { kind: "5. Generate", name: "ChatOpenAI (temp=0)", sub: "Answer + sources[]" },
            ],
            scenarios: [
                {
                    label: "Return Window (30 Days)",
                    chipLabel: "Return Window",
                    fields: [
                        {
                            label: "Reference Knowledge Paragraph",
                            value:
                                "TechToday Return Policy: Customers may return any eligible product within 30 days of the purchase date. All returned merchandise must be unworn, undamaged, and in its original packaging with all tags attached. Refunds are processed back to the original payment method within 5 to 7 business days after inspection. Standard shipping fees are non-refundable unless the return is due to our fulfillment error. International orders and clearance items marked as final sale cannot be returned or exchanged.",
                        },
                        { label: "User Question", value: "How long do I have to return something?" },
                    ],
                    metrics: [
                        { k: "Indexed Chunks", v: "4 chunks (200/40)" },
                        { k: "Retrieved Top-k", v: "k = 3 chunks" },
                        { k: "LLM Temperature", v: "0 (Deterministic)" },
                        { k: "Collection Hygiene", v: "delete_collection()" },
                    ],
                    output:
                        "🔍 Grounded Answer:\nCustomers may return any eligible product within 30 days of the purchase date (merchandise must be unworn, undamaged, and in original packaging with all tags attached).\n\n📄 Top Retrieved Chroma Chunks (sources):\n1. \"TechToday Return Policy: Customers may return any eligible product within 30 days of the purchase date. All returned merchandise must be unworn, undamaged, and in its original packaging...\"\n2. \"International orders and clearance items marked as final sale cannot be returned or exchanged.\"",
                    steps: [
                        {
                            title: "Chunk Policy Paragraph into 200-Char Windows",
                            layer: "Stage 1 · Split",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "502-char policy -> 4 overlapping chunks",
                            narrative:
                                "User asks <code>How long do I have to return something?</code> against the TechToday Return Policy. Step 1 splits the 502-char policy into 4 chunks (<code>chunk_size=200, chunk_overlap=40</code>).",
                            payload: `splitter = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=40)
chunks = splitter.split_text(paragraph)
# len(chunks) == 4
# chunks[0] = "TechToday Return Policy: Customers may return any eligible product within 30 days of the purchase date. All returned merchandise must be unworn..."`,
                            desc: "Splitting isolates individual policy clauses (return window, refund timing, shipping fees, final-sale exclusions).",
                        },
                        {
                            title: "Embed & Index Chunks in Ephemeral Chroma Store",
                            layer: "Stage 2 · Index",
                            uiState: "submitting",
                            buttonText: "Indexing in Chroma…",
                            statusText: "Embedding 4 chunks with all-MiniLM-L6-v2 into Chroma…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Chroma.from_texts(chunks, embedder)",
                            narrative:
                                "<code>Chroma.from_texts(chunks, embedder)</code> encodes all 4 chunks locally with <code>HuggingFaceEmbeddings('all-MiniLM-L6-v2')</code> and stores them in an in-memory HNSW vector index.",
                            payload: `embedder = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
db = Chroma.from_texts(chunks, embedder)
# Indexed 4 vectors x 384 float32 dimensions in memory`,
                            desc: "Local HuggingFace embeddings keep the indexing step fast and free of per-token embedding API charges.",
                        },
                        {
                            title: "Retrieve Top-3 Matching Chunks & Clean Up Collection",
                            layer: "Stage 3 · Retrieve",
                            uiState: "processing",
                            statusText: "Querying db.similarity_search(question, k=3)…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Top hit: 'within 30 days of the purchase date'",
                            narrative:
                                "<code>db.similarity_search(question, k=3)</code> embeds the question, finds the 3 closest chunks, joins them into <code>context</code>, and immediately calls <code>db.delete_collection()</code> so requests never leak state!",
                            payload: `k = min(3, len(chunks))  # -> 3
relevant_chunks = [doc.page_content for doc in db.similarity_search(question, k=k)]
# Hit #1: "TechToday Return Policy: Customers may return any eligible product within 30 days..."
db.delete_collection()  # Crucial per-request cleanup!`,
                            desc: "Calling <code>db.delete_collection()</code> prevents stale chunks from an earlier user's paragraph from polluting subsequent requests.",
                        },
                        {
                            title: "Inject Context into Strictly Grounded Prompt",
                            layer: "Stage 4 · Augment",
                            uiState: "processing",
                            statusText: "Formatting anti-hallucination RAG prompt…",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Guardrail: 'Answer using ONLY the context below'",
                            narrative:
                                "The prompt explicitly forbids outside knowledge: if the retrieved context doesn't hold the answer, the model must say <code>I couldn't find that in the provided paragraph.</code>",
                            payload: `Answer the question using ONLY the context below. If the context doesn't contain
the answer, say "I couldn't find that in the provided paragraph."
Be concise and quote facts directly.

Context:
TechToday Return Policy: Customers may return any eligible product within 30 days...

Question: How long do I have to return something?`,
                            desc: "Explicit refusal instructions + retrieved facts form the core defense against LLM hallucination.",
                        },
                        {
                            title: "Generate Deterministic Answer (temperature=0) & Cite Sources",
                            layer: "Stage 5 · Generate",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK · answer + sources[]",
                            narrative:
                                "<code>(prompt | ChatOpenAI(temperature=0)).invoke()</code> quotes the exact 30-day window and returns both <code>answer</code> and <code>sources</code> to the UI.",
                            payload: `{
  "answer": "Customers may return any eligible product within 30 days of the purchase date (merchandise must be unworn, undamaged, and in original packaging with all tags attached).",
  "sources": ["TechToday Return Policy: Customers may return any eligible product within 30 days..."]
}`,
                            desc: "Returning <code>sources</code> alongside <code>answer</code> lets users audit every claim against the retrieved text.",
                        },
                    ],
                },
                {
                    label: "Refund Timing (5–7 Business Days)",
                    chipLabel: "Refund Timing",
                    fields: [
                        {
                            label: "Reference Knowledge Paragraph",
                            value:
                                "TechToday Return Policy: Customers may return any eligible product within 30 days of the purchase date. All returned merchandise must be unworn, undamaged, and in its original packaging with all tags attached. Refunds are processed back to the original payment method within 5 to 7 business days after inspection. Standard shipping fees are non-refundable unless the return is due to our fulfillment error. International orders and clearance items marked as final sale cannot be returned or exchanged.",
                        },
                        { label: "User Question", value: "When will I receive my refund after inspection?" },
                    ],
                    metrics: [
                        { k: "Top Hit Clause", v: "Chunk #2 (Refunds)" },
                        { k: "Retrieved Top-k", v: "k = 3 chunks" },
                        { k: "LLM Temperature", v: "0 (Deterministic)" },
                        { k: "Latency", v: "640 ms" },
                    ],
                    output:
                        "🔍 Grounded Answer:\nRefunds are processed back to the original payment method within 5 to 7 business days after inspection.\n\n📄 Top Retrieved Chroma Chunk:\n1. \"Refunds are processed back to the original payment method within 5 to 7 business days after inspection. Standard shipping fees are non-refundable...\"",
                    steps: [
                        {
                            title: "Select Refund Timing Question",
                            layer: "Stage 1 · Split",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Question targets middle policy clause",
                            narrative:
                                "User clicks <strong>Refund Timing</strong> (<code>When will I receive my refund after inspection?</code>) while keeping the same policy paragraph.",
                            payload: `{ "question": "When will I receive my refund after inspection?" }`,
                            desc: "Splitter breaks the paragraph into the same 4 overlapping 200-char chunks.",
                        },
                        {
                            title: "Build Ephemeral Chroma Vector Store",
                            layer: "Stage 2 · Index",
                            uiState: "submitting",
                            buttonText: "Indexing chunks…",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "4 x 384-D vectors",
                            narrative:
                                "Chroma embeds all 4 chunks into a clean in-memory collection.",
                            payload: `db = Chroma.from_texts(chunks, embedder)`,
                            desc: "Fresh per-request collection guarantees isolation.",
                        },
                        {
                            title: "Vector Search Ranks Chunk #2 First",
                            layer: "Stage 3 · Retrieve",
                            uiState: "processing",
                            statusText: "Ranking refund clause at #1 via cosine similarity…",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Chunk #2 ranked highest",
                            narrative:
                                "Vector similarity ranks the refund-processing chunk #1 ahead of the 30-day return-window chunk, then deletes the ephemeral collection.",
                            payload: `relevant_chunks[0] = "Refunds are processed back to the original payment method within 5 to 7 business days after inspection..."`,
                            desc: "Semantic ranking surfaces the exact clause matching the question's intent.",
                        },
                        {
                            title: "Augment Prompt with Retrieved Context",
                            layer: "Stage 4 · Augment",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Context + Question bound",
                            narrative:
                                "Top-3 chunks are concatenated with <code>\\n\\n</code> and bound to <code>{context}</code>.",
                            payload: `context = "\\n\\n".join(relevant_chunks)`,
                            desc: "Prompt restricts the LLM strictly to the retrieved policy text.",
                        },
                        {
                            title: "Synthesize Exact 5–7 Business Days Answer",
                            layer: "Stage 5 · Generate",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "<code>gpt-4o-mini</code> quotes <code>within 5 to 7 business days after inspection</code> directly from Chunk #2.",
                            payload: `{
  "answer": "Refunds are processed back to the original payment method within 5 to 7 business days after inspection."
}`,
                            desc: "Zero guesswork—facts quoted verbatim from the retrieved chunk.",
                        },
                    ],
                },
                {
                    label: "Clearance Policy (Exclusion Check)",
                    chipLabel: "Clearance Policy",
                    fields: [
                        {
                            label: "Reference Knowledge Paragraph",
                            value:
                                "TechToday Return Policy: Customers may return any eligible product within 30 days of the purchase date. All returned merchandise must be unworn, undamaged, and in its original packaging with all tags attached. Refunds are processed back to the original payment method within 5 to 7 business days after inspection. Standard shipping fees are non-refundable unless the return is due to our fulfillment error. International orders and clearance items marked as final sale cannot be returned or exchanged.",
                        },
                        { label: "User Question", value: "Can clearance items be returned?" },
                    ],
                    metrics: [
                        { k: "Top Hit Clause", v: "Chunk #4 (Exclusions)" },
                        { k: "Retrieved Top-k", v: "k = 3 chunks" },
                        { k: "Policy Ruling", v: "Final sale — No returns" },
                        { k: "Latency", v: "610 ms" },
                    ],
                    output:
                        "🔍 Grounded Answer:\nNo. Clearance items marked as final sale (along with international orders) cannot be returned or exchanged.\n\n📄 Top Retrieved Chroma Chunk:\n1. \"International orders and clearance items marked as final sale cannot be returned or exchanged.\"",
                    steps: [
                        {
                            title: "Select Clearance Policy Question",
                            layer: "Stage 1 · Split",
                            uiState: "input",
                            nodeStates: ["active", "idle", "idle", "idle", "idle"],
                            meta: "Targets final sentence of paragraph",
                            narrative:
                                "User clicks <strong>Clearance Policy</strong> (<code>Can clearance items be returned?</code>) to test retrieval of exception clauses at the end of a document.",
                            payload: `{ "question": "Can clearance items be returned?" }`,
                            desc: "Exception rules at the tail of policy documents are critical not to miss.",
                        },
                        {
                            title: "Index Paragraph Chunks in Chroma",
                            layer: "Stage 2 · Index",
                            uiState: "submitting",
                            nodeStates: ["done", "active", "idle", "idle", "idle"],
                            meta: "Chroma.from_texts()",
                            narrative: "All 4 chunks are embedded into Chroma.",
                            payload: `chunks[3] = "...International orders and clearance items marked as final sale cannot be returned or exchanged."`,
                            desc: "Tail chunk preserves the complete final-sale exclusion sentence.",
                        },
                        {
                            title: "Similarity Search Surfaces Tail Exclusion Chunk",
                            layer: "Stage 3 · Retrieve",
                            uiState: "processing",
                            nodeStates: ["done", "done", "active", "idle", "idle"],
                            meta: "Chunk #4 ranked #1",
                            narrative:
                                "Chroma matches <em>'clearance items be returned'</em> directly to Chunk #4 and cleans up the collection.",
                            payload: `relevant_chunks[0] = "International orders and clearance items marked as final sale cannot be returned or exchanged."`,
                            desc: "Top-3 retrieval brings both the exclusion rule and general eligibility rule into context.",
                        },
                        {
                            title: "Build Grounded Prompt",
                            layer: "Stage 4 · Augment",
                            uiState: "processing",
                            nodeStates: ["done", "done", "done", "active", "idle"],
                            meta: "Prompt formatted",
                            narrative: "Prompt combines the retrieved exclusion clause with the user's yes/no question.",
                            payload: `Question: Can clearance items be returned?`,
                            desc: "LLM sees the explicit exception alongside the general 30-day rule.",
                        },
                        {
                            title: "Return Accurate Exclusion Ruling",
                            layer: "Stage 5 · Generate",
                            uiState: "complete",
                            nodeStates: ["done", "done", "done", "done", "done"],
                            meta: "HTTP 200 OK",
                            narrative:
                                "The model answers clearly that clearance items marked as final sale cannot be returned or exchanged.",
                            payload: `{
  "answer": "No. Clearance items marked as final sale (along with international orders) cannot be returned or exchanged."
}`,
                            desc: "Grounded answer + source citation rendered in UI.",
                        },
                    ],
                },
            ],
            codeFile: "src/python/03_rag.py",
            code: `embedder = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
prompt = ChatPromptTemplate.from_template("""
Answer the question using ONLY the context below. If the context doesn't contain
the answer, say "I couldn't find that in the provided paragraph."
Be concise and quote facts directly.

Context:
{context}

Question: {question}
""")

def answer_rag(paragraph: str, question: str) -> dict:
    # 1. Split -> 2. Embed & Index -> 3. Retrieve Top-k -> 4. Cleanup -> 5. Generate
    chunks = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=40).split_text(paragraph)
    db = Chroma.from_texts(chunks, embedder)
    relevant_chunks = [d.page_content for d in db.similarity_search(question, k=min(3, len(chunks)))]
    db.delete_collection()

    model = ChatOpenAI(model="gpt-4o-mini", temperature=0)
    answer = (prompt | model).invoke({"context": "\\n\\n".join(relevant_chunks), "question": question}).content
    return {"answer": answer.strip(), "sources": relevant_chunks}`,
            takeaways: [
                "<strong>4-Stage RAG Blueprint:</strong> Every production RAG system follows <em>Chunk &rarr; Embed/Index &rarr; Top-k Retrieve &rarr; Grounded Generate</em>.",
                "<strong>Ephemeral Collection Hygiene:</strong> Calling <code>db.delete_collection()</code> after retrieval prevents cross-request data leaks when using in-memory Chroma stores.",
                "<strong>Temperature=0 + Explicit Refusal Rule:</strong> Combining <code>temperature=0</code> with <em>'Answer using ONLY the context below'</em> eliminates creative fabrication.",
            ],
        },
    ],
};
