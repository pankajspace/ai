<!--
Source: databases-courses.html
Title: TechToday - Database Systems Courses
Description: Complete Database Systems course — Basic relational modeling, SQL mechanics, B-Tree indexing, EXPLAIN plans, ACID transactions, connection pooling & data-model selection through Advanced slotted-page & LSM-Tree storage internals, cost-based query optimization, vectorized & columnar OLAP engines, MVCC & SSI concurrency control, ARIES WAL crash recovery, Raft & Paxos consensus, Spanner TrueTime & Calvin distributed transactions, HNSW vector search, CDC & online zero-downtime operations.
Stylesheets: ../../style.css
-->

Navigation: [TechToday](../../index.html) · [← Home](../../index.html)

# Database Systems

Relational & SQL fundamentals, storage engine internals, cost-based query optimizers, MVCC & WAL durability, distributed consensus & production operations

### Database Systems Course

Basic (16 topics): relational model & constraints, 1NF–BCNF normalization vs denormalization, physical data types & `NULL` three-valued logic, `SELECT` execution order, inner/outer/semi/anti joins, `GROUP BY` & `HAVING` aggregations, `OVER (PARTITION BY ... ORDER BY ...)` window functions, CTEs & recursive hierarchies, idempotent `INSERT ... ON CONFLICT` & `RETURNING` mutations, heap files vs composite B-Tree index layout, reading `EXPLAIN (ANALYZE, BUFFERS)` plans, ACID guarantees & isolation anomalies, row locks & keyset pagination, SQL injection prevention & pooling, ORM N+1 antipatterns & migrations, and choosing SQL vs KV/Document/Columnar/Time-Series/Search engines. Advanced (34 topics): memory hierarchy & Direct I/O, slotted pages & TOAST, buffer pools (`LRU-K`, Clock-Sweep, Dirty-Page writeback), B+Tree splits & Latch Crabbing, LSM-Trees (MemTable, SSTables, Bloom filters, Leveled vs Size-Tiered compaction), hash/GIN/GiST/BRIN indexes, relational algebra rewrites, System-R dynamic programming & Cascades cost estimation, Hash/Merge/Index Nested-Loop joins, Volcano pull vs vectorized SIMD & JIT execution, columnar storage (Parquet, RLE, Roaring Bitmaps, Late Materialization), Strict 2PL & Wound-Wait deadlock detection, MVCC snapshot visibility & PostgreSQL `VACUUM` vs MySQL Undo Logs, Optimistic OCC & Serializable Snapshot Isolation (`SSI`), ARIES write-ahead logging (Steal/No-Force, Redo/Undo, Fuzzy Checkpoints), group commit & doublewrite buffers, leader-follower replication, Raft/Multi-Paxos consensus, quorum dynamo (`R + W > N`, Vector Clocks, Merkle Anti-Entropy), range vs consistent-hash sharding, 2PC vs Saga transactions, Spanner TrueTime & Calvin deterministic ordering, Snowflake/BigQuery disaggregated cloud warehouses, Apache Iceberg/Delta Lake lakehouses, Kafka + Flink streaming materialized views, Graph (`CSR`) & Time-Series (`Gorilla`) engines, HNSW & IVF-PQ vector similarity search, Debezium CDC & transactional outbox, PgBouncer transaction pooling, expand-contract zero-downtime schema migrations, PITR backup verification, Row-Level Security (`RLS`) & envelope encryption, tail-latency observability (`pg_stat_statements`), and multi-tenant isolation & FinOps.

[Start learning →](databases-course.html)

---

© 2026 TechToday.
