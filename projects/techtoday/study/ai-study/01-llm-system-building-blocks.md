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

load_dotenv()

# The chapter uses gpt-6.1-terra; set OPENAI_MODEL in .env to use another chat model.
MODEL = os.getenv("OPENAI_MODEL", "gpt-6.1-terra")
EMBEDDING_MODEL = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")


def get_client() -> OpenAI:
    return OpenAI()  # reads OPENAI_API_KEY from the environment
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

---

### Code Reference

**01 First Llm Call** (`llm-system-building-blocks-code/01_first_llm_call.py`)

```python
"""Worked example: your first LLM call. Send one prompt and print the answer."""
from _common import MODEL, get_client

client = get_client()

reply = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Write a 5-word tagline for a chai shop."}],
)
print(reply.choices[0].message.content)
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

# Old way: you write the rules
def is_spam(email):
    if "lottery" in email: return True
    if "free money" in email: return True
    return False

print("Rule-based:", is_spam("You won a l0ttery!!"), "<- spammers write 'l0ttery', the rule fails")

# ML way: the model learns the rules from labelled examples
# (the chapter imagines 1 million examples; a handful is enough to see the idea)
emails = [
    "You won a lottery", "Claim your free m0ney now", "Win a fr33 prize today",
    "Congratulations, you are a lottery winner", "Cheap pr1ze, click now",
    "Meeting moved to 3pm", "Lunch tomorrow?", "Please review the attached report",
    "Your invoice for October", "Team standup notes",
]

# Creates the label list: ['spam', 'spam', 'spam', 'spam', 'spam', 'not spam', 'not spam', 'not spam', 'not spam', 'not spam']
labels = ["spam"] * 5 + ["not spam"] * 5

# Creates and trains the ML model using the emails and their corresponding labels
model = make_pipeline(CountVectorizer(analyzer="char_wb", ngram_range=(2, 4)), MultinomialNB())

# Fit the model to the training data
model.fit(emails, labels)

# Predict using the trained model
print("Learned:   ", model.predict(["You won a l0ttery!!"])[0], "<- it learned the pattern itself")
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

emb = client.embeddings.create(
    model=EMBEDDING_MODEL,
    input="How do I reset my UPI PIN?",
)
vector = emb.data[0].embedding
print(len(vector))      # how many numbers?  (1536 for text-embedding-3-small)
print(vector[:5])       # first five numbers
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

reply = client.chat.completions.create(
    model=MODEL,
    messages=[
        {"role": "system",
         "content":
            "You are a friendly personal-finance teacher. " # persona
            "The user just got their first salary; suggest only safe options. " # context
            "Reply ONLY as JSON: {\"summary\": str, \"tips\": [3 strings]}" # format
        },
        {"role": "user",
         "content":
            "Explain compound interest with a ₹5,000 monthly SIP example." # instruction
        },
    ],
)
print(reply.choices[0].message.content)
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

# AST (Abstract Syntax Tree) exploration example

code = """
class Cart:
    def add(self, item):
        self.items.append(item)

    def total(self):
        return sum(i.price for i in self.items)
"""
tree = ast.parse(code)
for node in ast.walk(tree):
    if isinstance(node, (ast.ClassDef, ast.FunctionDef)):
        print(type(node).__name__, node.name,
              "lines", node.lineno, "to", node.end_lineno)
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

for t in [0, 0.5, 1.0]:
    for run in range(3):
        r = client.chat.completions.create(model=MODEL, temperature=t,
              messages=[{"role": "user", "content": "Name a monsoon snack in 2 words."}])
        print(t, r.choices[0].message.content)
```

---

<a id="8-minimal-rag-pipeline"></a>

## 8. Minimal RAG Pipeline

**Reference file:** `07_minimal_rag.py` *(requires API key)*

### Concept

Base LLMs have two fundamental blind spots: their training data has a **knowledge cutoff** (stale facts) and they have **zero access to your private data** (company policies, user records, internal docs). **Retrieval-Augmented Generation (RAG)** solves both without retraining the model by searching your knowledge base at query time and injecting only the most relevant snippets into the prompt.

### Data Flow

```text
Documents ──► Embed (offline) ──► Vector Index
                                       │
User Query ─► Embed (same model) ──► Similarity Search (Top-K)
                                       │
                                       ▼
                        System Prompt + Top-K Context + Query
                                       │
                                       ▼
                                      LLM ──► Grounded Answer
```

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

# Example documents to be indexed for retrieval
docs = ["Refunds for cancelled orders take 5-7 working days.",
        "UPI refunds are usually faster: 1-3 working days.",
        "Delivery partners can't accept cash above ₹2,000."]

# Function to embed text using the embedding model
def embed(texts):
    out = client.embeddings.create(model=EMBEDDING_MODEL, input=texts)
    return np.array([d.embedding for d in out.data])

# 1. Embed the documents to create the index once upfront. Do this again if documents change.
doc_vecs = embed(docs)

# 2. Embed the question
question = "I paid by UPI, when will my refund come?"
q_vec = embed([question])[0]

# 3. Compute similarity between question and document vectors
scores = doc_vecs @ q_vec

# 4. Retrieve the top 2 relevant documents based on similarity scores
# top = [docs[i] for i in scores.argsort()[::-1][:2]]

# Alternative simplified code to get top 2 documents
# pair each score with its doc, highest score first
scored_docs = sorted(zip(scores, docs), reverse=True)
# keep only the text of the top 2 docs
top = [doc for score, doc in scored_docs[:2]]

print("Retrieved Top 2:", top)

# 5. Use the retrieved documents to augment the question and generate an answer using the chat model
answer = client.chat.completions.create(model=MODEL, messages=[
    {"role": "system", "content": "Answer only from this context:\n" + "\n".join(top)},
    {"role": "user", "content": question}])
print(answer.choices[0].message.content)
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

1. **Why do you have to resend previous messages to have a multi-turn conversation with an LLM API?**
   - Because LLM APIs are stateless; the model retains no memory between HTTP requests.
2. **Why did the ML spam filter catch `"l0ttery"` when the rule-based function missed it?**
   - Character n-grams broke words into overlapping sub-word chunks (like `tter`, `tery`), letting the classifier match learned spam patterns despite the `0` typo.
3. **Why does a simple dot product (`doc_vecs @ q_vec`) work as cosine similarity in minimal RAG?**
   - Because OpenAI embeddings are unit-normalized (magnitude = 1), making dot product mathematically identical to cosine similarity.
4. **What breaks if you index documents with one embedding model and embed user queries with another?**
   - Retrieval fails because different embedding models produce incompatible vector spaces (and often different dimensions).
5. **When should you choose `temperature = 0` vs. `temperature = 1.0`?**
   - Use `0` for repeatable, factual, or structured tasks (JSON extraction, RAG, classification, code); use `1.0` for varied, creative tasks (brainstorming, taglines).
6. **Why parse code with an AST instead of chunking by fixed line counts?**
   - ASTs preserve syntax boundaries (whole classes and functions) and exact line numbers, preventing broken context and enabling accurate citations.
7. **A company's refund policy changes every week. Should you use RAG or fine-tuning?**
   - Use **RAG** — updating a policy only requires re-indexing the document, whereas fine-tuning is meant for stable behavioral style and tone rather than fast-changing facts.
