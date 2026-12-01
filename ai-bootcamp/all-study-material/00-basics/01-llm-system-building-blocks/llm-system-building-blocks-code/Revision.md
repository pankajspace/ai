# Revision Notes: LLM System Building Blocks (Code)

A detailed, self-contained revision guide for all runnable examples in `llm-system-building-blocks-code`, complete with annotated code snippets, step-by-step breakdowns, expected behavior, and recall questions.

---

## Index

1. [Shared Setup and Configuration](#1-shared-setup-and-configuration) (`_common.py`, `requirements.txt`)
2. [Your First LLM Call](#2-your-first-llm-call) (`01_first_llm_call.py`)
3. [Rules vs Machine Learning](#3-rules-vs-machine-learning) (`02_rules_vs_learning.py`)
4. [Text Embeddings](#4-text-embeddings) (`03_embeddings.py`)
5. [Prompt Roles and Structured JSON Output](#5-prompt-roles-and-structured-json-output) (`04_prompt_roles_json.py`)
6. [Abstract Syntax Trees for Code](#6-abstract-syntax-trees-for-code) (`05_ast_explorer.py`)
7. [Temperature and Sampling Control](#7-temperature-and-sampling-control) (`06_temperature.py`)
8. [Minimal RAG Pipeline](#8-minimal-rag-pipeline) (`07_minimal_rag.py`)
9. [Fine-Tuning Dataset Format](#9-fine-tuning-dataset-format) (`data/fine_tuning_example.jsonl`)
10. [How All Building Blocks Connect](#10-how-all-building-blocks-connect)
11. [Quick Self-Check Questions](#11-quick-self-check-questions)

---

## 1. Shared Setup and Configuration

**Files:** `_common.py`, `requirements.txt`

### Concept

Every API-backed script needs an API key and model names. Centralizing them in `_common.py` keeps credentials out of version control and lets you switch models from a single `.env` file without editing every script.

### Code Snippet (`_common.py`)

```python
import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

MODEL = os.getenv("OPENAI_MODEL", "gpt-6.1-terra")
EMBEDDING_MODEL = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")


def get_client() -> OpenAI:
    return OpenAI()  # reads OPENAI_API_KEY from the environment
```

### Line-by-Line Breakdown

1. `load_dotenv()` reads key-value pairs from a local `.env` file and injects them into `os.environ`.
2. `MODEL = os.getenv("OPENAI_MODEL", "gpt-6.1-terra")` picks the chat model from `.env`, falling back to `gpt-6.1-terra` if unset.
3. `EMBEDDING_MODEL = os.getenv("OPENAI_EMBEDDING_MODEL", "text-embedding-3-small")` configures the embedding model separately because chat models and embedding models are distinct architectures with different endpoints.
4. `OpenAI()` inside `get_client()` automatically reads `OPENAI_API_KEY` from the environment — you never pass raw API keys in code.
5. `requirements.txt` lists the four minimal dependencies:
   1. `openai>=1.40` — Official OpenAI Python SDK for chat completions and embeddings.
   2. `numpy>=1.26` — Fast vector math (`doc_vecs @ q_vec`) used in RAG.
   3. `python-dotenv>=1.0` — Loads `.env` secrets locally.
   4. `scikit-learn>=1.4` — Used only for the offline ML spam classifier in `02_rules_vs_learning.py`.

---

## 2. Your First LLM Call

**File:** `01_first_llm_call.py` (requires API key)

### Concept

Interacting with a modern chat LLM is a stateless HTTP request: you send a `model` name and a list of `messages`, and the model returns generated text inside a structured response object.

### Code Snippet

```python
from _common import MODEL, get_client

client = get_client()

reply = client.chat.completions.create(
    model=MODEL,
    messages=[{"role": "user", "content": "Write a 5-word tagline for a chai shop."}],
)
print(reply.choices[0].message.content)
```

### Line-by-Line Breakdown

1. `client = get_client()` creates an authenticated SDK client.
2. `client.chat.completions.create(...)` calls the Chat Completions endpoint.
3. `model=MODEL` tells the API which model should generate the reply.
4. `messages=[...]` is always a list of dictionaries, each containing:
   1. `"role"`: who is speaking (`"user"` here).
   2. `"content"`: the prompt text.
5. `reply.choices[0].message.content` extracts the text of the first (default) candidate response.

### Key Takeaways

1. **Stateless by default**: The API does not remember previous calls; to have a multi-turn conversation, you must send the conversation history inside `messages`.
2. **Why `choices[0]`**: The API can technically return multiple completions (`n > 1`), so `choices` is a list and index `0` is the primary reply.

---

## 3. Rules vs Machine Learning

**File:** `02_rules_vs_learning.py` (runs offline — no API key needed)

### Concept

Traditional programming relies on explicit human-written rules (`if/else`). Machine learning flips this: you supply labelled examples and let a model learn the patterns automatically so it can generalize to unseen variations.

### Code Snippet: The Rule-Based Approach

```python
def is_spam(email):
    if "lottery" in email: return True
    if "free money" in email: return True
    return False

print("Rule-based:", is_spam("You won a l0ttery!!"))
# Output: Rule-based: False
```

### Code Snippet: The ML Approach

```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

emails = [
    "You won a lottery", "Claim your free m0ney now", "Win a fr33 prize today",
    "Congratulations, you are a lottery winner", "Cheap pr1ze, click now",
    "Meeting moved to 3pm", "Lunch tomorrow?", "Please review the attached report",
    "Your invoice for October", "Team standup notes",
]
labels = ["spam"] * 5 + ["not spam"] * 5

model = make_pipeline(
    CountVectorizer(analyzer="char_wb", ngram_range=(2, 4)),
    MultinomialNB(),
)
model.fit(emails, labels)

print("Learned:", model.predict(["You won a l0ttery!!"])[0])
# Output: Learned: spam
```

### Step-by-Step Breakdown

1. **Why the rule fails**: `"lottery" in "You won a l0ttery!!"` evaluates to `False` because of a single character substitution (`0` for `o`). Fixing this with rules turns into an endless game of whack-a-mole.
2. **Labelled dataset**: `emails` holds 5 spam examples (including intentional leetspeak like `m0ney`, `fr33`, `pr1ze`) and 5 legitimate work emails; `labels` pairs each email with `"spam"` or `"not spam"`.
3. **Feature extraction (`CountVectorizer`)**:
   1. ML models operate on numbers, not raw strings.
   2. `analyzer="char_wb"` with `ngram_range=(2, 4)` slices each word into overlapping 2-, 3-, and 4-character substrings inside word boundaries.
   3. Even though `"l0ttery"` is never seen in training, it shares sub-word chunks like `"tter"`, `"tery"`, `"ery"`, and `"you"`, `"won"` with the spam training examples.
4. **Classifier (`MultinomialNB`)**: Naive Bayes calculates the probability of `"spam"` vs. `"not spam"` given the observed character n-gram counts.
5. **Pipeline (`make_pipeline`)**: Chains the vectorizer and classifier so raw text can go straight into `model.fit(...)` and `model.predict(...)` without manual preprocessing steps.
6. **Train vs. Infer**:
   1. `model.fit(emails, labels)` learns feature weights from data.
   2. `model.predict(["You won a l0ttery!!"])` classifies a brand-new input.

---

## 4. Text Embeddings

**File:** `03_embeddings.py` (requires API key)

### Concept

An embedding converts text into a dense vector of floating-point numbers representing its **semantic meaning**. Two sentences with similar meaning (e.g., `"reset UPI PIN"` and `"forgot my UPI passcode"`) produce vectors that point in nearly the same direction, even if they share few exact words.

### Code Snippet

```python
from _common import EMBEDDING_MODEL, get_client

client = get_client()

emb = client.embeddings.create(
    model=EMBEDDING_MODEL,
    input="How do I reset my UPI PIN?",
)
vector = emb.data[0].embedding
print(len(vector))   # 1536 for text-embedding-3-small
print(vector[:5])    # first five floats, e.g. [0.0123, -0.0456, ...]
```

### Line-by-Line Breakdown

1. `client.embeddings.create(...)` calls the Embeddings API (not Chat Completions).
2. `input` can be a single string or a list of strings (batching is used later in `07_minimal_rag.py`).
3. `emb.data[0].embedding` returns a plain Python `list[float]`.
4. `len(vector)` is `1536` for `text-embedding-3-small` — every text input, whether 3 words or 3 paragraphs, is mapped to the exact same dimensionality.

### Key Takeaways

1. **Meaning becomes geometry**: Once text is represented as vectors, "how similar are two texts?" becomes a fast dot-product / cosine-similarity calculation.
2. **Model consistency rule**: You must always compare vectors produced by the **same** embedding model. Vectors from different models live in incompatible vector spaces.

---

## 5. Prompt Roles and Structured JSON Output

**File:** `04_prompt_roles_json.py` (requires API key)

### Concept

Production LLM systems rarely send a single bare question. They separate **developer instructions** (`system` role) from **end-user input** (`user` role) and constrain the output format (such as JSON) so downstream code can parse the reply reliably.

### Code Snippet

```python
from _common import MODEL, get_client

client = get_client()

reply = client.chat.completions.create(
    model=MODEL,
    messages=[
        {
            "role": "system",
            "content": (
                "You are a friendly personal-finance teacher. "                  # 1. Persona
                "The user just got their first salary; suggest only safe options. "  # 2. Context & guardrails
                'Reply ONLY as JSON: {"summary": str, "tips": [3 strings]}'      # 3. Output format
            ),
        },
        {
            "role": "user",
            "content": "Explain compound interest with a ₹5,000 monthly SIP example.",  # 4. Instruction
        },
    ],
)
print(reply.choices[0].message.content)
```

### Breakdown of the Four Prompt Elements

1. **Persona** (`"You are a friendly personal-finance teacher."`): Shapes tone, vocabulary, and depth of explanation.
2. **Context & Guardrails** (`"The user just got their first salary; suggest only safe options."`): Grounds the advice to the audience and restricts risky recommendations.
3. **Output Format** (`Reply ONLY as JSON: {"summary": str, "tips": [3 strings]}`): Forces a machine-readable schema so your app can call `json.loads(...)` instead of regex-scraping prose.
4. **User Instruction** (`"Explain compound interest with a ₹5,000 monthly SIP example."`): The dynamic request that changes per user/query.

### Expected Output Shape

```json
{
  "summary": "Investing ₹5,000/month in a SIP lets your returns earn their own returns over time...",
  "tips": [
    "Start with an emergency fund before investing.",
    "Consider low-cost index funds or recurring deposits for steady growth.",
    "Stay consistent every month to let compounding work."
  ]
}
```

### Pitfall to Remember

1. Prompting for `"Reply ONLY as JSON"` works well for simple demos, but in production you should also validate with `json.loads()` / Pydantic or use the API's native Structured Outputs / `response_format` so markdown code fences (` ```json `) don't break your parser.

---

## 6. Abstract Syntax Trees for Code

**File:** `05_ast_explorer.py` (runs offline — no API key needed)

### Concept

Source code is not just flat text — it has strict grammar. An **Abstract Syntax Tree (AST)** parses code into a tree of meaningful nodes (classes, functions, loops, expressions) with exact line numbers.

### Code Snippet

```python
import ast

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
        print(type(node).__name__, node.name, "lines", node.lineno, "to", node.end_lineno)
```

### Line-by-Line Breakdown

1. `import ast` uses Python's built-in syntax parser (no third-party packages required).
2. `tree = ast.parse(code)` compiles the source string into a tree rooted at an `ast.Module` node without executing the code.
3. `ast.walk(tree)` yields every node in the tree recursively (including methods nested inside classes).
4. `isinstance(node, (ast.ClassDef, ast.FunctionDef))` filters down to class and function definitions.
5. `node.name`, `node.lineno`, and `node.end_lineno` give the exact symbol name and line boundaries.

### Expected Output

```text
ClassDef Cart lines 2 to 7
FunctionDef add lines 3 to 4
FunctionDef total lines 6 to 7
```

### Why ASTs Matter in LLM Systems

1. **Smart Code Chunking**: Splitting a code file every 500 characters cuts functions in half and destroys context. Using an AST lets you chunk cleanly by whole classes or functions.
2. **Accurate Retrieval & Citations**: Storing `node.name`, `lineno`, and `end_lineno` lets a RAG system or coding agent point directly to the exact symbol and lines in a repository.

---

## 7. Temperature and Sampling Control

**File:** `06_temperature.py` (requires API key)

### Concept

When generating the next token, an LLM computes a probability distribution over its vocabulary. The `temperature` parameter rescales that distribution before sampling, controlling the trade-off between **consistency** and **creativity**.

### Code Snippet

```python
from _common import MODEL, get_client

client = get_client()

for t in [0, 0.5, 1.0]:
    for run in range(3):
        r = client.chat.completions.create(
            model=MODEL,
            temperature=t,
            messages=[{"role": "user", "content": "Name a monsoon snack in 2 words."}],
        )
        print(t, r.choices[0].message.content)
```

### What Happens Across the Three Temperatures

1. **`temperature = 0` (Greedy / Repeatable)**:
   1. Almost always picks the single highest-probability token.
   2. Across 3 runs, you will typically see the exact same answer repeated (e.g., `Hot pakoras`, `Hot pakoras`, `Hot pakoras`).
   3. **Use for**: JSON extraction, classification, RAG factual answers, code generation, and unit-testable workflows.
2. **`temperature = 0.5` (Balanced)**:
   1. Introduces light variety while staying safe and predictable.
   2. **Use for**: General chat assistants, summarization, and customer support.
3. **`temperature = 1.0` (Creative / Varied)**:
   1. Gives lower-probability tokens a real chance of being sampled.
   2. Across 3 runs, you are more likely to get diverse answers (e.g., `Crispy bhajiyas`, `Spiced corn`, `Masala vada`).
   3. **Use for**: Brainstorming, marketing taglines, and creative writing.

---

## 8. Minimal RAG Pipeline

**File:** `07_minimal_rag.py` (requires API key)

### Concept

**Retrieval-Augmented Generation (RAG)** solves two core LLM limitations — outdated knowledge and lack of access to private company data — by searching your own documents at query time and injecting only the most relevant snippets into the prompt.

### Code Snippet

```python
import numpy as np
from _common import EMBEDDING_MODEL, MODEL, get_client

client = get_client()

docs = [
    "Refunds for cancelled orders take 5-7 working days.",
    "UPI refunds are usually faster: 1-3 working days.",
    "Delivery partners can't accept cash above ₹2,000.",
]

def embed(texts):
    out = client.embeddings.create(model=EMBEDDING_MODEL, input=texts)
    return np.array([d.embedding for d in out.data])

# 1. Index documents upfront
doc_vecs = embed(docs)

# 2. Embed the user question
question = "I paid by UPI, when will my refund come?"
q_vec = embed([question])[0]

# 3. Score similarity and retrieve top 2 documents
scores = doc_vecs @ q_vec
scored_docs = sorted(zip(scores, docs), reverse=True)
top = [doc for score, doc in scored_docs[:2]]

print("Retrieved Top 2:", top)

# 4. Augment the prompt and generate a grounded answer
answer = client.chat.completions.create(
    model=MODEL,
    messages=[
        {"role": "system", "content": "Answer only from this context:\n" + "\n".join(top)},
        {"role": "user", "content": question},
    ],
)
print(answer.choices[0].message.content)
```

### Step-by-Step Breakdown of the 4 RAG Stages

1. **Stage 1 — Index (`doc_vecs = embed(docs)`)**:
   1. Sends all 3 documents in a single batched `embeddings.create` call.
   2. Stores them as a 2D NumPy matrix of shape `(3, 1536)`.
   3. In real systems, this runs offline and the vectors are saved in a vector database; you only re-index when documents change.
2. **Stage 2 — Embed Query (`q_vec = embed([question])[0]`)**:
   1. Embeds the user's question with the **same** `EMBEDDING_MODEL`, giving a 1D vector of shape `(1536,)`.
3. **Stage 3 — Retrieve Top-K (`scores = doc_vecs @ q_vec`)**:
   1. `@` is matrix-vector multiplication (dot product of each document vector with `q_vec`), producing 3 similarity scores in one line.
   2. Because OpenAI embeddings are unit-normalized (length `1.0`), dot product equals **cosine similarity**.
   3. `sorted(zip(scores, docs), reverse=True)[:2]` pairs each score with its text, sorts highest-first, and keeps the top 2 refund-related documents while filtering out the irrelevant cash-limit document.
   4. *(Note: the commented-out line `[docs[i] for i in scores.argsort()[::-1][:2]]` does the exact same thing using NumPy index sorting.)*
4. **Stage 4 — Augment & Generate**:
   1. The retrieved `top` documents are injected into the `system` message with the strict grounding rule `"Answer only from this context:"`.
   2. The LLM reads both refund docs and answers specifically for UPI (`1-3 working days`), without hallucinating policies.

---

## 9. Fine-Tuning Dataset Format

**File:** `data/fine_tuning_example.jsonl`

### Concept

When you want an LLM to consistently adopt a specific brand voice, brevity, or refusal policy across thousands of calls without repeating long instructions every time, you **fine-tune** it on curated conversation examples stored in **JSONL** (JSON Lines) format.

### Code Snippet (`data/fine_tuning_example.jsonl`, pretty-printed for readability)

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
      "content": "Sorry about that! Cards are usually blocked after 3 wrong PIN attempts. You can unblock it in the app under Cards → Manage."
    }
  ]
}
```

### Key Details

1. **One JSON object per line**: In the actual `.jsonl` file, the entire object above sits on a single line with no trailing comma; a real training file contains dozens to thousands of such lines.
2. **Three roles in each example**:
   1. `system`: The persona and policy (`BankBuddy`, polite, brief, never promise timelines).
   2. `user`: A realistic messy user query (`"my card got blocked why"`).
   3. `assistant`: The exact gold-standard response you want the model to learn to imitate.
3. **Supervised behavior shaping**: During fine-tuning, the model updates its weights to maximize the likelihood of generating the `assistant` message given the `system` and `user` messages.

---

## 10. How All Building Blocks Connect

1. **Foundation — Learning from Data (`02`)**: Modern AI replaces brittle hand-coded rules with models that learn statistical patterns from examples.
2. **Core LLM Control (`01`, `04`, `06`)**: You invoke chat models with `messages`, shape behavior and output schema using `system` vs. `user` roles, and tune determinism with `temperature`.
3. **Semantic Representation & Chunking (`03`, `05`)**: Embeddings map text to vectors for similarity search, while structural parsers like ASTs split complex inputs (such as code) along logical boundaries before embedding.
4. **Choosing the Right Customization Lever (`04`, `07`, `fine_tuning_example.jsonl`)**:
   1. **Prompting** — Fastest way to change task instructions, persona, and output format at runtime.
   2. **RAG** — Best way to inject up-to-date, private, or large factual knowledge at runtime without retraining.
   3. **Fine-Tuning** — Best way to bake consistent tone, brevity, or domain-specific response patterns directly into model weights.

---

## 11. Quick Self-Check Questions

1. **Why did the ML spam filter catch `"l0ttery"` when the rule-based function missed it?**
   - Because `CountVectorizer(analyzer="char_wb", ngram_range=(2, 4))` broke words into overlapping character chunks (like `tter`, `tery`), letting `MultinomialNB` match learned spam patterns despite the `0` typo.
2. **Why does `doc_vecs @ q_vec` work as cosine similarity in `07_minimal_rag.py`?**
   - OpenAI embedding vectors are unit-normalized (magnitude = 1), so the dot product `a · b` is mathematically identical to cosine similarity.
3. **What happens if you index documents with one embedding model and embed user questions with a different one?**
   - Retrieval fails because different embedding models produce incompatible vector spaces (and often different dimensions).
4. **When should you set `temperature=0` vs. `temperature=1.0`?**
   - Use `0` when you need repeatable, factual, or strictly structured outputs (JSON, RAG, classification); use `1.0` when you want varied, creative outputs (taglines, brainstorming).
5. **Why use Python's `ast` module instead of splitting code files by line count?**
   - AST parsing respects syntax boundaries (`ClassDef`, `FunctionDef`), keeping complete functions and their exact line ranges intact.
6. **If a company's refund policy changes every week, should you use RAG or fine-tuning?**
   - Use **RAG** — you simply re-embed the updated policy document instead of retraining the model.
