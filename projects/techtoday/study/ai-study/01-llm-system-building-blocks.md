<!--
Source: 01-llm-system-building-blocks.html
Title: 01. LLM System Building Blocks | AI Study | TechToday
Description: Stateless LLM calls, rules vs. ML, embeddings, prompt roles, ASTs, temperature, minimal RAG, and fine-tuning.
-->

# 01. LLM System Building Blocks

A fast, conceptual revision guide for `01-llm-system-building-blocks`. Focused on mental models, *why* each building block exists, how the pieces fit together, and key trade-offs — without boilerplate code clutter. Refer to the linked Python files when you want to see exact syntax.

## Table of Contents

1. [Shared Setup & Secret Hygiene](#1-shared-setup-secret-hygiene)
2. [Stateless LLM Calls & Probabilistic Thinking](#2-stateless-llm-calls-probabilistic-thinking)
3. [Rules vs. Machine Learning](#3-rules-vs-machine-learning)
4. [Text Embeddings & Semantic Space](#4-text-embeddings-semantic-space)
5. [Prompt Roles & Structured Output](#5-prompt-roles-structured-output)
6. [Abstract Syntax Trees (ASTs) for Code](#6-abstract-syntax-trees-asts-for-code)
7. [Temperature & Sampling Control](#7-temperature-sampling-control)
8. [Minimal RAG Pipeline](#8-minimal-rag-pipeline)
9. [Fine-Tuning & Choosing the Right Customization Lever](#9-fine-tuning-choosing-the-right-customization-lever)
10. [How All Building Blocks Connect](#10-how-all-building-blocks-connect)
11. [Quick Self-Check Questions](#11-quick-self-check-questions)
---

<a id="1-shared-setup-secret-hygiene"></a>

## 1. Shared Setup & Secret Hygiene

**Reference files:** `_common.py`, `requirements.txt`

### Concept

Every API-backed AI system relies on two things that should never be hardcoded across scripts: **credentials** (API keys) and **model selection** (which chat or embedding model to call). Centralizing both in a `.env` file loaded into environment variables keeps secrets out of version control and lets you swap models globally without touching application logic.

### Key Mental Models

1. **Secrets belong in the environment, not in code**: SDK clients like `OpenAI()` automatically read `OPENAI_API_KEY` from `os.environ`. Keeping keys in an untracked `.env` file prevents accidental leaks when pushing to Git.
2. **Chat models and embedding models are separate architectures**: A chat model (`MODEL`) generates text, while an embedding model (`EMBEDDING_MODEL`) converts text into numeric vectors. They use different endpoints, have different pricing, and are configured independently.
3. **Minimal dependency footprint**: The core building blocks need only an LLM SDK (`openai`), vector math (`numpy`), environment loading (`python-dotenv`), and a classic ML library (`scikit-learn`) for the offline learning comparison.

---

### Code Reference

** Common** (`llm-system-building-blocks-code/_common.py`)

```python
"""Shared setup for the chapter's examples: load .env and pick the model."""
import os

from dotenv import load_dotenv
from openai import OpenAI

# Load secrets and model overrides from a local .env file into os.environ.
# Keeping configuration in .env avoids hard-coding API keys in source files.
load_dotenv()

# Centralize model names so switching chat or embedding models across every
# script in the chapter requires changing only one environment variable.
# The chapter uses gpt-6.1-terra; set OPENAI_MODEL in .env to use another chat model.
MODEL = os.getenv("OPENAI_MODEL", "gpt-6.1-terra")
EMBEDDING_MODEL = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")


def get_client() -> OpenAI:
    # Factory helper: returns a fresh OpenAI client configured from OPENAI_API_KEY.
    # Using a function defers client creation until a script actually calls the API,
    # so importing _common.py won't fail before .env is inspected or in offline tests.
    return OpenAI()  # reads OPENAI_API_KEY from the environment
```

**Usage & Sample Output:**

```text
>>> from _common import MODEL, EMBEDDING_MODEL, get_client
>>> print(MODEL, EMBEDDING_MODEL)
gpt-6.1-terra text-embedding-3-small
>>> client = get_client()
>>> type(client).__name__
'OpenAI'
```

---

<a id="2-stateless-llm-calls-probabilistic-thinking"></a>

## 2. Stateless LLM Calls & Probabilistic Thinking

**Reference file:** `01_first_llm_call.py` *(requires API key)*

### Concept

Traditional software is **deterministic**: the same input always produces the exact same output. Working with an LLM shifts you to **probabilistic** computing: the model predicts likely continuations rather than executing rigid logic, so the output is *probably right* and wording may vary from run to run.

At the protocol level, calling an LLM is just a **stateless HTTP request**. You send a `model` name and an ordered list of `messages` (each tagged with a `role` and `content`), and the API returns a structured response containing one or more candidate completions (`choices`).

### Key Mental Models

1. **Stateless by default**: The API has zero memory of previous requests. Multi-turn chat is an illusion maintained by your application — on every turn, you must send the relevant conversation history back inside `messages`.
2. **Messages as a conversation transcript**: Even a single-turn prompt is sent as a list (`messages=[{"role": "user", "content": "..."}]`) because modern chat models are trained to continue structured dialogues, not isolated strings.
3. **Why responses contain `choices`**: An API call can request multiple candidate completions for the same prompt (`n > 1`), so the response wraps replies in a list where `choices[0]` is the primary answer.

<!-- diagram:m01-d1 -->
**Figure 1: Stateless Chat Completions Protocol & Sampling — LLM PROTOCOL**

*Every Chat Completions call is a stateless HTTP request: your client supplies the full role-tagged message history, the model computes a next-token probability distribution scaled by temperature, and multi-turn memory exists only because your app appends and resends prior replies.*

```mermaid
flowchart LR
    S0["Message Array: • system: rules/schema · • user: current task"]
    S1["Stateless LLM API: • Zero session state · • Tokenize messages"]
    S2["Token Sampler: • T=0 greedy & steady · • T=0.5 balanced chat"]
    S3["Completion Reply: • choices[0].message · • Text or JSON string"]
    S0 -->|"HTTP POST"| S1
    S1 -->|"logits"| S2
    S2 -->|"sample"| S3
    S3 -.->|"Multi-turn: append reply & resend messages[]"| S0
```
<!-- /diagram:m01-d1 -->

---

### Code Reference

**01 First Llm Call** (`llm-system-building-blocks-code/01_first_llm_call.py`)

```python
"""Worked example: your first LLM call. Send one prompt and print the answer."""
from _common import MODEL, get_client

client = get_client()

# The Chat Completions API is stateless: every call sends a list of role-tagged
# messages (system, user, assistant). Here a single "user" message carries the task.
reply = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Write a 5-word tagline for a chai shop."}],
)
# -> ChatCompletion(choices=[
#      Choice(message=ChatCompletionMessage(
#        role='assistant', content='Warmth steeped in every cup.'
#      ))
#    ])

# `choices` holds candidate completions (1 by default, controlled by `n`).
# Index [0] selects the primary completion and `.message.content` extracts its text.
print(reply.choices[0].message.content)
```

**Sample Output:**

```text
$ python 01_first_llm_call.py
Warmth steeped in every cup.
```

---

<a id="3-rules-vs-machine-learning"></a>

## 3. Rules vs. Machine Learning

**Reference file:** `02_rules_vs_learning.py` *(runs offline — no API key needed)*

### Concept

Traditional programming and machine learning solve problems from opposite directions:

1. **Rule-based programming**: `Input Data + Human-Written Rules → Output`. Works great when rules are crisp and finite (tax brackets, validation schemas), but breaks down on messy human language.
2. **Supervised machine learning**: `Input Data + Labelled Examples → Learned Patterns (Model)`. Instead of hand-coding every variation, you show the model labelled examples (e.g., `"spam"` vs. `"not spam"`) and let it learn statistical patterns that generalize to unseen inputs.

### How the Spam Example Illustrates the Shift

1. **Why rules fail**: A rule checking `"lottery" in email` immediately misses `"You won a l0ttery!!"`. Patching every typo or leetspeak variant (`l0ttery`, `m0ney`, `fr33`) turns into an endless game of whack-a-mole.
2. **Turning text into numbers (Feature Extraction)**: ML models only operate on numbers. Using character n-grams (overlapping 2–4 character slices within word boundaries), the model breaks words into sub-word chunks. Even if `"l0ttery"` never appeared in training, it shares chunks like `"tter"`, `"tery"`, and `"won"` with known spam examples.
3. **Probabilistic classification**: A classifier (Naive Bayes here) weighs the observed feature counts to compute whether the input is more likely `"spam"` or `"not spam"`.
4. **Two distinct lifecycle phases**:
   1. **Training (`fit`)**: Feed labelled examples so the model learns feature weights.
   2. **Inference (`predict`)**: Feed brand-new, unseen input to the trained model to get a prediction.
5. **Connection to LLMs**: LLMs are the massive, general-purpose evolution of this exact paradigm — trained on vast corpora to learn deep statistical representations of language rather than hand-coded grammar rules.

---

### Code Reference

**02 Rules Vs Learning** (`llm-system-building-blocks-code/02_rules_vs_learning.py`)

```python
"""Worked example: rules vs learning (the heart of ML). Runs offline.

The chapter shows the ML side as pseudo-code (model.fit / model.predict);
here it is made runnable with a tiny scikit-learn classifier.
"""
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

# Old way: you write the rules.
# Brittle because exact substring checks break on minor spelling tricks ("l0ttery").
def is_spam(email):
    if "lottery" in email: return True
    if "free money" in email: return True
    return False

print("Rule-based:", is_spam("You won a l0ttery!!"), "<- spammers write 'l0ttery', the rule fails")

# ML way: the model learns statistical patterns from labelled examples
# (the chapter imagines 1 million examples; a handful is enough to see the idea).
emails = [
    "You won a lottery", "Claim your free m0ney now", "Win a fr33 prize today",
    "Congratulations, you are a lottery winner", "Cheap pr1ze, click now",
    "Meeting moved to 3pm", "Lunch tomorrow?", "Please review the attached report",
    "Your invoice for October", "Team standup notes",
]

# Parallel ground-truth labels aligned 1-to-1 with `emails`: 5 spam, then 5 not spam.
labels = ["spam"] * 5 + ["not spam"] * 5

# Pipeline chains feature extraction -> classifier so training and prediction apply
# the exact same text preprocessing:
# - analyzer="char_wb" with ngram_range=(2, 4) splits words into 2–4 character
#   substrings inside word boundaries, so "l0ttery" still shares n-grams like "tter"
#   and "tery" with "lottery", plus "You won" tokens.
# - MultinomialNB computes class probabilities from those n-gram counts.
model = make_pipeline(CountVectorizer(analyzer="char_wb", ngram_range=(2, 4)), MultinomialNB())

# Learn n-gram weights for each class directly from the labelled data.
model.fit(emails, labels)
# -> CountVectorizer builds a (10, ~310) matrix of 2-4 char n-grams (e.g. ' won',
#    'tter', 'tery'); MultinomialNB learns spam vs. not-spam log-probabilities.

# Predict on an unseen obfuscated message; `[0]` unwraps the single-item array.
print("Learned:   ", model.predict(["You won a l0ttery!!"])[0], "<- it learned the pattern itself")
# -> model.predict(...) returns array(['spam'], dtype='<U8'); [0] -> 'spam'
```

**Sample Output:**

```text
$ python 02_rules_vs_learning.py
Rule-based: False <- spammers write 'l0ttery', the rule fails
Learned:    spam <- it learned the pattern itself
```

---

<a id="4-text-embeddings-semantic-space"></a>

## 4. Text Embeddings & Semantic Space

**Reference file:** `03_embeddings.py` *(requires API key)*

### Concept

Keyword search only matches exact characters — it has no idea that `"How do I reset my UPI PIN?"` and `"I forgot my UPI passcode"` mean almost the same thing. **Embeddings** solve this by mapping text into a dense vector of floating-point numbers (e.g., 1,536 numbers for `text-embedding-3-small`) that encodes **semantic meaning**.

### Key Mental Models

1. **Meaning becomes geometry**: In embedding space, texts with similar meaning point in nearly the same direction, regardless of exact wording. Measuring "how similar are two texts?" becomes a fast mathematical operation (dot product or cosine similarity).
2. **Fixed dimensionality regardless of length**: Whether the input is 3 words or 3 paragraphs, the embedding model compresses it into a vector of the exact same length (e.g., 1,536 floats).
3. **Batching for efficiency**: Embedding APIs accept either a single string or a list of strings in one call, which is essential when indexing many documents.
4. **The Model Consistency Rule (Critical Pitfall)**: You must always compare vectors generated by the **exact same embedding model**. Vectors from two different models live in completely incompatible coordinate systems — comparing them produces meaningless scores.

---

### Code Reference

**03 Embeddings** (`llm-system-building-blocks-code/03_embeddings.py`)

```python
"""Worked example: getting a real embedding (a list of numbers that captures meaning)."""
from _common import EMBEDDING_MODEL, get_client

client = get_client()

# Call the embeddings endpoint to map the input text into a dense floating-point
# vector. Semantically similar sentences land close together in this vector space,
# enabling semantic search and RAG retrieval.
emb = client.embeddings.create(
    model=EMBEDDING_MODEL,
    input="How do I reset my UPI PIN?",
)
# -> CreateEmbeddingResponse(data=[
#      Embedding(index=0, embedding=[-0.0184231, 0.0319402, ...])
#    ])

# `emb.data` matches the order of inputs; index [0] retrieves the vector for our string.
vector = emb.data[0].embedding
# -> list[float] of length 1536: [-0.0184231, 0.0319402, -0.0048715, 0.0251094, ...]
print(len(vector))      # dimensionality of the vector (1536 for text-embedding-3-small)
print(vector[:5])       # preview the first five normalized float coordinates
```

**Sample Output:**

```text
$ python 03_embeddings.py
1536
[-0.0184231, 0.0319402, -0.0048715, 0.0251094, -0.0412867]
```

---

<a id="5-prompt-roles-structured-output"></a>

## 5. Prompt Roles & Structured Output

**Reference file:** `04_prompt_roles_json.py` *(requires API key)*

### Concept

Production LLM systems rarely send a single bare question. They separate **developer instructions** (`system` role) from **end-user input** (`user` role) and constrain the reply into a machine-readable format (like JSON) so downstream software can parse and act on it reliably.

### The Four Core Elements of a Strong Prompt

1. **Persona** *(in `system`)*: Defines who the model is (e.g., *"a friendly personal-finance teacher"*). Shapes tone, vocabulary, and depth.
2. **Context & Guardrails** *(in `system`)*: Sets audience background and boundaries (e.g., *"first salary; suggest only safe options"*), preventing off-policy or risky advice.
3. **Output Format** *(in `system`)*: Specifies the exact structure expected (e.g., JSON with `summary` and 3 `tips`), turning free-form prose into structured data your app can consume.
4. **User Instruction** *(in `user`)*: The dynamic, per-request task that changes for every user query.

### Key Trade-offs & Pitfalls

1. **Separation of authority**: Keeping rules in `system` and raw input in `user` makes prompts cleaner to maintain and harder for casual user input to override instructions.
2. **Prompted JSON is not a guarantee**: Asking *"Reply ONLY as JSON"* works for demos, but models may still wrap output in markdown code fences (` ```json `) or add commentary. In production, always pair it with API-native **Structured Outputs** (`response_format`) and schema validation (e.g., Pydantic).

---

### Code Reference

**04 Prompt Roles Json** (`llm-system-building-blocks-code/04_prompt_roles_json.py`)

```python
"""Worked example: system vs user messages, with the reply forced into a JSON shape."""
from _common import MODEL, get_client

client = get_client()

# Separating `system` (persistent rules, persona, output contract) from `user`
# (the specific request) makes instructions easier to reuse and harder for user
# input to override. Implicit string concatenation keeps the system prompt readable.
reply = client.chat.completions.create(
    model=MODEL,
    messages=[
        {"role": "system",
         "content":
            "You are a friendly personal-finance teacher. " # persona: sets tone & expertise
            "The user just got their first salary; suggest only safe options. " # context & guardrails
            "Reply ONLY as JSON: {\"summary\": str, \"tips\": [3 strings]}" # output schema for downstream code
        },
        {"role": "user",
         "content":
            "Explain compound interest with a ₹5,000 monthly SIP example." # concrete task
        },
    ],
)
# -> reply.choices[0].message.content is a JSON str:
#    '{"summary": "Compound interest means ...", "tips": ["Build a 3-6 month ...", ...]}'

# The model returns a raw JSON string that downstream code can parse with json.loads().
print(reply.choices[0].message.content)
```

**Sample Output:**

```text
$ python 04_prompt_roles_json.py
{
  "summary": "Compound interest means your returns earn their own returns over time. Investing ₹5,000/month in a steady index-fund SIP at an illustrative 10% annual return for 10 years puts in ₹6,00,000 of your money and can grow to roughly ₹10,24,000.",
  "tips": [
    "Build a 3–6 month emergency fund in a liquid fund or sweep-in FD before increasing SIP amounts.",
    "Automate your ₹5,000 SIP right after salary credit so you invest consistently without timing the market.",
    "Stick to low-cost broad-market index funds or PPF/EPF rather than speculative tips when starting out."
  ]
}
```

---

<a id="6-abstract-syntax-trees-asts-for-code"></a>

## 6. Abstract Syntax Trees (ASTs) for Code

**Reference file:** `05_ast_explorer.py` *(runs offline — no API key needed)*

### Concept

Source code is not flat prose — it has strict hierarchical grammar. An **Abstract Syntax Tree (AST)** is a tree representation of code's structure (modules, classes, functions, loops, expressions) parsed directly from source text **without executing it**. Each node carries metadata such as its symbol name and exact start/end line numbers.

### Why ASTs Matter in LLM Systems

1. **Structure-aware code chunking**: Naive chunking (splitting every 500 characters or 50 lines) slices functions in half, separating a function's signature from its logic and ruining retrieval quality. Walking an AST lets you chunk cleanly along whole `ClassDef` and `FunctionDef` boundaries.
2. **Accurate retrieval and citations**: Because AST nodes preserve exact symbol names (`Cart`, `add`, `total`) and line ranges (`lineno` to `end_lineno`), coding agents and code-RAG systems can retrieve complete implementations and cite exact file locations.
3. **Safe static analysis**: Parsing into an AST inspects untrusted code safely without running it.

---

### Code Reference

**05 Ast Explorer** (`llm-system-building-blocks-code/05_ast_explorer.py`)

```python
"""Worked example: see a real AST with Python's built-in ast module. Runs offline."""
import ast

# AST (Abstract Syntax Tree) exploration example:
# Coding agents and code-chunking RAG pipelines parse source into an AST so they
# can locate exact class/function boundaries instead of splitting text blindly.

code = """
class Cart:
    def add(self, item):
        self.items.append(item)

    def total(self):
        return sum(i.price for i in self.items)
"""

# Parse raw source text into a structured syntax tree without executing any code.
tree = ast.parse(code)
# -> Module(body=[
#      ClassDef(name='Cart', lineno=2, end_lineno=7, body=[
#        FunctionDef(name='add', lineno=3, end_lineno=4, ...),
#        FunctionDef(name='total', lineno=6, end_lineno=7, ...)
#      ])
#    ])

# Walk every node in the tree and filter for class/function definitions,
# printing each symbol's exact start and end line numbers.
for node in ast.walk(tree):
    # -> yields every AST node (Module, ClassDef, FunctionDef, Call, Attribute, ...)
    if isinstance(node, (ast.ClassDef, ast.FunctionDef)):
        # -> matches: (Cart, lines 2..7), (add, lines 3..4), (total, lines 6..7)
        print(type(node).__name__, node.name,
              "lines", node.lineno, "to", node.end_lineno)
```

**Sample Output:**

```text
$ python 05_ast_explorer.py
ClassDef Cart lines 2 to 7
FunctionDef add lines 3 to 4
FunctionDef total lines 6 to 7
```

---

<a id="7-temperature-sampling-control"></a>

## 7. Temperature & Sampling Control

**Reference file:** `06_temperature.py` *(requires API key)*

### Concept

When generating text, an LLM does not pick a single predetermined word. At every step, it computes a **probability distribution** over its entire vocabulary for the next token. The **`temperature`** parameter rescales that distribution before sampling, giving you a direct dial between **consistency** and **creativity**.

### The Three Practical Regimes

1. **Low / Zero (`temperature = 0` — Greedy & Repeatable)**:
   1. Sharpens the distribution so the model almost always selects the highest-probability token.
   2. Running the same prompt repeatedly produces nearly identical outputs.
   3. **Best for**: JSON extraction, classification, RAG factual Q&A, code generation, and testable pipelines.
2. **Medium (`temperature ≈ 0.5` — Balanced)**:
   1. Allows mild phrasing variety while staying coherent and on-topic.
   2. **Best for**: General chat assistants, summarization, and customer support.
3. **High (`temperature = 1.0+` — Creative & Varied)**:
   1. Flattens the distribution so lower-probability tokens have a real chance of being chosen.
   2. Running the same prompt repeatedly yields diverse ideas (and if pushed too high, incoherent drift).
   3. **Best for**: Brainstorming, marketing taglines, and creative writing.

### Important Nuance

1. **`temperature = 0` is *nearly* deterministic, not mathematically guaranteed**: Floating-point GPU batching and server-side routing can still produce occasional minor differences across calls.
2. **Reasoning models**: Some newer reasoning models ignore custom temperature settings entirely.

---

### Code Reference

**06 Temperature** (`llm-system-building-blocks-code/06_temperature.py`)

```python
"""Worked example: same prompt, two temperatures (0 = repeatable, 1.0 = varied)."""
from _common import MODEL, get_client

client = get_client()

# Temperature scales the token probability distribution before sampling:
# - 0.0: greedy/deterministic (best for extraction, classification, JSON, code)
# - 0.5: balanced slight variation
# - 1.0: flatter distribution, higher creativity and diversity across runs
for t in [0, 0.5, 1.0]:
    # Run the exact same prompt 3 times per temperature to observe output spread.
    for run in range(3):
        r = client.chat.completions.create(model=MODEL, temperature=t,
              messages=[{"role": "user", "content": "Name a monsoon snack in 2 words."}])
        print(t, r.choices[0].message.content)
```

**Sample Output:**

```text
$ python 06_temperature.py
0 Onion pakoras
0 Onion pakoras
0 Onion pakoras
0.5 Hot pakoras
0.5 Roasted bhutta
0.5 Hot pakoras
1.0 Spicy samosas
1.0 Masala bhutta
1.0 Crispy vadas
```

---

<a id="8-minimal-rag-pipeline"></a>

## 8. Minimal RAG Pipeline

**Reference file:** `07_minimal_rag.py` *(requires API key)*

### Concept

Base LLMs have two fundamental blind spots: their training data has a **knowledge cutoff** (stale facts) and they have **zero access to your private data** (company policies, user records, internal docs). **Retrieval-Augmented Generation (RAG)** solves both without retraining the model by searching your knowledge base at query time and injecting only the most relevant snippets into the prompt.

### Data Flow

<!-- diagram:m01-d2 -->
**Figure 2: Minimal RAG Two-Phase Architecture — RAG PIPELINE**

*RAG grounds frozen LLMs in private or fast-changing data without retraining: documents are embedded once offline into unit-normalized vectors, and live queries are embedded with the exact same model for dot-product Top-K retrieval before generation.*

```mermaid
flowchart TD
    subgraph TOP["OFFLINE INDEXING PHASE (RUN ONCE WHEN SOURCE DOCUMENTS CHANGE)"]
        direction LR
        T0["Source Documents"]
        T1["Batch Embedding"]
        T2["Vector Index"]
        T0 --> T1
        T1 --> T2
    end
    subgraph BOT["ONLINE RETRIEVAL & GENERATION PHASE (PER USER QUERY)"]
        direction LR
        B0["Embed Query"]
        B1["Top-K Search"]
        B2["Prompt Augment"]
        B3["Grounded Reply"]
        B0 --> B1
        B1 --> B2
        B2 --> B3
    end
    T2 -.->|"Shared 1536-d vector space (doc_vecs)"| B1
```
<!-- /diagram:m01-d2 -->

### The 4 Conceptual Stages of RAG

1. **Stage 1 — Index (Offline)**: Split documents into chunks, convert them into vectors using an embedding model, and store them (in memory for demos, or a vector database in production). You only re-index when source documents change.
2. **Stage 2 — Embed the Query (Online)**: Convert the user's incoming question into a vector using the **exact same embedding model**.
3. **Stage 3 — Retrieve Top-K**: Score similarity between the query vector and every document vector, sort highest-first, and keep only the top `K` matches.
   1. *Math note*: Because OpenAI embeddings are **unit-normalized** (vector length = 1.0), a simple dot product (`doc_vecs @ q_vec`) is mathematically identical to **cosine similarity**.
   2. Filtering to Top-K keeps the prompt focused, lowers token cost, and avoids distracting the model with irrelevant context (e.g., dropping a cash-limit policy when the user asked about UPI refunds).
4. **Stage 4 — Augment & Generate**: Inject the retrieved snippets into the `system` prompt alongside a strict grounding instruction (*"Answer only from this context"*), so the LLM synthesizes a factual answer instead of hallucinating from memory.

---

### Code Reference

**07 Minimal Rag** (`llm-system-building-blocks-code/07_minimal_rag.py`)

```python
"""Worked example: a minimal RAG in about 20 lines (index, retrieve, augment, generate)."""
import numpy as np

from _common import EMBEDDING_MODEL, MODEL, get_client

client = get_client()

# Small knowledge base of policy facts that the LLM would not otherwise know.
docs = ["Refunds for cancelled orders take 5-7 working days.",
        "UPI refunds are usually faster: 1-3 working days.",
        "Delivery partners can't accept cash above ₹2,000."]

# Batch-embed a list of strings in a single API round-trip and return a 2D NumPy
# matrix of shape (num_texts, embedding_dim) for fast vectorized math.
def embed(texts):
    out = client.embeddings.create(model=EMBEDDING_MODEL, input=texts)
    return np.array([d.embedding for d in out.data])

# 1. INDEX: Embed the documents once upfront (re-run only when docs change).
doc_vecs = embed(docs)
# -> ndarray of shape (3, 1536) — 1 unit-normalized vector per doc:
#    [[-0.012, 0.041, ...], [0.029, -0.018, ...], [0.007, 0.053, ...]]

# 2. QUERY: Embed the user's question into the exact same vector space.
question = "I paid by UPI, when will my refund come?"
q_vec = embed([question])[0]
# -> ndarray of shape (1536,) — single query vector: [0.025, -0.014, ...]

# 3. SCORE: Matrix-vector dot product (`@`) computes similarity against every doc
# at once. OpenAI embeddings are unit-normalized, so dot product == cosine similarity.
scores = doc_vecs @ q_vec
# -> ndarray of shape (3,) — cosine similarity in `docs` order:
#    array([0.62, 0.78, 0.14])

# 4. RETRIEVE: Keep only the top 2 most relevant documents to bound context size.
# top = [docs[i] for i in scores.argsort()[::-1][:2]]

# Pair each score with its doc and sort highest similarity first.
scored_docs = sorted(zip(scores, docs), reverse=True)
# -> [(0.78, 'UPI refunds are usually faster: 1-3 working days.'),
#     (0.62, 'Refunds for cancelled orders take 5-7 working days.'),
#     (0.14, "Delivery partners can't accept cash above ₹2,000.")]
# Drop the numeric scores and keep just the top 2 document strings.
top = [doc for score, doc in scored_docs[:2]]
# -> ['UPI refunds are usually faster: 1-3 working days.',
#     'Refunds for cancelled orders take 5-7 working days.']

print("Retrieved Top 2:", top)

# 5. AUGMENT & GENERATE: Inject retrieved chunks into the system prompt and instruct
# the model to answer strictly from that context to minimize hallucinations.
answer = client.chat.completions.create(model=MODEL, messages=[
    {"role": "system", "content": "Answer only from this context:\n" + "\n".join(top)},
    {"role": "user", "content": question}])
print(answer.choices[0].message.content)
```

**Sample Output:**

```text
$ python 07_minimal_rag.py
Retrieved Top 2: ['UPI refunds are usually faster: 1-3 working days.', 'Refunds for cancelled orders take 5-7 working days.']
Since you paid by UPI, your refund will usually arrive in 1–3 working days.
```

---

<a id="9-fine-tuning-choosing-the-right-customization-lever"></a>

## 9. Fine-Tuning & Choosing the Right Customization Lever

**Reference file:** `data/fine_tuning_example.jsonl`

### Concept

**Fine-tuning** updates the model's internal weights using curated input/output examples so a desired behavior becomes the model's default instinct. Training datasets use **JSONL (JSON Lines)** — one self-contained JSON object per line — where each example contains:

1. `system`: The persona and behavioral policy (e.g., *"You are BankBuddy. Be polite, brief, never promise timelines."*).
2. `user`: A realistic, messy end-user query (e.g., *"my card got blocked why"*).
3. `assistant`: The exact gold-standard reply you want the model to learn to imitate.

During training, the model adjusts its weights to maximize the likelihood of producing the `assistant` response given the `system` and `user` context.

### Choosing the Right Customization Lever

1. **Prompt Engineering** — *Change instructions at runtime*:
   1. Fastest, cheapest, and easiest to iterate.
   2. Best for task instructions, persona, few-shot examples, and output formatting.
2. **RAG** — *Inject external knowledge at runtime*:
   1. Best for private, large, or frequently changing facts (policies, catalogs, tickets).
   2. Updating knowledge only requires re-indexing documents — no retraining.
3. **Fine-Tuning** — *Bake behavior into model weights*:
   1. Best for consistent brand voice, tone, brevity, strict refusal style, or domain-specific response patterns across thousands of calls without repeating massive system prompts.
   2. **Not** ideal for fast-changing facts — fine-tuning teaches *how* to respond, while RAG supplies *what* facts to use.

<!-- diagram:m01-d3 -->
**Figure 3: Choosing the Right LLM Customization Lever — CUSTOMIZATION MATRIX**

*Prompting, RAG, and fine-tuning solve orthogonal problems: start with prompts for instructions and schemas, add RAG for dynamic or private facts, and reserve JSONL fine-tuning for baking consistent tone and behavioral style into model weights.*

```mermaid
flowchart LR
    E["System Goal"] --> H["Decision Router"]
    H --> B0["1. Prompting"]
    B0 --> S["Production Stack"]
    H --> B1["2. RAG Pipeline"]
    B1 --> S["Production Stack"]
    H --> B2["3. Fine-Tuning"]
    B2 --> S["Production Stack"]
```
<!-- /diagram:m01-d3 -->

---

### Code Reference

**Fine Tuning Example** (`llm-system-building-blocks-code/data/fine_tuning_example.jsonl`)

```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are BankBuddy. Be polite, brief, never promise timelines."
    },
    {
      "role": "user",
      "content": "my card got blocked why"
    },
    {
      "role": "assistant",
      "content": "Sorry about that! Cards are usually blocked after 3 wrong PIN attempts. You can unblock it in the app under Cards \u2192 Manage."
    }
  ]
}
```

**Usage & Sample Output:**

```text
# Each line in a .jsonl file is one complete training example (system + user + ideal assistant reply).
# Upload for OpenAI supervised fine-tuning:
$ openai api files.create -f data/fine_tuning_example.jsonl -p fine-tune
{
  "id": "file-abc123xyz",
  "purpose": "fine-tune",
  "filename": "fine_tuning_example.jsonl",
  "status": "processed"
}
```

---

<a id="10-how-all-building-blocks-connect"></a>

## 10. How All Building Blocks Connect

1. **Foundation — Learning over Hardcoded Rules (`02`)**: Modern AI replaces brittle `if/else` rules with models that learn statistical patterns from data.
2. **Core LLM Control (`01`, `04`, `06`)**: You interact via stateless `messages`, separate developer contracts (`system`) from user input (`user`), enforce structured outputs, and dial consistency vs. creativity with `temperature`.
3. **Semantic Representation & Smart Chunking (`03`, `05`)**: Embeddings turn meaning into geometry for similarity search, while structural parsers like ASTs split complex artifacts (like code) along logical boundaries instead of arbitrary character counts.
4. **Grounding & Behavior Shaping (`07`, `fine_tuning_example.jsonl`)**: Combine **Prompting** (instructions), **RAG** (live/private facts), and **Fine-Tuning** (baked-in style and behavior) to build reliable production LLM systems.

---

---

<a id="11-quick-self-check-questions"></a>

## 11. Quick Self-Check Questions


1. **Why must your application resend previous messages on every turn to maintain a multi-turn conversation with an LLM API?**
   - **A.** Because chat endpoints only index the most recent message unless a session cookie is attached.
   - **B.** Because LLM APIs are stateless HTTP endpoints that retain zero memory between requests.
   - **C.** Because the token sampler clears its probability cache whenever a new `user` role arrives.
   - **D.** Because OpenAI's SDK automatically drops prior turns unless `messages` is re-serialized as JSON.
   - **Answer:** **B** — LLM APIs are stateless by default and keep no memory of previous HTTP requests. Multi-turn chat is maintained by your application appending prior replies and resending the relevant conversation history inside `messages`.
2. **In `02_rules_vs_learning.py`, why did the scikit-learn spam classifier catch `"You won a l0ttery!!"` while the rule-based function missed it?**
   - **A.** The classifier normalized all digits into letters before running an exact substring check.
   - **B.** The Naive Bayes model queried a pre-trained spell-checker to rewrite `l0ttery` into `lottery`.
   - **C.** Character n-grams (`analyzer="char_wb"`, `ngram_range=(2, 4)`) split words into overlapping sub-word chunks like `tter` and `tery` that matched learned spam patterns.
   - **D.** The pipeline used an embedding model to map `l0ttery` close to `lottery` in a 1,536-dimensional vector space.
   - **Answer:** **C** — Exact substring rules fail on minor obfuscations like `l0ttery`. By extracting 2–4 character n-grams inside word boundaries, `CountVectorizer` shares sub-word chunks (`tter`, `tery`, ` won`) with known spam examples so `MultinomialNB` classifies it accurately.
3. **Why does a simple matrix-vector dot product (`doc_vecs @ q_vec`) equal cosine similarity in the minimal RAG example?**
   - **A.** Because OpenAI embeddings are unit-normalized (vector length = 1.0), eliminating the need to divide by vector norms.
   - **B.** Because NumPy's `@` operator automatically normalizes both operands before multiplying.
   - **C.** Because every document in the knowledge base has the same character length after chunking.
   - **D.** Because `text-embedding-3-small` outputs strictly positive integers whose dot product is bounded between 0 and 1.
   - **Answer:** **A** — Cosine similarity divides the dot product by the product of both vector magnitudes. Because OpenAI embeddings are unit-normalized (magnitude = 1.0), the denominator is 1 and `doc_vecs @ q_vec` is mathematically identical to cosine similarity.
4. **What happens in a RAG pipeline if you index documents with one embedding model and embed incoming user queries with a different embedding model?**
   - **A.** Retrieval still works accurately as long as both models use cosine similarity instead of dot product.
   - **B.** The LLM automatically aligns the two vector spaces during the augmentation stage.
   - **C.** Similarity scores remain valid but require multiplying by a constant scaling factor.
   - **D.** Retrieval breaks because different embedding models produce incompatible coordinate systems and often different vector dimensions.
   - **Answer:** **D** — According to the Model Consistency Rule, vectors from different embedding models live in completely incompatible vector spaces (and may have different dimensionalities), so comparing them produces meaningless scores or shape errors.
5. **When should you configure `temperature = 0` versus `temperature = 1.0` for an LLM call?**
   - **A.** Use `0` for creative brainstorming and taglines; use `1.0` for strict JSON extraction and factual RAG.
   - **B.** Use `0` for repeatable, factual, or structured tasks like JSON extraction, RAG, classification, and code; use `1.0` for varied, creative tasks like brainstorming and taglines.
   - **C.** Use `0` to force the model to return a single candidate in `choices`; use `1.0` to return multiple candidates.
   - **D.** Use `0` to shorten response latency by half; use `1.0` to allow longer multi-paragraph completions.
   - **Answer:** **B** — `temperature = 0` sharpens the token probability distribution for greedy, consistent outputs ideal for extraction, RAG, classification, and code. `temperature = 1.0` flattens the distribution so lower-probability tokens can be sampled for creative diversity.
6. **Why should code-RAG systems and coding agents parse source files with an Abstract Syntax Tree (AST) instead of chunking by fixed line or character counts?**
   - **A.** ASTs execute the code in memory to measure runtime dependencies between modules.
   - **B.** ASTs compress Python source files into smaller token counts before sending them to the LLM.
   - **C.** ASTs preserve structural boundaries (`ClassDef`, `FunctionDef`) and exact line ranges (`lineno` to `end_lineno`), avoiding split functions and enabling accurate citations.
   - **D.** ASTs automatically strip comments and docstrings so embeddings focus strictly on control flow.
   - **Answer:** **C** — Naive fixed-size chunking slices functions in half and separates signatures from implementations. Walking an AST lets you chunk along complete class and function definitions while retaining symbol names and exact line numbers for citations.
7. **A company updates its refund and delivery policies every week. Which customization lever should you choose to keep the assistant accurate?**
   - **A.** **RAG**, because updating facts only requires re-indexing the changed policy documents without retraining the model.
   - **B.** **Fine-tuning**, because baking weekly policy updates into model weights eliminates retrieval latency.
   - **C.** **Temperature scaling**, because setting `temperature = 0` prevents the model from using outdated training data.
   - **D.** **Character n-gram classification**, because sub-word matching adapts automatically to new policy wording.
   - **Answer:** **A** — RAG injects live or private external knowledge at query time, so weekly policy changes only require re-indexing documents. Fine-tuning is best reserved for stable behavioral style, tone, and response patterns rather than fast-changing facts.
8. **In `_common.py`, why is `OpenAI()` instantiated inside a `get_client()` factory function rather than at module import time?**
   - **A.** The OpenAI SDK raises a deprecation warning if a client is stored in a module-level variable.
   - **B.** Calling `get_client()` automatically refreshes expired API keys from the OpenAI dashboard.
   - **C.** A new client instance is required for every individual HTTP request because the API is stateless.
   - **D.** Deferring client creation prevents importing `_common.py` from failing before `.env` is inspected or during offline tests.
   - **Answer:** **D** — Wrapping `OpenAI()` in `get_client()` defers client initialization until a script actually needs to call the API, allowing offline scripts or tests to import constants from `_common.py` without failing if `OPENAI_API_KEY` is unset.
9. **Why does `client.chat.completions.create(...)` return completions inside a list accessed via `reply.choices[0].message.content`?**
   - **A.** Because a single API call can request multiple candidate completions (`n > 1`), with index `0` holding the primary answer.
   - **B.** Because each element in `choices` corresponds to one turn in the conversation history.
   - **C.** Because the API splits long replies into fixed-size chunks inside `choices`.
   - **D.** Because `choices[0]` holds the `user` prompt and `choices[1]` holds the `assistant` reply.
   - **Answer:** **A** — The Chat Completions API supports generating multiple candidate completions for the same prompt using the `n` parameter, so responses are always wrapped in a `choices` list where `choices[0]` is the primary completion.
10. **When using `text-embedding-3-small`, how does the output vector length differ between a 3-word query and a 3-paragraph document?**
   - **A.** The 3-paragraph document produces a proportionally longer vector to store more semantic details.
   - **B.** The 3-word query is zero-padded at the end until it matches the length of the longest document in the batch.
   - **C.** Both inputs produce a fixed-length vector of 1,536 floating-point numbers regardless of input length.
   - **D.** The embedding API returns one 1,536-float vector per sentence and concatenates them.
   - **Answer:** **C** — Embedding models compress variable-length text into a fixed-dimensional vector space (1,536 floats for `text-embedding-3-small`), which is what allows comparing short queries directly against longer document chunks.
11. **Why is adding `"Reply ONLY as JSON"` to the `system` prompt insufficient on its own for production pipelines?**
   - **A.** Because the `system` role only controls persona and cannot influence output formatting.
   - **B.** Because prompted JSON is not a guarantee—models may still add markdown code fences or commentary, so production apps should pair it with API-native `response_format` and schema validation.
   - **C.** Because `json.loads()` cannot parse JSON returned from the Chat Completions API without setting `temperature = 1.0`.
   - **D.** Because JSON formatting only works when specified inside the `user` message rather than the `system` message.
   - **Answer:** **B** — Prompt instructions alone are not strict guarantees; models may wrap JSON in ```` ```json ```` fences or prepend prose. Production systems combine clear prompts with API-native Structured Outputs (`response_format`) and schema validators like Pydantic.
12. **What is a major safety advantage of analyzing untrusted Python code with `ast.parse(code)`?**
   - **A.** It automatically strips any `import` statements that access the filesystem or network.
   - **B.** It runs the code inside an isolated Docker sandbox before returning symbol metadata.
   - **C.** It rewrites unsafe expressions into read-only equivalents before evaluation.
   - **D.** It builds a structured syntax tree directly from source text without executing any of the code.
   - **Answer:** **D** — `ast.parse()` performs static syntax analysis on raw source text without executing it, making it safe to inspect class and function structures in untrusted code.
13. **Even when you pass `temperature = 0` to an LLM API, why is the output described as *nearly* deterministic rather than strictly guaranteed?**
   - **A.** Floating-point GPU batching and server-side routing can still introduce occasional minor differences across calls.
   - **B.** The API ignores `temperature = 0` unless you also pass `n = 1` and a `system` message.
   - **C.** Greedy sampling still picks randomly among the top 5 tokens on every step.
   - **D.** Chat models automatically increase temperature slightly after the first 100 generated tokens.
   - **Answer:** **A** — While `temperature = 0` selects the highest-probability token greedily, floating-point non-associativity during GPU batching and server-side routing can occasionally yield minor output variations across identical calls.
14. **In a supervised fine-tuning `.jsonl` dataset like `fine_tuning_example.jsonl`, what does each line contain and what does training optimize?**
   - **A.** Each line contains a document chunk and its embedding vector; training optimizes cosine similarity.
   - **B.** Each line contains a prompt and a temperature value; training optimizes sampling speed.
   - **C.** Each line is a self-contained JSON object with `system`, `user`, and gold-standard `assistant` messages; training adjusts model weights to maximize the likelihood of producing the `assistant` reply.
   - **D.** Each line contains a rule-based `if/else` mapping; training compiles the rules into deterministic lookup tables.
   - **Answer:** **C** — Supervised fine-tuning uses JSONL files where each line is a complete training example (`system`, `user`, and ideal `assistant` response). Training updates the model's weights to maximize the probability of generating the target `assistant` reply.
