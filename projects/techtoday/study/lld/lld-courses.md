<!--
Source: lld-courses.html
Title: TechToday - Low Level Design Courses
Description: Complete Low Level Design (LLD) course — Basic first-principles modularity (Parnas information hiding, Ousterhout deep modules, GRASP, UML, DDD aggregates, type-driven design, Design by Contract, SOLID, clean APIs under Hyrum's Law, hexagonal boundaries, Vending Machine, Parking Lot, Board Game Engine) through Advanced depth (Goetz concurrency safety, lock striping, bounded queues, OCC/CAS, idempotency, deadlock ordering, backpressure, circuit breakers, LRU/LFU Cache, Rate Limiter, Async Logger, Task Scheduler, Pub/Sub Broker, Rules Engine, Elevator, Movie Ticket Booking, Interval Reservations, Ride-Hailing, Food Delivery, Splitwise, Double-Entry Ledger & ATM, Chess, File System, Undo/Redo Editor, testability, refactoring, playbooks & cheat sheet).
Stylesheets: ../../style.css
-->

Navigation: [TechToday](../../index.html) · [← Home](../../index.html)

# Low Level Design

First-principles modularity, domain modeling, contracts, concurrency, real-world LLD case studies & machine coding craft

### Low Level Design Course

Basic (15 topics): fighting complexity (Parnas information hiding & Ousterhout deep modules vs classitis), scoping actors and invariants with injected clocks, GRASP responsibility assignment & composition over inheritance, lightweight UML (Class, Sequence & State diagrams), DDD Entities, Value Objects & Aggregate Roots, type-driven design (*Parse, Don't Validate* & unrepresentable illegal states), Bertrand Meyer's Design by Contract paired with SOLID & Law of Demeter, Joshua Bloch API ergonomics, Hyrum's Law & defining errors out of existence, Hexagonal Ports & Adapters with Functional Core / Imperative Shell, pragmatic pattern selection, and three starter end-to-end systems (Vending Machine FSM, Parking Lot smallest-fit pools, and extensible Board Game Engine). Advanced (27 topics): Brian Goetz's concurrency safety ladder, mutexes, ReadWriteLocks, semaphores, condition variables & lock striping, optimistic versioning (OCC/CAS) & idempotency keys, canonical lock ordering & bounded backpressure, domain events & Circuit Breaker resilience, reusable infrastructure libraries (O(1) LRU/LFU/TTL Cache, Token Bucket & Sliding Window Rate Limiter, priority-aware Async Logger, Min-Heap Task Scheduler, offset-tracked Pub/Sub Broker with DLQ, and Specification Rules Engine), contention-heavy systems (Elevator LOOK dispatch, Movie Ticket Booking TTL holds & late-payment refunds, half-open `[start, end)` Interval Reservations, Ride-Hailing spatial grid dispatch, and Food Delivery price snapshots & compensation), financial & complex engines (Splitwise penny-exact splits & debt simplification, immutable Double-Entry Ledger & exact ATM cassette dispensing, Two-Stage Chess Engine, Composite+Specification In-Memory File System, and Reversible Command Undo/Redo Editor + Q&A voting), plus testability with Fakes & Contract Tests, refactoring & Expand-Contract API evolution, a 7-archetype Problem-Solving Playbook, 6 Scratchpad Mental Models, Machine Coding tips & pitfalls, and a copy-ready LLD Cheat Sheet.

[Start learning →](lld-course.html)

---

© 2026 TechToday.
