<!--
Source: os-course.html
Title: Operating Systems Course | TechToday
Description: A complete Operating Systems course from Basic mental models to Advanced kernel internals — processes, threads, scheduling, virtual memory, concurrency, IPC, file systems, I/O, security, containers and Linux performance debugging with interactive animations and runnable code.
Theme-color: #0b0d10
Stylesheets: os-study.css, ../../site-header.css
Scripts: os-study.js
-->

Navigation: [TechToday](../../index.html) · [← OS Courses](os-courses.html)

<a id="os-course"></a>

# Operating Systems

An operating system is the program that lies to every other program — and the lies are so consistent that we call them abstractions. Start with **Basic** (14 topics) for the everyday mental models, animations and Linux commands you meet every week, then continue to **Advanced** (34 topics) for kernel internals, edge cases, performance and production debugging. Press **Play** on any animation to watch the idea move.

> **Key idea**
>
> The whole subject answers one question: **how do you let many untrusting programs share one machine, without any of them noticing, breaking each other, or bringing the machine down?** Every mechanism below — processes, virtual memory, scheduling, file systems — is one answer, and every one costs something. There is no free abstraction; there is only a bill you are willing to pay.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What an Operating System Actually Does](#1-what-an-os-does)
2. [Processes](#2-processes)
3. [Threads](#3-threads)
4. [CPU Scheduling](#4-cpu-scheduling)
5. [The Address Space](#5-address-space)
6. [Virtual Memory & Paging](#6-virtual-memory-and-paging)
7. [The Memory Hierarchy](#7-memory-hierarchy)
8. [Synchronisation](#8-synchronisation)
9. [Deadlock](#9-deadlock)
10. [Talking Between Processes](#10-ipc-basics)
11. [Files & File Systems](#11-files-and-file-systems)
12. [I/O & Interrupts](#12-io-and-interrupts)
13. [Virtual Machines & Containers](#13-vms-and-containers)
14. [Basic Recap](#14-basic-recap)

**Advanced**

15. [Kernel Mode, User Mode and the Trap](#15-kernel-mode-and-traps)
16. [System Calls Under the Hood](#16-system-calls-internals)
17. [Kernel Architectures](#17-kernel-architectures)
18. [The Boot Sequence](#18-boot-sequence)
19. [Process Internals: fork, exec, wait & Zombies](#19-process-internals-fork-exec)
20. [Context Switching](#20-context-switching)
21. [Thread Models & Implementation](#21-thread-models)
22. [Scheduling Metrics & Classic Algorithms](#22-scheduling-metrics-and-algorithms)
23. [MLFQ and the Linux Scheduler (CFS / EEVDF)](#23-mlfq-and-linux-cfs-eevdf)
24. [Multiprocessor & NUMA Scheduling](#24-multiprocessor-scheduling)
25. [Locks Under the Hood](#25-locks-internals)
26. [Semaphores & Condition Variables](#26-semaphores-and-condvars)
27. [Classic Synchronisation Problems](#27-classic-synchronisation-problems)
28. [Deadlock Prevention, Avoidance & Detection](#28-deadlock-handling)
29. [Segmentation & Fragmentation](#29-segmentation-and-fragmentation)
30. [Multi-Level Page Tables & the TLB](#30-page-tables-and-tlb)
31. [Demand Paging, Swap & mmap](#31-demand-paging-and-mmap)
32. [Page Replacement Algorithms](#32-page-replacement)
33. [Thrashing, Working Set & OOM Killer](#33-thrashing-and-working-set)
34. [Memory Allocators](#34-memory-allocators)
35. [CPU Caches, MESI & False Sharing](#35-cpu-caches-and-coherence)
36. [Inter-Process Communication in Depth](#36-ipc-internals)
37. [Signals](#37-signals)
38. [VFS, File Descriptors & Open File Table](#38-vfs-and-descriptors)
39. [File System Implementation](#39-file-system-implementation)
40. [Crash Consistency & Journalling](#40-crash-consistency-and-journalling)
41. [The I/O Subsystem & Async I/O](#41-io-subsystem)
42. [Disks, SSDs & I/O Scheduling](#42-disks-ssds-and-io-scheduling)
43. [Protection & Security](#43-protection-and-security)
44. [Virtualisation & Containers Under the Hood](#44-virtualisation-and-containers-internals)
45. [Performance Debugging on Linux](#45-linux-performance-debugging)
46. [Cheat Sheet](#46-cheat-sheet)
47. [Pattern-Recognition Playbook](#47-pattern-recognition-playbook)
48. [Where to Go Next](#48-where-to-go-next)

---

<a id="basic"></a>

## Basic

The fourteen ideas every software engineer meets at work: processes, threads, scheduling, virtual memory, locks, deadlock, IPC, file systems, interrupts, and containers — each with a mental model, an animation, and runnable code. Stop here and you can already debug most production OS issues.

<a id="unit-1"></a>

## Unit 1 — Core Foundations & Processes

The privilege boundary that makes an operating system possible, and how the OS turns a few CPUs into many running programs.

<a id="1-what-an-os-does"></a>

## 1. What an Operating System Actually Does

- **Syscall round trip** `~1–2 µs` <!-- ok -->
- **Ordinary function call** `~1 ns` <!-- great -->
- **Context switch** `~1–5 µs` <!-- ok -->
- **Page fault from SSD** `~100 µs` <!-- bad -->

Before anything else you need one idea: **the CPU has two modes, and the boundary between them is the entire operating system**. In *user mode* your program can do arithmetic, call functions and touch its own memory. It cannot talk to a disk, map memory, or look at another process. In *kernel mode* everything is permitted. Your program crosses that boundary thousands of times a second, and every crossing is called a **system call**.

> **Analogy** 🏦
>
> **Picture it — the bank counter**
>
> You cannot walk into the vault. You fill in a slip, slide it under the glass, and a teller who *is* allowed in does the work and slides the result back. You never touch the money directly, you cannot see anyone else's account, and the teller checks every slip before acting on it. Your program is the customer; the kernel is the teller; the syscall is the slip.

Two facts follow immediately. First, the kernel is not "always running" — it is a library of handlers that runs *on your thread's time* when you call it, or on an interrupt when hardware demands it. Second, a program cannot choose where it lands inside the kernel: the `syscall` instruction jumps to an address the kernel registered at boot. That single restriction is the whole security model.

> **Interactive animation:** `syscall` — rendered by the page script in the HTML version.

Look at the latency strip at the top and most performance advice you have ever read becomes obvious. A syscall is a thousand function calls. That is why buffered I/O exists, why `io_uring` exists, why logging line-by-line to a file is slow, and why a chatty microservice is slower than a monolith doing the same work.

```python
import os

# Each of these crosses into the kernel via a system call (or vDSO fast path)
pid = os.getpid()
ppid = os.getppid()
print(type(pid).__name__, ppid > 0)   # int True

# Writing directly via fd 1 uses the write() syscall
written = os.write(1, b"hello from syscall\n")
# hello from syscall
print("bytes written:", written)      # bytes written: 19
```

<a id="what-the-kernel-gives-you"></a>

### The four abstractions

Everything in this course is one of four illusions, each hiding one scarce physical resource:

1. **The process** — Hides the fact that there are only a handful of CPUs. Your program believes it has one all to itself.
2. **The address space** — Hides physical memory. Your program believes it owns a private, contiguous range of addresses starting near zero.
3. **The file** — Hides the disk — and the network, the terminal, the mouse. Everything becomes a stream of bytes you can `read` and `write`.
4. **The thread** — Hides waiting. Blocking on I/O stops one thread, not the machine.

- **Strength — total isolation and portability** — Every program gets a clean virtual machine; a buggy process cannot scribble over another's memory or talk directly to the SSD.
- **Weakness — boundary overhead** — Crossing from user mode to kernel mode flushes pipelines and costs microseconds; doing it per byte destroys throughput.

> **Tip**
>
> When you get stuck on an OS question, ask *which illusion is leaking?* A slow program is usually the CPU illusion leaking (you are queued behind others) or the memory illusion leaking (you are faulting to disk). A wrong answer under load is usually the thread illusion leaking (two threads met on one variable).

> **Warning**
>
> **PID 1 is special.** The kernel starts exactly one user process at boot and everything else descends from it by `fork()`. If PID 1 exits, the kernel panics. This is why a container whose main process crashes takes the container with it — inside the container, your process *is* PID 1.

**Interview question**

*Why is `write()` of 1 byte in a loop 1,000 times dramatically slower than one `write()` of 1,000 bytes?*

Every `write()` syscall traps from user mode (ring 3) into kernel mode (ring 0), validates the file descriptor and buffer pointer, copies bytes into the page cache, and returns. Doing that 1,000 times pays the ~1–2 µs privilege-crossing tax 1,000 times instead of once. Standard libraries (`stdio` in C, `BufferedWriter` in Python) batch small writes in user-space RAM and flush them in one syscall.

**Answer — measuring buffered vs unbuffered writes**

```python
import io, os, time

path = "/tmp/os_buf_demo.bin"
fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o644)
for _ in range(1000):
    os.write(fd, b"x")                # 1000 syscalls
os.close(fd)

with open(path, "wb", buffering=4096) as f:
    for _ in range(1000):
        f.write(b"x")                 # 1 syscall on flush/close

print("final size:", os.path.getsize(path))   # final size: 1000
os.unlink(path)
```

```bash
# Count syscalls made by a command on Linux:
strace -c echo hello
# % time     seconds  usecs/call     calls    errors syscall
#  42.10    0.000080          16         5           mmap
#  ...
```

<a id="2-processes"></a>

## 2. Processes

- **Create (fork)** `~50–500 µs` <!-- ok -->
- **Isolation** `total` <!-- great -->
- **Communication** `needs the kernel` <!-- ok -->

A **program** is a file on disk: dead bytes. A **process** is that program in motion — code plus its memory, its open files, its registers, its place in the queue. The same program run twice is two processes that share nothing.

> **Analogy** 🍰
>
> **Picture it — a recipe and a kitchen**
>
> The recipe is the program. Baking it is the process: you have your own bowl, your own oven shelf, your own half-mixed batter, and your own place in the sequence of steps. Two people baking the same recipe are two processes. Neither can knock over the other's bowl, and each must be told where they are up to if they leave the kitchen and come back.

The kernel tracks all of that in one structure, the **process control block** (on Linux, `task_struct`): PID, state, registers, page-table pointer, file descriptor table, parent, credentials, accounting. When people say "the kernel switched processes", they mean it saved one of these and loaded another.

<a id="the-five-states"></a>

### The five states

At any instant a process is in exactly one state, and almost all of your intuition about performance comes from knowing which one.

> **Interactive animation:** `process-states` — rendered by the page script in the HTML version.

> **Key idea**
>
> Only two arrows in that diagram are the scheduler's *choice*: dispatch (ready → running) and preempt (running → ready). Every other transition is forced — by the program calling something blocking, or by hardware finishing something. When you tune a system you are almost always tuning how long processes sit in **ready**, or why they are sitting in **waiting**.

<a id="how-processes-are-born"></a>

### How processes are born

Unix does something that looks bizarre until you see the reason: creating a process and running a program are *two separate calls*. `fork()` duplicates the caller. `exec()` throws the current program away and loads a new one in its place. Every shell command you have ever typed is `fork`, then `exec`, then `wait`.

> **Interactive animation:** `fork-exec` — rendered by the page script in the HTML version.

The gap between the two calls is the payoff. In that window the child is still the parent's code, so it can rearrange the world its new program will wake up in — redirect `stdout`, close descriptors, drop privileges, enter a namespace — and the new program needs to know nothing about it. That is how shell redirection, pipes and containers are all built out of the same two calls.

- **Strength — fault isolation** — A segfault or memory leak in one process cannot corrupt another process's address space.
- **Weakness — heavier creation and IPC** — Spawning a process allocates a new page table and PCB; sharing data requires pipes, sockets, or shared memory.

> **Warning**
>
> **Two classic bugs live in `fork`.** First, `printf` before `fork` without flushing duplicates the buffered text — the buffer is process memory and gets copied. Second, forgetting `wait` leaves a **zombie**: the process is dead but its exit status keeps a slot in the process table. A long-running parent that never reaps eventually exhausts the PID space.

> **Interview**
>
> **"Isn't copying the whole address space on `fork` ruinously expensive?"** It would be, so it does not happen. `fork` copies the page *table* and marks every page read-only in both processes; the first write to a page traps and copies just that page. A `fork` of a 4 GB Redis costs kilobytes. You will meet Copy-on-Write in §6.

**Interview question**

*What does a `fork()` + `exec()` + `wait()` program print, and why does `fork()` return twice?*

`fork()` duplicates the calling process's execution context, so it returns once in the parent (with the child's positive PID) and once in the child (with `0`). Both halves resume from the exact next line. The child calls `execvp` to replace its image with the target program; the parent calls `waitpid` to block until the child exits and reap its status.

**Answer — fork, exec and wait**

```python
import os, sys

sys.stdout.flush()            # flush BEFORE fork so buffered text is not duplicated
pid = os.fork()               # returns TWICE - once per process

if pid == 0:
    os.execvp("echo", ["echo", "hello from child"])
    sys.exit(1)               # only reached if exec failed
else:
    _, status = os.waitpid(pid, 0)
    # hello from child
    print("child exited with", os.WEXITSTATUS(status))   # child exited with 0
```

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    fflush(stdout);              /* or the buffer gets duplicated */
    pid_t pid = fork();

    if (pid < 0) {
        perror("fork");
        return 1;
    }
    if (pid == 0) {              /* child */
        execlp("echo", "echo", "hello from child", NULL);
        perror("exec");          /* exec only returns on failure */
        _exit(1);
    }
    int status;
    waitpid(pid, &status, 0);    /* reap it, or it stays a zombie */
    /* hello from child */
    printf("child exited with %d\n", WEXITSTATUS(status));  /* child exited with 0 */
    return 0;
}
```

<a id="3-threads"></a>

## 3. Threads

- **Create** `~10–30 µs` <!-- good -->
- **Stack cost** `8 MB virtual, ~8 KB real` <!-- good -->
- **Isolation** `none` <!-- bad -->

A process bundles two unrelated things: a container of resources, and a thing that executes. Threads split them. Several threads share one address space, one file table, one set of permissions — but each has its own stack, registers and program counter.

> **Analogy** 👩‍🍳
>
> **Picture it — three cooks, one kitchen**
>
> Same worktop, same fridge, same pans. Each cook has their own hands and their own place in their own recipe. They finish faster than one cook could — right up until two of them reach for the same knife, or one salts a pot the other already salted. Everything good and everything terrifying about threads is in that sentence.

> **Interactive animation:** `threads` — rendered by the page script in the HTML version.

- **Strength — cheap and instant sharing** — Passing a megabyte between threads costs a pointer. Between processes it costs a copy through the kernel.
- **Weakness — no protection** — One wild pointer in one thread corrupts the others and kills the whole process. Processes fail alone; threads fail together.

> **Warning**
>
> **Threads are not a way to make slow code fast.** They help when the work is genuinely parallel (multiple cores, CPU-bound) or genuinely blocking (waiting on I/O). They do not help a single-core, single-dependency chain, and they never help an algorithm that is `O(n²)` when it could be `O(n log n)`. Fix the algorithm first; concurrency multiplies constant factors, not complexity classes.

**Interview question**

*Two threads each increment a shared counter 100,000 times. What is the final value, and how do you guarantee 200,000?*

Without a lock, almost never 200,000. `counter += 1` is not one instruction — it is load, add, store, and a thread can be preempted between any two of them. Both threads read the same old value, both add one, both write the same new value, and one increment vanishes. Wrapping the critical section in a mutex makes the three steps indivisible.

**Answer — the race, and the fix**

```python
import threading

counter = 0
lock = threading.Lock()

def bump_safe():
    global counter
    for _ in range(100_000):
        with lock:                # load, add, store become indivisible
            counter += 1

threads = [threading.Thread(target=bump_safe) for _ in range(2)]
for t in threads: t.start()
for t in threads: t.join()
print(counter)                    # 200000
```

```c
#include <stdio.h>
#include <pthread.h>

static long counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *bump(void *arg) {
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        counter++;                    /* critical section: keep it tiny */
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, bump, NULL);
    pthread_create(&b, NULL, bump, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("%ld\n", counter);         /* 200000 */
    return 0;
}
```

<a id="4-cpu-scheduling"></a>

## 4. CPU Scheduling

- **Linux time slice** `~1–10 ms` <!-- good -->
- **Switch cost** `~1–5 µs` <!-- ok -->
- **Cache re-warm** `often 10× the switch` <!-- bad -->

There are more runnable things than cores, so somebody must choose. The scheduler runs whenever a process blocks, exits, wakes, or has held the CPU too long, and answers one question: *who next?*

> **Analogy** ☕
>
> **Picture it — one barista, a queue, and a rule**
>
> Serve strictly in arrival order and the person ordering forty coffees blocks everyone behind them. Serve the quickest order first and the average wait drops — but the big order may never be served at all. Give everyone thirty seconds and pass the rest on, and nobody is stuck, but every switch costs you a moment of fumbling. Those three rules are FCFS, SJF and round robin, and the fumbling is the context switch.

Change the picker and nothing else, and the same four jobs finish in a completely different order with completely different average waits. Try each policy below.

> **Interactive animation:** `scheduling` — rendered by the page script in the HTML version.

| Policy | Picks | Good at | Fails when |
| --- | --- | --- | --- |
| FCFS | whoever arrived first | batch work, no starvation | one long job blocks everyone — the *convoy effect* |
| SJF / SRTF | the shortest remaining burst | provably the best average wait | you cannot know burst lengths; long jobs starve |
| Round robin | next in the queue, for one quantum | interactivity — everyone runs soon | quantum too small: all switching, no work |
| Priority | the most important arrived job | real-time and latency-critical work | starvation, unless you add ageing |
| MLFQ / CFS | whoever is furthest behind their fair share | mixed real workloads with no hints | needs tuning; can be gamed by yielding early |

Real systems do not use any of the textbook four directly. Linux's CFS — and its successor EEVDF (covered in depth in §23) — tracks how much CPU time each task has received relative to its weight and always runs the one that has fallen furthest behind. There is no fixed quantum: the slice shrinks as the number of runnable tasks grows, so latency stays bounded.

```python
# Compare average wait time of FCFS vs SJF for the same 3 jobs (all arriving at t=0)
jobs = [("A", 8), ("B", 2), ("C", 2)]

def avg_wait(order):
    t, waits = 0, []
    for _, burst in order:
        waits.append(t)
        t += burst
    return round(sum(waits) / len(waits), 2)

print("FCFS avg wait:", avg_wait(jobs))                        # FCFS avg wait: 6.0
print("SJF  avg wait:", avg_wait(sorted(jobs, key=lambda x: x[1])))  # SJF  avg wait: 2.0
```

- **Strength — fair sharing without cooperation** — Preemptive scheduling guarantees no runaway loop can freeze the machine.
- **Weakness — invisible cache damage** — Every context switch evicts hot lines from L1/L2 and TLB, costing far more than saving registers.

> **Warning**
>
> **Adding more threads does not always increase throughput.** Once runnable threads exceed physical cores, extra threads only increase run-queue wait and cache thrashing. Size CPU-bound pools to the core count (`nproc`).

**Interview question**

*Your service's p99 latency is terrible but every CPU sits at 40%. Where is the time going?*

Idle CPU with bad latency means your requests are not waiting for the CPU — they are in **waiting**, not **ready**. Something blocking is in the path: a synchronous disk write, a downstream call, a lock held across I/O, or a connection pool with fewer slots than concurrent requests. The scheduler is not your problem; find the blocking call.

**Answer — looking at thread states on Linux**

```bash
# What state is each thread in? R = running/ready, S = sleeping,
# D = uninterruptible sleep (almost always disk), Z = zombie.
ps -eLo pid,tid,stat,pcpu,wchan:24,comm | head -5
#   PID   TID STAT %CPU WCHAN                    COMMAND
#     1     1 Ss    0.0 ep_poll                  systemd
#   412   412 Sl    0.2 futex_wait_queue         python3

# Run-queue length: high 'r' = CPU-starved; high 'b' = blocked on I/O.
vmstat 1 2
# procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----
#  r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st
#  1  0      0 412040 120400 982100    0    0     2    14   45  112  8  2 90  0  0
```

---

<a id="unit-2"></a>

## Unit 2 — Memory Basics

How every process gets its own private memory, how pages replace contiguous slabs, and why the cache hierarchy governs speed.

<a id="5-address-space"></a>

## 5. The Address Space

- **Null page** `0x0 unmapped` <!-- great -->
- **Heap** `grows upward` <!-- good -->
- **Stack** `grows downward` <!-- good -->

Every process sees the same layout: code at the bottom, then initialised data, then a heap that grows upward, then a huge unmapped gap, then a stack that grows downward from the top. Two processes can both hold a pointer to `0x400000` and be looking at entirely different bytes.

> **Analogy** 📓
>
> **Picture it — identical blank notebooks**
>
> Every student gets a notebook numbered from page 1 to page 1,000,000. Everyone writes their table of contents at the front (`.text`, `.data`), their growing notes forward from the front (`heap`), and their scratch work backward from the back (`stack`). Page 42 in Alice's notebook has nothing to do with page 42 in Bob's notebook.

```text
high addresses
                ┌────────────────────────┐
                │ kernel (not yours)     │ ← same in every process, unreachable in user mode
                ├────────────────────────┤
                │ stack ↓                │ ← locals, return addresses; grows down
                │                        │
                │ (unmapped gap)         │ ← touch this and you get SIGSEGV
                │                        │
                │ heap ↑                 │ ← malloc / new; grows up
                ├────────────────────────┤
                │ .bss (zeroed globals)  │
                │ .data (initialised)    │
                │ .text (your code)      │ ← read-only and executable
                └────────────────────────┘
                low addresses (0x0 deliberately unmapped, so *NULL faults)
```

Why not just hand each process a real, contiguous slab of physical RAM? People tried. The result is **external fragmentation**: free memory exists, but in holes too small for the next request. Instead, the OS chops everything into fixed-size pages so contiguity is never required (we revisit segmentation and fragmentation in detail in §29).

```python
# Inspecting virtual address layout in Python: stack vs heap vs code
def demo():
    local_list = [1, 2, 3]            # object on the heap; reference on the stack
    print("same address space:", id(local_list) > 0)   # same address space: True
    print("pointer width (bytes):", (0).bit_length() or 8)  # pointer width (bytes): 8

demo()
```

- **Strength — clean protection per region** — `.text` is read-only and executable; the stack and heap are non-executable (NX), blocking basic code-injection exploits.
- **Weakness — unmapped touches crash immediately** — Dereferencing `NULL` or overflowing the stack into the guard page triggers `SIGSEGV`.

> **Warning**
>
> **Stack overflow is not a heap OOM.** The main thread's stack is usually capped at 8 MB (`ulimit -s`). Deep recursion hits the stack guard page and dies with `SIGSEGV` (or `RecursionError` in Python) even when the machine has 64 GB of free RAM.

**Interview question**

*Why is address `0x0` (`NULL`) deliberately left unmapped in every process's address space?*

So that dereferencing an uninitialised or null pointer immediately causes a hardware page fault that the kernel turns into `SIGSEGV`, crashing loudly at the exact bug site instead of silently reading or corrupting valid code or data at address zero.

**Answer — viewing a process's real memory segments on Linux**

```bash
# Every mapped region (code, heap, shared libs, stack) with rwxp permissions:
head -5 /proc/self/maps
# 55a8f2c00000-55a8f2c02000 r--p 00000000 08:01 131074  /usr/bin/head
# 55a8f2c02000-55a8f2c07000 r-xp 00002000 08:01 131074  /usr/bin/head
# ...
```

<a id="6-virtual-memory-and-paging"></a>

## 6. Virtual Memory & Paging

- **Page size** `4 KB` <!-- good -->
- **TLB hit** `~1 cycle` <!-- great -->
- **TLB miss (page walk)** `~100 cycles` <!-- ok -->
- **Fault to SSD** `~100 µs` <!-- bad -->

Every address your program uses is **virtual**. Hardware — the memory management unit (MMU) — translates it on every single access, using a per-process **page table** the kernel maintains. This one indirection buys isolation, relocation, sharing, swapping and lazy allocation all at once.

> **Analogy** 🏨
>
> **Picture it — hotel room numbers**
>
> Every guest is told they are in room 1, 2, 3. The front desk keeps a private map from each guest's numbering to the actual doors, which are scattered across four floors. Guests never collide, the hotel can move you overnight without telling you, and two guests can be shown to the same room deliberately when they are meant to share. The map is the page table.

> **Interactive animation:** `page-translation` — rendered by the page script in the HTML version.

Note what the animation does *not* translate: the offset. Because a standard page is 4,096 bytes (`2¹²`), the low 12 bits pass straight through and only the top bits (the virtual page number, VPN) are looked up. That is the entire reason page sizes are powers of two.

```python
# Splitting a virtual address into Virtual Page Number (VPN) and 12-bit offset
vaddr = 0x12345
vpn, offset = divmod(vaddr, 4096)
print(f"vpn={hex(vpn)} offset={hex(offset)}")   # vpn=0x12 offset=0x345
```

<a id="the-page-fault"></a>

### The page fault is a feature

When a page table entry says `valid = 0`, the hardware traps to the kernel. Beginners read that as an error; it is in fact the hook that makes most of the system work:

1. **Lazy allocation** — `malloc` of 1 GB touches no physical memory. Pages appear on first write.
2. **Demand paging** — An executable is mapped, not loaded. Its pages arrive from disk as they are first executed.
3. **Copy-on-write** — Shared pages are marked read-only; the first write makes a private copy.
4. **Swapping** — A cold page is written to disk and its entry invalidated. Touching it brings it back.
5. **mmap'd files** — File contents appear as memory. Reads fault the data in; the page cache and your address space are the same pages.
6. **And the error case** — No mapping at all → `SIGSEGV`. Same mechanism, different verdict.

> **Interactive animation:** `copy-on-write` — rendered by the page script in the HTML version.

- **Strength — zero external fragmentation and instant `fork()`** — Any free physical frame fits any virtual page, and Copy-on-Write lets processes share gigabytes until written.
- **Weakness — translation overhead and thrashing** — A TLB miss triggers a multi-level memory walk (§30), and overcommitting RAM causes constant disk faults (§33).

> **Warning**
>
> **Thrashing** happens when the set of pages processes actively need exceeds physical RAM. Every fault evicts a page that is about to be needed, so the machine spends all its time paging and almost none computing: CPU near zero, disk at 100%, everything unresponsive. The only real fixes are fewer processes or more RAM.

**Interview question**

*Your process shows 12 GB of virtual memory (`VSZ`) but the machine has 8 GB of RAM and is not swapping. How?*

Because virtual size (`VSZ`) counts *reservations*, and resident size (`RSS`) counts real physical frames currently mapped in RAM. Allocated-but-untouched pages, memory-mapped files, and shared libraries all inflate `VSZ`. Only `RSS` consumes RAM — and even `RSS` over-counts shared pages, which is why `PSS` (Proportional Set Size) is more accurate.

**Answer — proving lazy allocation with `mmap`**

```python
import mmap

# Reserve 4 GiB of virtual address space. No RAM is consumed until written.
region = mmap.mmap(-1, 4 * 1024 ** 3)

def kb(field):
    for line in open("/proc/self/status"):
        if line.startswith(field):
            return line.split()[1]

print("VmSize:", kb("VmSize"))     # VmSize: ~4200000 (kB - the promise)
print("VmRSS :", kb("VmRSS"))      # VmRSS : ~12000   (kB - the reality)

region[0] = 1                      # one write -> faults in exactly one 4 KB page
print("VmRSS :", kb("VmRSS"))      # VmRSS : ~12004   (up by 4 kB, not 4 GiB)
```

```bash
# VSZ is the promise, RSS is the bill:
ps -o pid,vsz,rss,comm -p $$
#   PID    VSZ   RSS COMMAND
#  1024  12480  5120 bash

# Check major page faults (real disk I/O):
pidstat -r -p $$ 1 1
# 12:00:01  UID   PID  minflt/s  majflt/s     VSZ     RSS  %MEM  Command
# 12:00:02 1000  1024      0.00      0.00   12480    5120  0.03  bash
```

<a id="7-memory-hierarchy"></a>

## 7. The Memory Hierarchy

- **L1 cache hit** `~1 ns` <!-- great -->
- **L3 cache hit** `~15 ns` <!-- good -->
- **Main memory (RAM)** `~100 ns` <!-- ok -->
- **NVMe SSD read** `~100 µs` <!-- bad -->

The OS and hardware spend enormous effort keeping your data near the top of a ladder whose rungs are orders of magnitude apart. Once you have internalised the distances, half of systems performance is obvious.

> **Analogy** 📚
>
> **Picture it — desk, bookshelf, library, warehouse**
>
> Reaching for a note on your desk (L1) takes one second. Standing up to grab a book from your shelf (RAM) takes two minutes. Walking to the campus library (SSD) takes a full day. Ordering from another city (network) takes a month. Good programs keep today's notes on the desk.

> **Interactive animation:** `memory-hierarchy` — rendered by the page script in the HTML version.

> **Key idea**
>
> Two properties make caching work at every level, and they are the same two: **temporal locality** (what you touched, you will touch again) and **spatial locality** (what is next to it, you will touch next). Iterating an array row-wise is fast and column-wise is slow for exactly this reason, and it is the same reason the page cache, the TLB, readahead and branch predictors all exist.

```python
# Row-major traversal visits contiguous memory (spatial locality)
n = 100
grid = [[1] * n for _ in range(n)]
row_sum = sum(grid[r][c] for r in range(n) for c in range(n))
print("row_sum:", row_sum)        # row_sum: 10000
```

- **Strength — near-L1 speed at RAM capacity** — Real workloads hit L1/L2 >95% of the time because of locality.
- **Weakness — pointer chasing defeats prefetchers** — Linked lists and scattered heap objects jump across cache lines, stalling the CPU for 100 ns per hop.

> **Warning**
>
> **Big-O hides cache behaviour.** A contiguous array (`vector`) scanned linearly in `O(n)` frequently beats a pointer-heavy linked list or balanced tree for small-to-medium `n` because hardware prefetchers stream 64-byte cache lines effortlessly.

**Interview question**

*Why can iterating over a 2D array column-by-column be 5–10× slower than row-by-row in C?*

In C, 2D arrays are stored in row-major order, so `a[r][c]` and `a[r][c+1]` sit side by side inside the same 64-byte cache line. Scanning row-by-row gets 15 free cache hits after every 1 miss. Scanning column-by-column jumps by an entire row stride on every step, causing a cache miss on almost every single element.

**Answer — inspecting cache sizes on Linux**

```bash
# View L1, L2, L3 cache sizes and line size:
lscpu | grep -i cache
# L1d cache:                       256 KiB (8 instances)
# L1i cache:                       256 KiB (8 instances)
# L2 cache:                        4 MiB (8 instances)
# L3 cache:                        16 MiB (1 instance)
```

---

<a id="unit-3"></a>

## Unit 3 — Concurrency & Communication

Coordinating threads and processes that share data, without corrupting it or freezing.

<a id="8-synchronisation"></a>

## 8. Synchronisation

- **Uncontended mutex** `~20 ns` <!-- great -->
- **Contended mutex** `~2 µs` <!-- ok -->
- **Atomic increment** `~5 ns` <!-- great -->

A **race condition** is any situation where the result depends on timing. The cause is almost always the same: an operation that looks atomic in your source is several instructions in the machine, and a thread can be stopped between any two of them.

> **Analogy** 🚻
>
> **Picture it — the single-occupancy toilet**
>
> One room, one lock, one key. You do not negotiate with the queue and you do not check whether anyone is inside — you try the handle. If it is locked you wait; when the occupant leaves, the next person gets in. A mutex is that lock, the room is the critical section, and the cardinal sin is going in and never coming out.

> **Interactive animation:** `race-condition` — rendered by the page script in the HTML version.

| Primitive | Answers | Use when |
| --- | --- | --- |
| **Mutex** | "only one at a time" | protecting shared mutable state; the default choice |
| **Semaphore** | "at most N at a time" | counting a resource — free buffer slots, connection pool |
| **Condition variable** | "wait until this becomes true" | a thread must sleep until another changes state |
| **RW lock** | "many readers or one writer" | reads vastly outnumber writes *and* sections are long |
| **Atomic** | "this one word, indivisibly" | counters and flags — no kernel involvement at all |
| **Spinlock** | "busy-wait, do not sleep" | kernel code holding a lock for nanoseconds on another core |

> **Tip**
>
> A mutex that is contended puts the loser to *sleep*, which costs a syscall and a context switch — perhaps 2 µs. A spinlock burns the CPU instead. Modern Linux mutexes (`futex`, §25) stay entirely in user space when uncontended and only enter the kernel on contention.

```python
import queue, threading

# Bounded queue: put() blocks when full, providing built-in back-pressure
work = queue.Queue(maxsize=3)
done = []

def producer():
    for i in range(4):
        work.put(i)
    work.put(None)                # sentinel to stop consumer

def consumer():
    while (item := work.get()) is not None:
        done.append(item)

t1, t2 = threading.Thread(target=producer), threading.Thread(target=consumer)
t1.start(); t2.start(); t1.join(); t2.join()
print("handled:", done)           # handled: [0, 1, 2, 3]
```

- **Strength — deterministic correctness** — Locks turn arbitrary thread interleavings into serialisable critical sections.
- **Weakness — serialisation bottleneck** — Holding a lock across I/O or a slow loop turns a 16-core machine into a 1-core machine.

> **Warning**
>
> **Never hold a lock while doing network or disk I/O.** Copy the tiny piece of shared state you need, release the lock, then perform the slow I/O outside the critical section.

**Interview question**

*Why must a producer–consumer queue be bounded — why not let the producer run free?*

Because an unbounded queue converts a throughput mismatch into a memory leak. If the producer is even 1% faster than the consumer, the queue grows without limit until the OOM killer terminates the process — far from the actual bug. A bounded buffer turns that into **back-pressure**: the producer blocks, the slowdown propagates upstream, and the system degrades gracefully instead of collapsing.

**Answer — bounded buffer with back-pressure in C**

```c
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>

#define N 4
static int buf[N], in = 0, out = 0, total = 0;
static sem_t empty, full;
static pthread_mutex_t mtx = PTHREAD_MUTEX_INITIALIZER;

static void *producer(void *arg) {
    for (int i = 1; i <= 4; i++) {
        sem_wait(&empty);                 /* 1. claim a free slot FIRST */
        pthread_mutex_lock(&mtx);         /* 2. THEN lock the buffer    */
        buf[in] = i; in = (in + 1) % N;
        pthread_mutex_unlock(&mtx);
        sem_post(&full);                  /* 3. announce an item        */
    }
    return NULL;
}

static void *consumer(void *arg) {
    for (int i = 1; i <= 4; i++) {
        sem_wait(&full);
        pthread_mutex_lock(&mtx);
        total += buf[out]; out = (out + 1) % N;
        pthread_mutex_unlock(&mtx);
        sem_post(&empty);
    }
    return NULL;
}

int main(void) {
    sem_init(&empty, 0, N); sem_init(&full, 0, 0);
    pthread_t p, c;
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, NULL);
    pthread_join(p, NULL); pthread_join(c, NULL);
    printf("sum=%d\n", total);            /* sum=10 */
    return 0;
}
```

<a id="9-deadlock"></a>

## 9. Deadlock

- **Required conditions** `all 4 simultaneously` <!-- bad -->
- **Best prevention** `global lock order` <!-- great -->
- **Database strategy** `detect & abort victim` <!-- good -->

Deadlock occurs when two or more threads wait forever for resources held by each other. It requires **four Coffman conditions** to hold simultaneously — break any one and deadlock becomes impossible:

1. **Mutual exclusion** — the resource cannot be shared.
2. **Hold and wait** — a thread holds one resource while requesting another.
3. **No preemption** — the resource cannot be taken away by force.
4. **Circular wait** — a cycle of threads each waiting on the next.

> **Analogy** 🚦
>
> **Picture it — gridlock at a four-way junction**
>
> Four cars each edge into the box and each now blocks the one that would let them out. Nobody has crashed, nobody is at fault, and nobody can move. Only three things resolve it: don't enter the box unless your exit is clear (prevent hold-and-wait), agree a fixed order of precedence (prevent circular wait), or someone reverses (preemption).

> **Interactive animation:** `deadlock` — rendered by the page script in the HTML version.

```python
import threading

lock_a, lock_b = threading.Lock(), threading.Lock()

# Break circular wait by ALWAYS acquiring locks in the same global order
def transfer(first, second):
    first, second = sorted([first, second], key=id)
    with first:
        with second:
            return "ok"

print("ordered:", transfer(lock_b, lock_a))   # ordered: ok
```

- **Strength — lock ordering costs zero runtime overhead** — Sorting locks by ID or address makes circular wait mathematically impossible without extra retries.
- **Weakness — hard to enforce across third-party callbacks** — Invoking user callbacks while holding an internal lock is the #1 cause of surprise deadlocks.

> **Warning**
>
> **A hung service is usually a missing timeout, not a deadlock.** Take a thread dump (`py-spy dump`, `jstack`, `gdb thread apply all bt`) first: deadlock shows a cycle of threads holding and waiting on locks; a missing timeout shows every thread blocked on the same external socket.

**Interview question**

*How do you debug a deadlocked production service, and what are the four classic strategies for dealing with deadlock?*

First capture a thread dump to see the wait-for cycle. The four strategies are: (1) **Prevention** — break one Coffman condition (e.g., global lock ordering breaks circular wait); (2) **Avoidance** — Banker's algorithm checks safety before granting (§28); (3) **Detection & recovery** — let it happen, find the cycle, abort a victim (used by databases); (4) **Ostrich algorithm** — ignore rare deadlocks and let the operator restart (used by general-purpose OSes).

**Answer — deadlock-free lock acquisition with `try_lock` backoff**

```python
import threading, time

a, b = threading.Lock(), threading.Lock()

def acquire_both(first, second):
    while True:
        with first:
            if second.acquire(blocking=False):
                try:
                    return "acquired both"
                finally:
                    second.release()
        time.sleep(0.001)         # release first and back off -> breaks hold-and-wait

print(acquire_both(a, b))         # acquired both
```

<a id="10-ipc-basics"></a>

## 10. Talking Between Processes

- **Pipe / Socket** `2 copies (kernel buffer)` <!-- ok -->
- **Shared memory** `0 copies (fastest)` <!-- great -->
- **Signal** `1 integer (async)` <!-- good -->

Isolation is the point of a process, so any communication has to be deliberate and has to go through the kernel. The mechanisms differ mostly in *how many copies* the data makes.

> **Analogy** 📮
>
> **Picture it — passing notes vs sharing a whiteboard**
>
> Pipes and sockets are like slipping a note through a mail slot: the kernel carries it safely from one room to the other, in order, so nobody overwrites anyone else's handwriting. Shared memory is knocking a hole in the wall and sharing one whiteboard: instant, zero copying, but now you need a rule for who holds the marker.

| Mechanism | Shape | Copies | Reach for it when |
| --- | --- | --- | --- |
| **Pipe** | byte stream, one direction | 2 | parent to child; shell pipelines |
| **Named pipe (FIFO)** | byte stream, via a path | 2 | unrelated processes on one machine |
| **Unix domain socket** | stream or datagram, bidirectional | 2 | the default for local IPC — can pass file descriptors |
| **TCP socket** | stream over a network | 2+ | the processes may be on different machines |
| **Shared memory** | a shared page mapping | 0 | bulk data, lowest possible latency — you supply the locking |
| **Signal** | one integer, asynchronous | — | notification only; not for data |

> **Key idea**
>
> **Shared memory is the only zero-copy option, and the only one with no built-in synchronisation.** Everything else is a queue with a kernel in the middle doing the ordering for you. That is the trade in one line: pay for copies and get correctness, or take the speed and own the locking yourself.

```python
import os

r, w = os.pipe()                  # r and w are plain integer file descriptors
os.write(w, b"ping\n")
os.close(w)                       # closing write end signals EOF to the reader
print("pipe:", os.read(r, 64).decode().strip())   # pipe: ping
os.close(r)
```

- **Strength — pipes give automatic back-pressure** — A Linux pipe buffer is 64 KB; when full, the writer automatically sleeps until the reader drains it.
- **Weakness — forgotten open ends cause hangs** — A reader only sees EOF when the *last* process holding the write end closes it.

> **Warning**
>
> **Always close unused pipe ends after `fork()`.** If the parent keeps the write end open, a child running `wc -l` will wait for EOF forever and hang the pipeline.

**Interview question**

*What actually happens when you type `ls | wc -l` in a shell?*

The shell calls `pipe()` to allocate a kernel buffer with read and write descriptors, then forks twice. In child 1 it calls `dup2(w, 1)` so `stdout` points to the pipe, closes both pipe descriptors, and `exec`s `ls`. In child 2 it calls `dup2(r, 0)` so `stdin` points to the pipe, closes both, and `exec`s `wc -l`. Finally, the parent closes both ends and `wait`s on both children.

**Answer — building a pipeline by hand**

```python
import os

r, w = os.pipe()

if os.fork() == 0:                # child 1: becomes `echo`
    os.close(r)
    os.dup2(w, 1)                 # stdout -> pipe write end
    os.close(w)
    os.execvp("printf", ["printf", "a\nb\nc\n"])

if os.fork() == 0:                # child 2: becomes `wc -l`
    os.close(w)
    os.dup2(r, 0)                 # stdin <- pipe read end
    os.close(r)
    os.execvp("wc", ["wc", "-l"])

os.close(r); os.close(w)          # ESSENTIAL: let wc see EOF
os.wait(); os.wait()
#        3
```

```bash
# The same pipeline via the shell:
printf "a\nb\nc\n" | wc -l
#        3
```

---

<a id="unit-4"></a>

## Unit 4 — Storage, I/O, Isolation & Recap

Persistent files, talking to devices, isolating whole systems from each other, and a one-screen recap of everything in Basic.

<a id="11-files-and-file-systems"></a>

## 11. Files & File Systems

- **Metadata record** `inode (no filename)` <!-- good -->
- **Write path** `RAM page cache first` <!-- great -->
- **Durability guarantee** `fsync()` <!-- ok -->

A file is the OS's second great lie: a named, arbitrarily long, byte-addressable stream, built on a device that only understands fixed-size blocks at fixed addresses. The structure that maintains the fiction is the **inode**.

> **Analogy** 📇
>
> **Picture it — a library card catalogue**
>
> The book's catalogue card (the inode) lists its shelf locations, page count, and permissions — but *not* its title on the cover. The directory is just a sheet mapping titles to card numbers. Two titles pointing to the same card number are **hard links**; the book is only thrown out when every title is erased *and* nobody currently has it checked out.

> **Interactive animation:** `inode` — rendered by the page script in the HTML version.

> **Key idea**
>
> The inode holds everything about a file *except its name*. A directory is simply a file whose contents are `(name → inode number)` pairs. That one design decision explains hard links, why renaming within a file system is instant regardless of file size, and why deleting an open file frees nothing until the last descriptor closes.

<a id="the-descriptor-chain"></a>

### What a file descriptor really is

```text
your process                    the kernel                        the file system
┌───────────┐                   ┌──────────────────┐              ┌────────────┐
│ fd 0 ─────┼──────────────────▶│ open file entry  │─────────────▶│ inode 8421 │
│ fd 1 ─────┼──────────────────▶│ offset, flags    │              │ size, mode │
│ fd 3 ─────┼──┐                └──────────────────┘              │ blocks[]   │
└───────────┘  │                        ▲                         └────────────┘
               │                        │                                ▲
               └────────────────────────┘ (dup2 shares this)             │
                                (a second open() makes a new entry pointing here)
```

Three levels, and each one explains a behaviour. `dup2` makes two descriptors share an *open file entry*, so they share the offset. Two separate `open()` calls make two entries with independent offsets pointing at the same inode. And the inode's link count plus open-reference count decides when the blocks are freed.

```python
import os, tempfile

with tempfile.TemporaryDirectory() as d:
    a, b = os.path.join(d, "a.txt"), os.path.join(d, "b.txt")
    with open(a, "w") as f:
        f.write("hello")
    os.link(a, b)                 # hard link: two names, one inode
    sa, sb = os.stat(a), os.stat(b)
    print("same inode:", sa.st_ino == sb.st_ino, "links:", sa.st_nlink)
    # same inode: True links: 2
    os.unlink(a)                  # removes name 'a', NOT the data
    print("b still readable:", open(b).read(), "links:", os.stat(b).st_nlink)
    # b still readable: hello links: 1
```

- **Strength — page cache makes file I/O fast** — Ordinary reads and writes hit RAM first; hot files run at memory speed.
- **Weakness — buffered writes are volatile** — Until `fsync()` returns, a power cut can lose data that `write()` already acknowledged.

> **Warning**
>
> **Deleting a huge log file with `rm` may not free disk space.** If a running daemon still holds an open file descriptor to that inode, the blocks stay allocated until the process closes the fd or restarts.

**Interview question**

*You delete a 40 GB log file with `rm`, but `df` still shows the disk 100% full. Why, and how do you reclaim the space?*

Because `rm` removes a directory entry (name), dropping the inode's link count to 0, while the daemon's open file descriptor keeps the inode's in-memory reference count above 0. Restart or signal the daemon to reopen its logs — or, if you cannot restart it, truncate the open descriptor via `/proc/<pid>/fd/<n>`.

**Answer — finding and reclaiming deleted-but-open files on Linux**

```bash
# Find files that are deleted but still held open ("df vs du disagree"):
lsof +L1
# COMMAND   PID USER   FD   TYPE DEVICE    SIZE/OFF NLINK NODE NAME
# nginx    1234 root    7w   REG    8,1 42949672960     0 8421 /var/log/access.log (deleted)

# Reclaim the space immediately without restarting the process:
: > /proc/1234/fd/7
```

<a id="12-io-and-interrupts"></a>

## 12. I/O & Interrupts

- **Polling** `burns CPU checking device` <!-- bad -->
- **Interrupt** `hardware signals kernel` <!-- good -->
- **DMA** `device writes RAM directly` <!-- great -->

Devices are thousands to millions of times slower than the CPU, so the OS never waits for them by asking in a tight loop. It starts the operation, runs another process, and lets the device tap it on the shoulder when finished. That tap is an **interrupt**: the hardware's way of calling a function inside the kernel.

> **Analogy** 🛎️
>
> **Picture it — a doorbell vs peering out the window**
>
> Polling is walking to the front door every five seconds to see if your package arrived. An interrupt is working at your desk until the doorbell rings. DMA (Direct Memory Access) is letting the courier place the boxes straight into your garage and ring the bell only once the whole truck is unloaded.

> **Interactive animation:** `interrupt` — rendered by the page script in the HTML version.

> **Tip**
>
> Interrupt handlers run with interrupts disabled on that core, so they must be short. Linux splits them in two: a *top half* that acknowledges the device and queues work, and a *bottom half* (softirq or kernel thread) that does the real processing later. When a 100 Gbps NIC delivers millions of packets a second, the driver switches to **polling** (NAPI) under load — the one case where busy-waiting wins.

<a id="blocking-vs-async"></a>

### Blocking, non-blocking, and the event loop

1. **Blocking** — One thread per connection. Simple, and the thread sleeps for free — but 10,000 connections means 10,000 stacks and heavy scheduler overhead.
2. **Non-blocking + readiness (`epoll` / `kqueue`)** — Ask the kernel "which of these 10,000 descriptors are ready now?", then do only that work on one thread.
3. **Completion-based (`io_uring` / IOCP)** — Submit operations into a shared ring buffer and collect completions with almost zero syscalls (§41).

```python
import os, selectors

# Multiplexing readiness with the OS selector (epoll on Linux, kqueue on macOS)
r, w = os.pipe()
sel = selectors.DefaultSelector()
sel.register(r, selectors.EVENT_READ)

os.write(w, b"ready")
events = sel.select(timeout=1.0)
for key, _ in events:
    print("read via selector:", os.read(key.fd, 32).decode())   # read via selector: ready

sel.close(); os.close(r); os.close(w)
```

- **Strength — interrupts + DMA keep the CPU free for compute** — High-throughput storage and networking run in parallel with user code.
- **Weakness — blocking inside an event loop stalls every connection** — Never mix blocking disk/network calls into a single-threaded readiness loop.

> **Warning**
>
> **Spinning-disk intuition does not apply to SSDs.** On an HDD, elevator scheduling reorders requests to minimise arm seek time; on an NVMe SSD there is no arm, so the right Linux I/O scheduler is usually `none` (§42).

**Interview question**

*Why can a single-threaded `nginx` or Node.js server handle 100,000 concurrent connections when a thread-per-connection server struggles?*

Because most connections are idle (waiting on network bytes). With `epoll`/`kqueue`, one thread registers all 100,000 sockets with the kernel and sleeps until the kernel hands back only the handful of sockets that actually have bytes ready — avoiding 100,000 thread stacks and constant context switching.

**Answer — checking interrupt rates on Linux**

```bash
# Per-CPU interrupt counts by device (NICs, NVMe, timer):
head -4 /proc/interrupts
#            CPU0       CPU1
#   0:         42          0   IO-APIC   2-edge      timer
#  29:     184210      92104   PCI-MSI   nvme0q1
```

<a id="13-vms-and-containers"></a>

## 13. Virtual Machines & Containers

- **VM startup** `seconds (own kernel)` <!-- ok -->
- **Container startup** `milliseconds (shared kernel)` <!-- great -->
- **Container boundary** `namespaces + cgroups` <!-- good -->

The OS virtualises the CPU and memory for processes. Virtual machines and containers push that same idea one level further — and they are far less similar than marketing suggests.

> **Analogy** 🏠
>
> **Picture it — detached houses vs apartment flats**
>
> A virtual machine is a detached house: its own foundation, plumbing, electrical panel, and roof (its own guest kernel). A container is an apartment flat: locked doors and separate utility meters (namespaces and cgroups), but every flat shares the same building plumbing (the host kernel).

<figure class="figure">
    <svg viewBox="0 0 640 260" role="img"
        aria-label="Side by side comparison: a virtual machine stack with a hypervisor and two guest kernels, versus a container stack sharing one host kernel">
        <text x="160" y="20" class="n-sub">virtual machines</text>
        <text x="480" y="20" class="n-sub">containers</text>

        <rect x="30" y="30" width="120" height="34" rx="6" class="n-cmp" stroke-width="2" />
        <text x="90" y="47" class="n-label n-label-dark" style="font-size:12px">app A</text>
        <rect x="170" y="30" width="120" height="34" rx="6" class="n-cmp" stroke-width="2" />
        <text x="230" y="47" class="n-label n-label-dark" style="font-size:12px">app B</text>

        <rect x="30" y="72" width="120" height="34" rx="6" class="n-act" stroke-width="2" />
        <text x="90" y="89" class="n-label n-label-dark" style="font-size:11px">guest kernel</text>
        <rect x="170" y="72" width="120" height="34" rx="6" class="n-act" stroke-width="2" />
        <text x="230" y="89" class="n-label n-label-dark" style="font-size:11px">guest kernel</text>

        <rect x="30" y="114" width="260" height="34" rx="6" class="n-idle" stroke-width="2" />
        <text x="160" y="131" class="n-label" style="font-size:12px">hypervisor</text>
        <rect x="30" y="156" width="260" height="34" rx="6" class="n-idle" stroke-width="2" />
        <text x="160" y="173" class="n-label" style="font-size:12px">host kernel</text>
        <rect x="30" y="198" width="260" height="34" rx="6" class="n-idle" stroke-width="2" />
        <text x="160" y="215" class="n-label" style="font-size:12px">hardware</text>

        <rect x="350" y="30" width="120" height="34" rx="6" class="n-cmp" stroke-width="2" />
        <text x="410" y="47" class="n-label n-label-dark" style="font-size:12px">app A</text>
        <rect x="490" y="30" width="120" height="34" rx="6" class="n-cmp" stroke-width="2" />
        <text x="550" y="47" class="n-label n-label-dark" style="font-size:12px">app B</text>

        <rect x="350" y="72" width="120" height="34" rx="6" class="n-done" stroke-width="2" />
        <text x="410" y="89" class="n-label n-label-dark" style="font-size:11px">namespaces</text>
        <rect x="490" y="72" width="120" height="34" rx="6" class="n-done" stroke-width="2" />
        <text x="550" y="89" class="n-label n-label-dark" style="font-size:11px">namespaces</text>

        <rect x="350" y="114" width="260" height="76" rx="6" class="n-idle" stroke-width="2" />
        <text x="480" y="152" class="n-label" style="font-size:12px">one shared host kernel</text>
        <rect x="350" y="198" width="260" height="34" rx="6" class="n-idle" stroke-width="2" />
        <text x="480" y="215" class="n-label" style="font-size:12px">hardware</text>

        <text x="160" y="252" class="n-sub">boots in seconds · isolates completely</text>
        <text x="480" y="252" class="n-sub">starts in milliseconds · shares the kernel</text>
    </svg>
    <figcaption class="viz-caption">The whole difference is the middle row: a VM brings its own kernel, a container borrows the host's. Everything else — startup time, memory overhead, blast radius — follows from that one fact.</figcaption>
</figure>

A container is not a lightweight VM. It is an ordinary Linux process with three kernel features applied to it:

1. **Namespaces** — change what the process can *see*: separate PID, mount, network, user, UTS and IPC views. Inside its PID namespace your process is PID 1, so it must handle signals and reap children.
2. **cgroups** — limit what it can *use*: CPU shares, memory ceiling, I/O bandwidth. Exceed the memory limit and the kernel OOM-kills your process (exit code `137` = `128 + 9` for `SIGKILL`).
3. **Union file system (OverlayFS)** — layered, copy-on-write images: share read-only layers and copy a file only when written.

```bash
# Create an isolated PID + mount namespace on Linux without Docker:
unshare --fork --pid --mount-proc bash -c 'echo "My PID inside namespace: $$"'
# My PID inside namespace: 1
```

- **Strength — near-native speed and millisecond startup** — Containers add almost zero CPU or memory overhead because there is no second kernel.
- **Weakness — shared kernel blast radius** — A kernel exploit in one container compromises the entire host; multi-tenant clouds layer microVMs (Firecracker) or gVisor on top.

> **Warning**
>
> **Exit code 137 means the Linux OOM killer sent `SIGKILL` (signal 9).** Check `dmesg -T | grep -i oom` or the container's cgroup memory limit rather than looking for an unhandled exception in your application logs.

**Interview question**

*Why is a container not a security boundary in the same way a VM is?*

Because every container on a host makes syscalls directly to the *same host kernel*. One kernel vulnerability reachable through a syscall is a route out of every container on that machine. A VM guest would have to break its guest kernel *and* escape the hypervisor. That is why Firecracker microVMs, Kata Containers, and gVisor exist for untrusted multi-tenant workloads (§44).

**Answer — inspecting a container's namespaces and cgroup limit on Linux**

```bash
# List the namespaces a process belongs to:
ls -l /proc/self/ns | head -4
# lrwxrwxrwx 1 root root 0 cgroup -> cgroup:[4026531835]
# lrwxrwxrwx 1 root root 0 ipc    -> ipc:[4026532241]
# lrwxrwxrwx 1 root root 0 mnt    -> mnt:[4026532239]

# Read the cgroup v2 memory limit (in bytes, or "max" if unlimited):
cat /sys/fs/cgroup/memory.max
# 536870912
```

<a id="14-basic-recap"></a>

## 14. Basic Recap

You now have the complete everyday mental model of an operating system. Every mechanism in Basic is one of three moves: **add a level of indirection** (page tables, file descriptors, the trap table), **cache the expensive thing** (TLB, L1–L3, page cache), or **do it lazily** (demand paging, copy-on-write, delayed allocation).

| Mechanism | Hides | Core trick | Main cost |
| --- | --- | --- | --- |
| **System call** | Hardware privileges | Trap from ring 3 to ring 0 | `~1–2 µs` boundary crossing |
| **Process** | Few CPUs | Save/restore PCB; separate address space | Switch cost & memory per process |
| **Thread** | Waiting on I/O | Share address space; private stack | No isolation; race conditions |
| **Scheduler** | The run queue | Preempt on timer; track fair share | Cold caches after switch |
| **Virtual memory** | Physical RAM | Translate VPN → PFN via page table + TLB | TLB misses; page faults |
| **Copy-on-write** | Cost of `fork()` | Share read-only; copy page on first write | Minor fault on first write |
| **Mutex / Lock** | Thread interleaving | Atomic test + futex sleep on contention | Serialisation; deadlock risk |
| **Pipe / Socket** | Process isolation | Kernel-buffered byte stream | 2 copies; back-pressure |
| **File & inode** | Disk blocks | Separate name (dir) from metadata (inode) | Page cache volatility without `fsync` |
| **Interrupt & DMA** | Slow devices | Hardware signals kernel; DMA fills RAM | Handler limits; polling under extreme load |
| **Container** | Rest of the host | Namespaces + cgroups + OverlayFS | Shared kernel security boundary |

### You can now…

1. **Diagnose latency vs CPU issues** — distinguish CPU-starved (`R` state, high `vmstat r`) from I/O- or lock-blocked (`D`/`S` state) processes.
2. **Reason about memory numbers** — explain why `VSZ` can exceed physical RAM, why `RSS` matters, and how thrashing destroys throughput.
3. **Prevent concurrency bugs** — protect shared state with mutexes, apply bounded-queue back-pressure, and prevent deadlock with global lock ordering.
4. **Trace files, pipes and containers** — explain why deleted-but-open files hold disk space, how shell pipelines work via `fork`/`dup2`/`pipe`, and what container exit code `137` means.

Ready to go under the hood? Continue to **Advanced** below for kernel internals, page-table walks, lock implementations, journalling file systems, SSD internals, security, and Linux performance debugging.

---

<a id="advanced"></a>

## Advanced

Everything under the hood: privilege traps, kernel architectures, context switches, MLFQ and CFS/EEVDF, lock internals, multi-level page tables, allocators, CPU cache coherence, signals, journalling file systems, io_uring, SSDs, security, containers and Linux performance debugging.

---

<a id="unit-5"></a>

## Unit 5 — Kernel Internals & Boot

How the CPU enforces the user/kernel boundary, how syscalls cross it, how kernels are structured, and how a machine boots from reset to PID 1.

<a id="15-kernel-mode-and-traps"></a>

## 15. Kernel Mode, User Mode and the Trap

Isolation cannot be built in software alone. If a program can execute any instruction it likes, it can simply write to the disk controller's registers, or rewrite the page tables, or disable the timer that would have preempted it. So the hardware provides a mode bit.

- **User mode** `ring 3`
- **Kernel mode** `ring 0`
- **Ways to cross** `3`

In **user mode** a set of instructions is simply illegal: loading the page-table base register, executing `hlt`, doing raw port I/O, changing the interrupt table. Attempting one raises an exception. In **kernel mode** everything is permitted. The mode bit lives in a CPU register that user code cannot write — otherwise the whole scheme would be one instruction away from defeat.

<a id="15-1-the-only-three-ways-into-the-kernel"></a>

### 15.1 The only three ways into the kernel

1. **System call** — the program asks. Deliberate and synchronous.
2. **Exception (fault)** — the program did something the hardware could not complete: a page fault, a divide by zero, an illegal instruction. Synchronous but unintentional.
3. **Interrupt** — a device wants attention. Asynchronous and unrelated to whatever was running.

All three funnel through the same machinery: the CPU saves a little state, switches to the kernel stack, sets the mode bit, and jumps to an address *the kernel chose in advance*. That last clause is the whole of protection. A program can decide *when* to enter the kernel; it can never decide *where*.

```text
user code running
                │
                ├── syscall instruction ──┐
                ├── page fault ───────────┤
                └── timer interrupt ──────┤
                ▼
                ┌────────────────────────────────┐
                │ hardware: push pc + flags │
                │ switch to kernel stack │
                │ set mode = kernel │
                │ jump to table[vector] │ ← the table was installed at boot
                └────────────────────────────────┘
                │
                ▼
                kernel handler runs, then iret/sysret back
```

<a id="15-2-the-trap-table"></a>

### 15.2 The trap table

At boot, before any user code exists, the kernel fills in the **interrupt descriptor table** and tells the CPU where it is. Each entry maps a vector number to a handler address and the privilege level required to invoke it. Vector 14 is the page fault; vector 32 and up are device interrupts; `syscall` uses a dedicated fast path through a model-specific register rather than the table on x86-64, precisely because it is the hot one.

> **Warning**
>
> The kernel switches to a **separate kernel stack** on every entry, and it must. If the handler ran on the user stack, a program could shrink that stack to nothing, trap, and make the kernel fault while trying to save state — or simply read the kernel's saved data afterwards. Each thread therefore has two stacks: one for user code, one for kernel code.

<a id="16-system-calls-internals"></a>

## 16. System Calls Under the Hood

A system call is a function call whose implementation lives on the other side of a privilege boundary. The mechanics are worth knowing in detail, because the cost is the reason for an enormous amount of software design.

> **Interactive animation:** `syscall` — rendered by the page script in the HTML version.

<a id="16-1-the-calling-convention"></a>

### 16.1 The calling convention

On Linux x86-64: the call number goes in `rax`, arguments in `rdi, rsi, rdx, r10, r8, r9` (note `r10`, not `rcx` — `syscall` clobbers `rcx`), and the result comes back in `rax`. Errors are returned as small negative values, which the C library converts into `-1` plus `errno`.

**What read() compiles to**

```c
/* What glibc's read() reduces to, minus the error handling. */
static long sys_read(int fd, void *buf, unsigned long count) {
    long ret;
    __asm__ volatile (
        "syscall"
        : "=a" (ret)                      /* result comes back in rax   */
        : "a"  (0),                       /* __NR_read == 0             */
          "D"  (fd),                      /* rdi                        */
          "S"  (buf),                     /* rsi                        */
          "d"  (count)                    /* rdx                        */
        : "rcx", "r11", "memory");        /* clobbered by the trap      */
    return ret;                           /* < 0  means -errno          */
}
```

```python
import ctypes, os

libc = ctypes.CDLL("libc.so.6", use_errno=True)

# syscall(2) lets you invoke any call by number, bypassing the wrapper.
SYS_getpid = 39
print("via libc wrapper:", os.getpid())
print("via raw syscall :", libc.syscall(SYS_getpid))

# Errors come back as -1 with errno set, not as exceptions.
fd = libc.open(b"/definitely/not/here", os.O_RDONLY)
if fd == -1:
    print("errno:", os.strerror(ctypes.get_errno()))
```

<a id="16-2-why-the-cost-matters-so-much"></a>

### 16.2 Why the cost matters so much

A syscall round trip is roughly `1–2 µs` — about a thousand times an ordinary function call. Worse, since Meltdown and Spectre the mitigations (page-table isolation, speculation barriers) roughly doubled it on many CPUs. That single number is the origin of:

- **Buffered I/O** — `stdio`, `BufferedWriter`: batch a few kilobytes so one `write` replaces a thousand.
- **Vectored I/O** — `readv`/`writev`: several buffers, one crossing.
- **Batched notification** — `epoll_wait` returns many ready descriptors per call, unlike `select` which re-scans everything every time.
- **Shared-memory rings** — `io_uring`: submissions and completions in memory both sides can see, so many operations need *zero* syscalls.
- **vDSO** — Calls that need no privilege at all — `gettimeofday`, `clock_gettime` — are mapped into your address space and never trap.

**Worked example**

*How much does one unbuffered write per line actually cost?*

Write a million lines two ways and count the syscalls. The buffered version issues roughly `total_bytes / 4096` calls; the unbuffered version issues one per line. The wall-clock difference is almost entirely boundary crossings, not the disk — the data goes to the page cache either way.

**Counting the crossings**

```python
import os, time

N = 200_000
line = b"the quick brown fox\n"

# 1. One write() syscall per line.
t = time.perf_counter()
fd = os.open("/tmp/unbuffered", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o644)
for _ in range(N):
    os.write(fd, line)                      # ~200,000 syscalls
os.close(fd)
print("unbuffered", round(time.perf_counter() - t, 3), "s")

# 2. Buffered: the library batches into ~4 KB chunks.
t = time.perf_counter()
with open("/tmp/buffered", "wb") as f:
    for _ in range(N):
        f.write(line)                       # ~1,000 syscalls
print("buffered  ", round(time.perf_counter() - t, 3), "s")
```

```bash
# Count syscalls by name for any command:
strace -c -f python3 write_test.py

# Typical shape of the output - note the call counts, not the times:
# % time     seconds  usecs/call     calls    errors syscall
#  98.12    0.412000          2     200000           write
#   0.51    0.002100          2       1000           write   (buffered run)

# Per-second syscall rate of a running process:
perf stat -e 'syscalls:sys_enter_write' -p <pid> sleep 5
```

> **Interview**
>
> **"Is a system call a context switch?"** No, and the distinction is worth being precise about. A syscall is a *mode* switch: same process, same address space, same thread, higher privilege. A context switch replaces the running process entirely — different registers, different page tables. A syscall *may* lead to a context switch if it blocks, but most do not.

<a id="17-kernel-architectures"></a>

## 17. Kernel Architectures

Given that some code must run privileged, how much of it should? This is the oldest live argument in the field, and the answer is a trade between performance and fault isolation.

| Design | In kernel mode | Strength | Weakness | Examples |
| --- | --- | --- | --- | --- |
| **Monolithic** | scheduler, memory, file systems, drivers, network stack | fast — everything is a function call | a driver bug panics the machine; huge trusted base | Linux, BSD |
| **Microkernel** | IPC, scheduling, address spaces — nothing else | drivers are restartable processes; tiny trusted base | every interaction becomes message passing | seL4, QNX, MINIX 3 |
| **Hybrid** | microkernel structure, most services still privileged | pragmatic | the vocabulary of one, the trust base of the other | Windows NT, XNU |
| **Unikernel** | everything, but only one application | no protection needed, so no crossing cost | no isolation at all; one app per VM | MirageOS, IncludeOS |
| **Exokernel** | multiplexing only; abstractions live in libraries | applications tune their own policies | hard to program; largely a research line | MIT Exokernel |

Linux is monolithic but *modular*: drivers load and unload at runtime as `.ko` files. That gives the packaging convenience of a microkernel with none of the isolation — a loaded module runs with full privilege in the same address space as everything else. This is why an out-of-tree graphics driver can take down a machine that has never crashed otherwise.

> **Tip**
>
> The argument has quietly been settled by a third option: run the risky code in user space with a *fast* path back into the kernel. `FUSE` puts file systems in user space, `DPDK` and `io_uring` move I/O out of the syscall path, and **eBPF** lets you run verified, sandboxed programs *inside* the kernel without being able to crash it. eBPF is the most interesting thing to happen to kernel architecture in twenty years: safe extensibility without a mode switch.

<a id="18-boot-sequence"></a>

## 18. The Boot Sequence

Everything above assumes the kernel is already running with page tables built and a scheduler ticking. Getting there is a relay race in which each stage exists only to load something more capable than itself.

> **Interactive animation:** `boot-sequence` — rendered by the page script in the HTML version.

<a id="18-1-why-so-many-stages"></a>

### 18.1 Why so many stages

Each handoff exists because of a bootstrapping problem. The CPU can only start at a fixed physical address, so something must be at that address in ROM — but ROM is small and cannot know about your disks, so it loads a boot loader. The boot loader must read a kernel from a file system, but teaching it every file system is madness, so UEFI standardises on one (FAT) and everything else is deferred. The kernel then needs drivers to reach the real root file system, which may be on RAID, LVM or encrypted storage — but those drivers live *on* that file system. Hence the **initramfs**: a compressed archive unpacked into RAM containing exactly enough to mount the real thing.

> **Key idea**
>
> The pattern — "load something smarter than me, then get out of the way" — is worth recognising because it recurs everywhere: dynamic linkers, JIT compilers, container runtimes, and the two-stage `fork`/`exec` you will meet in §19.

<a id="18-2-pid-1"></a>

### 18.2 PID 1

The kernel creates exactly one user-space process. Everything else on the machine is a descendant of it via `fork`. PID 1 has two duties beyond starting services: it must never exit (the kernel panics if it does), and it must **reap orphans** — when any process dies leaving children, those children are re-parented to PID 1, which must call `wait` on them or the process table fills with zombies.

> **Warning**
>
> This is a real container bug, not a curiosity. Inside a container your application *is* PID 1. If it spawns children and does not reap them, zombies accumulate; if it does not handle `SIGTERM`, `docker stop` waits ten seconds and then kills it uncleanly. Use `--init`, or `tini`, or handle signals yourself.

**Looking at the tree**

```bash
# Everything descends from PID 1.
pstree -p 1 | head -20

# What the kernel was told at boot, and what it did about it:
cat /proc/cmdline
dmesg | head -40

# The kernel's own threads have no user memory - they show in brackets.
ps -eo pid,ppid,comm | awk '$2 == 2 || $1 == 2' | head

# Orphans get re-parented to PID 1 (or to the nearest subreaper):
bash -c 'sleep 60 & echo child $!; exit' ; sleep 1 ; ps -o pid,ppid,comm -C sleep
```

---

<a id="unit-6"></a>

## Unit 6 — Process Internals & Advanced Scheduling

Inside the PCB, fork/exec/wait edge cases, context-switch costs, thread models, classic schedulers, Linux CFS/EEVDF and NUMA.

<a id="19-process-internals-fork-exec"></a>

## 19. Process Internals: fork, exec, wait & Zombies

In §15 you saw the five process states and basic `fork`/`exec`. Here is what lives inside the kernel's Process Control Block (`task_struct`), why `D` (uninterruptible sleep) state cannot be killed, and the exact mechanics of `fork`, `exec`, `wait`, zombies and orphans.

A process is the unit the kernel schedules resources onto and enforces isolation between. Concretely it is a bundle of five things:

1. An **address space** — the page table that defines which memory it can reach.
2. A **thread of execution** — registers, program counter, kernel stack. (Possibly several; see §21.)
3. A **file descriptor table** — small integers mapping to open files, sockets, pipes.
4. **Credentials** — user and group IDs, capabilities, namespaces, cgroup membership.
5. **Accounting and relationships** — PID, parent, children, CPU time used, signal handlers, exit status.

All of it lives in one kernel structure, the **process control block**. On Linux this is `struct task_struct`, which is around 3–7 KB and, characteristically, has one for every *thread* rather than every process — threads share pointers to the address space and descriptor table instead of having their own.

```text
struct task_struct {
                pid_t pid, tgid; // tgid is the "process id" userspace sees
                volatile long state; // running / interruptible / uninterruptible ...
                struct mm_struct *mm; // address space - SHARED between threads
                struct files_struct *files; // fd table - SHARED between threads
                struct signal_struct *signal; // signal handlers - SHARED
                struct thread_struct thread; // saved registers - PRIVATE
                void *stack; // kernel stack - PRIVATE
                struct task_struct *parent;
                struct list_head children, sibling;
                struct sched_entity se; // the scheduler's bookkeeping
                const struct cred *cred; // uid, gid, capabilities
                struct nsproxy *nsproxy; // namespaces - the container knob
                ...
                };
```

> **Key idea**
>
> Read that structure and the whole rest of the course is visible in outline. `mm` is §37–34. `files` is §38. `se` is §30–24. `signal` is §37. `nsproxy` is §44. A process is simply the sum of those pointers.

<a id="19-1-the-descriptor-table"></a>

### 19.1 The descriptor table

A file descriptor is an index into a per-process array. That indirection is why descriptors are small integers, why they are per-process (fd 3 means different things in different processes), and why `dup2(fd, 1)` can redirect output without the program noticing: you are overwriting slot 1 of an array, and the program only ever refers to the slot.

**Inspecting a live process**

```bash
# Everything in the PCB is exposed through /proc.
ls /proc/self/                    # one directory per process
cat /proc/self/status | head -20  # state, threads, memory, uid/gid
cat /proc/self/limits             # RLIMIT_NOFILE, stack size, core size
ls -l /proc/self/fd               # the descriptor table, as symlinks
cat /proc/self/cgroup             # which cgroup - i.e. which container
ls -l /proc/self/ns               # the namespaces it belongs to

# Threads of a process, each with its own task_struct:
ls /proc/self/task
```

```python
import os

print("pid      ", os.getpid())
print("parent   ", os.getppid())
print("uid/gid  ", os.getuid(), os.getgid())
print("cwd      ", os.getcwd())
print("open fds ", sorted(int(fd) for fd in os.listdir("/proc/self/fd")))

# Descriptors are inherited across fork() and (unless CLOEXEC) across exec().
# This is exactly how shell redirection survives into a program that
# knows nothing about it.
f = open("/tmp/out", "w")
print("fd number:", f.fileno(), "close-on-exec:", os.get_inheritable(f.fileno()))
```

The textbook model has five states. Linux adds a couple of distinctions that matter enormously in practice.

> **Interactive animation:** `process-states` — rendered by the page script in the HTML version.

| `ps` code | State | Meaning | What it tells you |
| --- | --- | --- | --- |
| `R` | running or runnable | on a CPU, or queued waiting for one | `ps` cannot distinguish the two — use run-queue length |
| `S` | interruptible sleep | waiting for an event; signals can wake it | normal blocking: sockets, sleeps, condition variables |
| `D` | uninterruptible sleep | in the middle of I/O; cannot be signalled | almost always disk or NFS. `kill -9` will not work |
| `T` | stopped | `SIGSTOP`, or under a debugger | Ctrl-Z, or someone attached `gdb` |
| `Z` | zombie | exited; exit status not yet collected | the parent is not calling `wait` |

> **Warning**
>
> **`D` state is the single most useful diagnostic in Linux.** A process stuck there is inside a driver, holding kernel resources, and cannot be killed — not even with `SIGKILL` — because there is no safe point to unwind from. Many processes in `D` plus a climbing load average with idle CPUs is the classic signature of a failing disk or a hung network file system. Load average on Linux counts `D` as well as `R`, which is why it can read 40 on a machine doing nothing.

<a id="19-2-what-load-average-actually-measures"></a>

### 19.2 What load average actually measures

On most Unixes, load average is the exponentially-weighted count of processes in `R`. On Linux it is `R` *plus* `D`. So a load of 8 on an 8-core box might mean perfect saturation, or it might mean one process computing and seven stuck on a dead NFS mount. The number alone is uninterpretable; you need the breakdown.

**Decomposing load**

```bash
uptime                                   # 1, 5, 15 minute averages

# Split it: how many are runnable (r) vs blocked (b)?
vmstat 1 5

# Who exactly is in D state right now, and in which kernel function?
ps -eo pid,stat,wchan:30,comm | awk '$2 ~ /^D/'

# Pressure Stall Information - far better than load average.
# "some avg10" = % of the last 10s in which at least one task was stalled.
cat /proc/pressure/cpu
cat /proc/pressure/io
cat /proc/pressure/memory
```

Unix separates "make a new process" from "run a new program". Almost every other system combines them (Windows' `CreateProcess` takes seventeen parameters for exactly this reason). The separation looks wasteful and is in fact the source of most of Unix's composability.

> **Interactive animation:** `fork-exec` — rendered by the page script in the HTML version.

<a id="19-3-what-fork-copies-and-what-it-shares"></a>

### 19.3 What `fork` copies and what it shares

| Thing | After `fork` | Consequence |
| --- | --- | --- |
| Memory | logically copied, physically shared copy-on-write | cheap, until the child writes a lot |
| File descriptors | duplicated, pointing at the *same* open file entries | parent and child share the file offset |
| Signal handlers | copied | the child inherits your handlers, which is often wrong |
| Threads | **only the calling thread survives** | a mutex held by another thread stays locked forever |
| Locks and buffers | copied in whatever state they were in | unflushed `stdio` output appears twice |
| PID, parent, timers | new | the only reliable way to tell the halves apart |

> **Warning**
>
> **Forking a multithreaded process is a minefield.** Only the calling thread exists in the child, but all the memory — including mutexes other threads were holding — is duplicated in place. If another thread held the `malloc` arena lock at the moment of the fork, the child deadlocks the first time it allocates. POSIX's answer is that between `fork` and `exec` you may only call *async-signal-safe* functions. In practice: fork early, before you start threads, or use `posix_spawn`/`vfork` which never return to your code at all.

<a id="19-4-exec-replaces-it-does-not-create"></a>

### 19.4 `exec` replaces, it does not create

`execve` tears down the address space and builds a new one from an executable: map the segments, set up the stack with `argv` and `envp`, load the dynamic linker, jump to the entry point. What *survives* is the interesting part: the PID, the parent relationship, open descriptors (unless marked close-on-exec), the current directory, the user IDs, and resource limits. That survival list is precisely what makes shell redirection and containers work.

**A miniature shell**

```python
import os, shlex, sys

while True:
    try:
        line = input("mini$ ").strip()
    except EOFError:
        break
    if not line:
        continue

    # Support one level of output redirection: cmd > file
    argv = shlex.split(line)
    outfile = None
    if ">" in argv:
        i = argv.index(">")
        argv, outfile = argv[:i], argv[i + 1]

    pid = os.fork()
    if pid == 0:
        # We are the child, and still running shell code - this window is
        # the entire reason fork and exec are separate calls.
        if outfile:
            fd = os.open(outfile, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o644)
            os.dup2(fd, 1)            # stdout now points at the file
            os.close(fd)
        try:
            os.execvp(argv[0], argv)  # never returns on success
        except FileNotFoundError:
            print(argv[0] + ": not found", file=sys.stderr)
        os._exit(127)                 # _exit, not exit: skip atexit handlers

    os.waitpid(pid, 0)                # reap, or accumulate zombies
```

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <fcntl.h>
#include <sys/wait.h>

int main(void) {
    char line[512];
    while (printf("mini$ "), fflush(stdout), fgets(line, sizeof line, stdin)) {
        line[strcspn(line, "\n")] = 0;
        if (!*line) continue;

        char *argv[32]; int argc = 0;
        for (char *t = strtok(line, " "); t && argc < 31; t = strtok(NULL, " "))
            argv[argc++] = t;
        argv[argc] = NULL;

        pid_t pid = fork();
        if (pid < 0) { perror("fork"); continue; }

        if (pid == 0) {                       /* child */
            execvp(argv[0], argv);
            fprintf(stderr, "%s: not found\n", argv[0]);
            _exit(127);                       /* _exit skips atexit/flush */
        }

        int status;
        waitpid(pid, &status, 0);
        if (WIFEXITED(status) && WEXITSTATUS(status))
            fprintf(stderr, "exit %d\n", WEXITSTATUS(status));
    }
    return 0;
}
```

<a id="19-5-zombies-and-orphans"></a>

### 19.5 Zombies and orphans

- **Zombie** — Child died, parent alive but not calling `wait`. Memory is freed but the PCB and exit status remain. Leaks process table entries; you cannot `kill` a zombie because it is already dead.
- **Orphan** — Parent died first. The child is re-parented to PID 1 (or the nearest `PR_SET_CHILD_SUBREAPER` ancestor), which reaps it. Harmless.
- **The fix** — Either `wait` properly, or handle `SIGCHLD`, or explicitly set `SIGCHLD` to `SIG_IGN` so the kernel reaps for you.

<a id="20-context-switching"></a>

## 20. Context Switching

A context switch is the mechanism that makes the CPU illusion possible: save enough state that a process can be resumed later as though nothing happened, then load somebody else's.

> **Interactive animation:** `context-switch` — rendered by the page script in the HTML version.

<a id="20-1-what-gets-saved"></a>

### 20.1 What gets saved

1. **Hardware, automatically** — program counter, flags, stack pointer, privilege level. Pushed by the trap itself.
2. **Kernel, explicitly** — general-purpose registers into the PCB.
3. **Lazily, if needed** — floating-point and vector registers (AVX-512 state alone is over 2 KB). The kernel marks them unavailable and only saves them if the new task actually uses them.
4. **Address space** — write the new page-table base to `cr3`. This is the expensive part.

<a id="20-2-the-cost-you-cannot-see"></a>

### 20.2 The cost you cannot see

The direct cost is 1–5 µs. The indirect cost is usually larger and never appears in a profiler as "context switch": the incoming process finds L1, L2 and the TLB full of the outgoing process's data, and stalls on misses for thousands of cycles while they refill. Before **PCID** tagging, every `cr3` write flushed the entire TLB; with PCIDs entries survive, but caches still cool down.

- **Voluntary switch** — The process blocked — it gave up the CPU. High counts mean I/O-bound work, which is usually fine.
- **Involuntary switch** — The process was preempted. High counts mean more runnable threads than cores: the classic symptom of an oversized thread pool.

**Worked example**

*Measure the cost of a switch, and show why oversubscription hurts.*

Two processes ping-ponging a byte through a pipe force one switch per message. Divide the total time by twice the message count and you have a switch, plus two syscalls. Then run more CPU-bound threads than cores and watch `nivcsw` — involuntary switches — climb while throughput falls.

**Measuring switches**

```python
import os, time, resource

N = 20_000
r1, w1 = os.pipe()          # parent -> child
r2, w2 = os.pipe()          # child  -> parent

if os.fork() == 0:
    os.close(w1); os.close(r2)
    for _ in range(N):
        os.read(r1, 1)
        os.write(w2, b"x")
    os._exit(0)

os.close(r1); os.close(w2)
start = time.perf_counter()
for _ in range(N):
    os.write(w1, b"x")
    os.read(r2, 1)
elapsed = time.perf_counter() - start
os.wait()

# Each round trip = 2 switches + 4 syscalls.
print(f"{elapsed / (2 * N) * 1e6:.2f} µs per switch (incl. syscalls)")

u = resource.getrusage(resource.RUSAGE_SELF)
print("voluntary  ", u.ru_nvcsw)      # we blocked and yielded
print("involuntary", u.ru_nivcsw)     # we were preempted
```

```bash
# System-wide switch rate ('cs' column):
vmstat 1 5

# Per-process, split into voluntary and involuntary:
pidstat -w -p <pid> 1 5

# Direct measurement with perf:
perf stat -e context-switches,cpu-migrations,page-faults ./your-program

# Who is being migrated between cores? Migration is a switch plus a
# guaranteed cold cache on the destination.
perf sched latency --sort max
```

<a id="21-thread-models"></a>

## 21. Thread Models & Implementation

A process conflates a resource container with a unit of execution. Threads separate them: one container, many units.

> **Interactive animation:** `threads` — rendered by the page script in the HTML version.

<a id="21-1-the-three-models"></a>

### 21.1 The three models

| Model | Mapping | Switch cost | Fatal flaw |
| --- | --- | --- | --- |
| **Many-to-one** (user threads) | N user threads on 1 kernel thread | a function call — nanoseconds | one blocking syscall blocks all of them; no parallelism |
| **One-to-one** (kernel threads) | 1 : 1 | a full context switch | each thread costs kernel memory; thousands are expensive |
| **Many-to-many** (hybrid) | N user threads on M kernel threads | cheap in the common case | complex; needs a runtime scheduler |

Linux, Windows and macOS all use one-to-one — the kernel schedules every thread. Language runtimes then build many-to-many on top: **goroutines**, Java's virtual threads, and every `async`/`await` system are user-level schedulers multiplexing many logical tasks onto a small pool of OS threads. The recurring bug in all of them is the same: *a blocking call in a coroutine blocks the whole carrier thread*, which is the many-to-one flaw resurfacing.

> **Key idea**
>
> On Linux the distinction between process and thread barely exists in the kernel. Both are created by `clone()`; the flags decide what is shared. `fork()` is `clone()` with nothing shared; `pthread_create()` is `clone()` with `CLONE_VM | CLONE_FILES | CLONE_SIGHAND | CLONE_THREAD`. Everything in between is legal — and that is exactly how containers are built, by adding namespace flags to the same call.

<a id="21-2-how-many-threads"></a>

### 21.2 How many threads

- **CPU-bound** — Threads ≈ cores. More only adds switching and cache pollution.
- **I/O-bound, blocking** — Threads ≈ cores × (1 + wait time / compute time). A task waiting 90% of the time supports about ten threads per core.
- **I/O-bound, many connections** — Do not use threads for concurrency at all — use an event loop. 10,000 connections is 10,000 stacks otherwise.
- **The anti-pattern** — One unbounded thread pool shared by CPU work and blocking calls. The blocking calls occupy every thread and the CPU work never runs.

**Threads vs processes, measured**

```python
import os, time, threading, multiprocessing

def spin(n=5_000_000):
    x = 0
    while x < n:
        x += 1

def timed(label, fn):
    t = time.perf_counter()
    fn()
    print(f"{label:22} {time.perf_counter() - t:.2f}s")

timed("serial", lambda: [spin() for _ in range(4)])

def with_threads():
    ts = [threading.Thread(target=spin) for _ in range(4)]
    [t.start() for t in ts]; [t.join() for t in ts]

def with_processes():
    ps = [multiprocessing.Process(target=spin) for _ in range(4)]
    [p.start() for p in ps]; [p.join() for p in ps]

timed("4 threads", with_threads)     # no faster in CPython: the GIL
timed("4 processes", with_processes) # ~4x faster on 4+ cores

# The lesson generalises beyond Python: threads help only when the
# runtime AND the workload both allow real parallelism.
print("cores:", os.cpu_count())
```

```c
#define _GNU_SOURCE
#include <stdio.h>
#include <sched.h>
#include <pthread.h>

/* Thread-local storage: per-thread data with no locking at all.
   Anything you can keep here costs nothing to synchronise. */
static __thread long local_count = 0;

static void *work(void *arg) {
    for (long i = 0; i < 10000000; i++) local_count++;   /* no lock needed */

    /* Pin this thread to one core to avoid migration and keep caches warm. */
    cpu_set_t set;
    CPU_ZERO(&set);
    CPU_SET((long)arg % sysconf(_SC_NPROCESSORS_ONLN), &set);
    pthread_setaffinity_np(pthread_self(), sizeof set, &set);

    return (void *)local_count;
}

int main(void) {
    pthread_t t[4];
    long total = 0;
    for (long i = 0; i < 4; i++) pthread_create(&t[i], NULL, work, (void *)i);
    for (int i = 0; i < 4; i++) {
        void *r; pthread_join(t[i], &r); total += (long)r;
    }
    printf("%ld\n", total);
    return 0;
}
```

<a id="22-scheduling-metrics-and-algorithms"></a>

## 22. Scheduling Metrics & Classic Algorithms

Before comparing algorithms you need to be able to say what "better" means, because the goals conflict and no scheduler optimises all of them.

| Metric | Definition | Matters for |
| --- | --- | --- |
| **Turnaround time** | completion − arrival | batch jobs, builds, analytics |
| **Waiting time** | turnaround − CPU time actually used | the scheduler's own efficiency |
| **Response time** | first dispatch − arrival | anything interactive; this is what "feels fast" |
| **Throughput** | jobs completed per unit time | servers, queues |
| **Fairness** | equal shares to equal-weight tasks | multi-tenant machines |
| **Predictability** | bounded worst case | real-time: a late answer is a wrong answer |

> **Key idea**
>
> Turnaround and response time pull in opposite directions. Minimising turnaround means running a job to completion without interruption; minimising response time means chopping everything into small slices so nothing waits long to start. Interactive systems choose response time and pay for it in context switches — which is why a desktop feels smooth while compiling, and why a batch cluster is configured completely differently.

<a id="22-1-the-two-workload-shapes"></a>

### 22.1 The two workload shapes

Real processes alternate between CPU bursts and I/O waits, and the *ratio* is what a good scheduler exploits. An **I/O-bound** process computes for a few hundred microseconds then blocks; a **CPU-bound** process runs until preempted. Boosting the I/O-bound one is nearly free — it will hand the CPU back almost immediately — and keeps devices busy. Every practical scheduler since the 1960s does some version of this.

```text
CPU-bound: [██████████████████████] preempted, requeued
                I/O-bound: [█] wait [█] wait [█] wait [█] wait
                ↑
                give this one priority: it returns the CPU immediately,
                and meanwhile the disk is doing work in parallel
```

Change the picking rule and nothing else, and the same jobs produce very different numbers. Step through each policy below on identical input.

> **Interactive animation:** `scheduling` — rendered by the page script in the HTML version.

<a id="22-2-first-come-first-served"></a>

### 22.2 First-come first-served

Run jobs in arrival order, to completion. Non-preemptive, trivially fair, impossible to starve — and terrible for average waiting time because of the **convoy effect**: one long job at the head delays everyone behind it, including short jobs that would have finished instantly. Worse, the I/O-bound jobs stuck behind it leave the devices idle while they wait.

<a id="22-3-shortest-job-first-and-its-preemptive-twin"></a>

### 22.3 Shortest job first, and its preemptive twin

SJF is *provably optimal* for average waiting time among non-preemptive schedulers — an exchange argument shows any other order can be improved by swapping an adjacent longer-before-shorter pair. SRTF, its preemptive version, is optimal overall. Both are unimplementable for two reasons: you cannot know a job's burst length in advance, and a steady stream of short jobs starves the long ones forever.

Real systems *estimate* the next burst from history with an exponential average:

```text
τ(n+1) = α · t(n) + (1 − α) · τ(n)

                t(n) = the burst that just happened
                τ(n) = what we predicted last time
                α = 0.5 typically — recent history counts, old history decays

                This is just an EWMA, and it is the same idea behind TCP's RTT estimate.
```

<a id="22-4-round-robin"></a>

### 22.4 Round robin

FCFS plus preemption: each job gets one quantum, then goes to the back of the queue. The response-time guarantee is what makes a machine feel alive — with `n` jobs and quantum `q`, nobody waits more than `(n−1)·q` to start.

Choosing `q` is the whole art. Too large and it degenerates to FCFS. Too small and switching overhead dominates: with a 5 µs switch and a 50 µs quantum you spend 10% of the machine on bookkeeping. The rule of thumb is that **80% of bursts should finish within one quantum**, which lands you at the 1–10 ms range every real system uses.

<a id="22-5-priority-scheduling"></a>

### 22.5 Priority scheduling

Run the highest-priority runnable job. Simple, and it starves everything at the bottom the moment the machine is busy. The standard fix is **ageing**: increase a job's priority the longer it waits, so anything ignored long enough eventually rises to the top.

> **Warning**
>
> **Priority inversion** is the failure mode that priority scheduling introduces. A low-priority thread holds a lock that a high-priority thread needs; a medium-priority thread preempts the low one; the high-priority thread is now blocked behind a thread with lower priority than itself, indefinitely. This is not theoretical — it nearly ended the Mars Pathfinder mission in 1997, which kept resetting until JPL enabled **priority inheritance** remotely. The fix: while a low-priority thread holds a lock a high-priority thread wants, it temporarily inherits the higher priority.

**Worked example**

*Implement the four policies and compare them on one workload.*

The point of writing this out is to see how little code separates them: everything is identical except the line that picks from the ready queue.

**A scheduler in 40 lines**

```python
from dataclasses import dataclass

@dataclass
class Job:
    name: str; arrive: int; burst: int; prio: int = 0
    left: int = 0; done: int = 0

def run(policy, spec, quantum=2):
    jobs = [Job(*j, left=j[2]) for j in spec]
    ready, t, timeline, admitted = [], 0, [], set()

    def admit():
        for j in jobs:
            if j.arrive <= t and j.name not in admitted:
                admitted.add(j.name); ready.append(j)

    while any(j.left for j in jobs):
        admit()
        if not ready:
            timeline.append("."); t += 1; continue

        if policy == "fcfs" or policy == "rr":
            job = ready.pop(0)
        elif policy == "sjf":
            job = ready.pop(min(range(len(ready)), key=lambda i: ready[i].left))
        else:                                   # priority: lower is better
            job = ready.pop(min(range(len(ready)), key=lambda i: ready[i].prio))

        slice_ = min(quantum, job.left) if policy == "rr" else job.left
        timeline += [job.name] * slice_
        job.left -= slice_; t += slice_
        admit()                                 # arrivals during the slice
        (ready.append(job) if job.left else setattr(job, "done", t))

    wait = [j.done - j.arrive - j.burst for j in jobs]
    return "".join(timeline), sum(wait) / len(wait)

spec = [("P1", 0, 4, 2), ("P2", 1, 3, 1), ("P3", 2, 3, 3), ("P4", 3, 2, 1)]
for p in ("fcfs", "sjf", "rr", "priority"):
    line, avg = run(p, spec)
    print(f"{p:9} {line}  avg wait {avg:.2f}")
```

```bash
# Linux exposes several scheduling policies. SCHED_OTHER (CFS/EEVDF) is
# the default; the others are real-time and outrank it entirely.
chrt -m                       # list policies and their priority ranges

chrt -f 50 ./latency-critical # SCHED_FIFO: runs until it blocks or yields
chrt -r 50 ./latency-critical # SCHED_RR:   same, but round-robins at equal prio
chrt -o -p 0 $$               # back to SCHED_OTHER

# Niceness only affects SCHED_OTHER weight - it is not a priority.
nice -n 19 ./background-job
renice -n -5 -p <pid>         # negative nice needs privilege

# What is this process actually running under?
chrt -p <pid>
```

<a id="23-mlfq-and-linux-cfs-eevdf"></a>

## 23. MLFQ and the Linux Scheduler (CFS / EEVDF)

Every algorithm in §22 needs information you do not have. The **multilevel feedback queue** is the classic answer: *learn* each job's behaviour by watching it.

1. Several queues, each with a priority and its own quantum. Higher priority, shorter quantum.
2. New jobs enter at the **top** — optimism: assume it is short and interactive.
3. A job that uses its whole quantum is demoted a level. It has revealed itself as CPU-bound.
4. A job that blocks before the quantum expires stays where it is. It is interactive; keep it fast.
5. Periodically **boost everything to the top**. This prevents starvation and copes with a job that changes phase.

Rule 5 is not optional. Without it, a long-running job that becomes interactive stays stuck at the bottom, and a program can game the system by yielding just before its quantum expires to stay at the top forever.

<a id="23-1-cfs-fairness-instead-of-priorities"></a>

### 23.1 CFS: fairness instead of priorities

Linux replaced heuristic priority juggling with a single idea. Track `vruntime` — virtual runtime — for every task: the CPU time it has received, divided by its weight. Always run the task with the smallest `vruntime`. That is the entire algorithm.

- **No fixed quantum** — The slice is `period / nr_running`, so with more tasks everyone gets shorter turns and latency stays bounded.
- **Nice becomes weight** — Each nice level changes weight by ~1.25×, so nice 0 versus nice 5 is roughly a 3:1 CPU split rather than an absolute ordering.
- **Sleepers get a bonus** — A waking task's `vruntime` is clamped near the minimum so it runs almost immediately — this is what makes interactive tasks feel instant without any "interactivity heuristic".
- **Red-black tree** — Tasks are ordered by `vruntime`; picking the next one is the leftmost node, `O(log n)` to update and `O(1)` to read.
- **Group scheduling** — Fairness applies per cgroup first, then within it — which is exactly how container CPU limits are enforced.

> **Tip**
>
> Since Linux 6.6, CFS has been replaced by **EEVDF** (Earliest Eligible Virtual Deadline First). It keeps `vruntime` fairness but adds a per-task deadline derived from a requested latency, so a task can ask for shorter, more frequent slices without asking for a larger *share*. In other words: latency and throughput become separate knobs, which CFS conflated.

<a id="23-2-real-time-classes"></a>

### 23.2 Real-time classes

Linux runs several scheduling classes in strict order: `SCHED_DEADLINE` beats `SCHED_FIFO` and `SCHED_RR`, which beat `SCHED_OTHER`, which beats `SCHED_BATCH` and `SCHED_IDLE`. A `SCHED_FIFO` task runs until it blocks or yields — so an infinite loop at real-time priority will hang that core, which is why the kernel reserves a small percentage of time for non-real-time work by default.

> **Interview**
>
> **"What is the difference between nice and real-time priority?"** Nice is a *weight* within the fair-share class: a nice −20 task gets a bigger slice but a nice 19 task still runs. Real-time priority is *absolute*: a `SCHED_FIFO` task at priority 1 completely starves every `SCHED_OTHER` task regardless of their nice values. They are not two ends of one scale.

<a id="24-multiprocessor-scheduling"></a>

## 24. Multiprocessor & NUMA Scheduling

With several cores, a new question appears: *where* should a task run, not just *when*. The naive answer — one global run queue protected by a lock — collapses at scale, because every scheduling decision on every core contends for one cache line.

- **Single global queue** — Perfect load balance, and a lock that every core hits thousands of times a second. Also destroys cache affinity: a task lands on a random core each time.
- **Per-CPU queues** — No contention on the common path, and tasks naturally stay on one core. Needs periodic **load balancing** to move work from busy queues to idle ones.

Every modern kernel uses per-CPU queues plus balancing, and the balancing is where the subtlety lives. Migrating a task costs a guaranteed cold cache on the destination, so the balancer must weigh imbalance against migration cost — and must understand the machine's topology.

<a id="24-1-affinity-topology-and-numa"></a>

### 24.1 Affinity, topology and NUMA

```text
socket 0 socket 1
                ┌──────────────────────────┐ ┌──────────────────────────┐
                │ core0 core1 core2 core3 │ │ core4 core5 core6 core7 │
                │ └──L2─┘ └──L2─┘ │ │ └──L2─┘ └──L2─┘ │
                │ └────── L3 ──────┘ │ │ └────── L3 ──────┘ │
                └─────────┬────────────────┘ └────────────┬─────────────┘
                │ │
                ┌────┴─────┐ ┌────┴─────┐
                │ DRAM 0 │◀── interconnect ──▶│ DRAM 1 │
                └──────────┘ └──────────┘
                local: ~100 ns remote: ~150-200 ns

                Moving a task within an L2 group is nearly free.
                Moving it across sockets costs cache AND makes its memory remote.
```

On a **NUMA** machine memory is attached to sockets, so a task moved across sockets keeps accessing memory that is now remote — permanently slower until the pages are migrated too. Linux therefore has *scheduling domains* mirroring the topology and balances aggressively within a domain, reluctantly across one.

**Controlling placement**

```bash
# What does the machine actually look like?
lscpu | grep -E 'NUMA|Socket|Core|Thread|L1|L2|L3'
numactl --hardware

# Pin a process to specific CPUs (hard affinity).
taskset -c 0-3 ./worker
taskset -pc <pid>                 # inspect or change a running process

# Keep a process and its memory on one NUMA node.
numactl --cpunodebind=0 --membind=0 ./database

# Is a workload suffering from remote memory?
numastat -p <pid>                 # numa_miss / numa_foreign should be low
perf stat -e node-loads,node-load-misses ./worker

# How often are tasks being bounced between cores?
perf stat -e cpu-migrations ./worker
```

```python
import os

print("visible cpus:", os.cpu_count())
print("allowed cpus:", sorted(os.sched_getaffinity(0)))

# Pin this process to cores 0 and 1. Useful for latency-sensitive work
# and for benchmarks that must not be perturbed by migration.
os.sched_setaffinity(0, {0, 1})
print("after pinning:", sorted(os.sched_getaffinity(0)))

# In a container, os.cpu_count() reports the HOST's core count while the
# cgroup quota may allow far less. Sizing a thread pool from cpu_count()
# inside a container is a classic and expensive mistake.
try:
    quota = int(open("/sys/fs/cgroup/cpu.max").read().split()[0])
    print("cgroup cpu quota:", quota)
except (FileNotFoundError, ValueError):
    pass
```

---

<a id="unit-7"></a>

## Unit 7 — Concurrency Internals & Classic Problems

Atomics, memory ordering, spinlocks and futexes, semaphores and condition variables, classic concurrency patterns and deadlock algorithms.

<a id="25-locks-internals"></a>

## 25. Locks Under the Hood

In §19 you used mutexes to stop data races. Here is why races happen at the CPU instruction and memory-ordering level, and how hardware atomics, spinlocks, and Linux `futex` build real locks.

Concurrency is about *structure* — several logical activities in flight. Parallelism is about *execution* — several things happening at the same instant. You can have concurrency on one core, and the bugs are identical either way, because both allow interleavings your sequential reasoning did not consider.

> **Interactive animation:** `race-condition` — rendered by the page script in the HTML version.

<a id="25-1-three-reasons-your-source-lies-to-you"></a>

### 25.1 Three reasons your source lies to you

1. **Non-atomicity.** `counter++` is load, add, store. A preemption between any two loses an update.
2. **Reordering.** The compiler and the CPU both reorder memory operations that appear independent. Thread A's write to `data` may become visible *after* its write to `ready`, so thread B sees `ready == true` and stale data.
3. **Visibility.** Each core has its own store buffer and caches. A write is not instantly visible elsewhere; without a barrier there is no guarantee about *when* it becomes so.

> **Warning**
>
> This is why `volatile` in C does **not** make code thread-safe. It prevents the compiler caching a value in a register — nothing more. It emits no memory barrier and provides no atomicity. Use `_Atomic` / `std::atomic` / `java.util.concurrent`, which specify ordering as well as indivisibility. (Java's `volatile` is a different keyword with different, stronger semantics — do not carry the intuition across languages.)

<a id="25-2-what-a-correct-solution-must-guarantee"></a>

### 25.2 What a correct solution must guarantee

1. **Mutual exclusion** — at most one thread in the critical section.
2. **Progress** — if nobody is inside, someone waiting must get in; the decision cannot be postponed indefinitely by threads outside the section.
3. **Bounded waiting** — a thread cannot be overtaken unboundedly many times.

Peterson's algorithm satisfies all three using only loads and stores, which is a lovely proof that locks do not *require* hardware support. It is also useless on real hardware without memory barriers, because of reason 2 above — and that is exactly why every real lock is built on an atomic read-modify-write instruction instead.

**Atomics: the primitive under every lock**

```c
#include <stdatomic.h>
#include <stdbool.h>

/* compare-and-swap: the universal primitive. Atomically, "if the value
   is still what I read, replace it; otherwise tell me it changed." */
atomic_int counter = 0;

void lock_free_increment(void) {
    int old = atomic_load(&counter);
    while (!atomic_compare_exchange_weak(&counter, &old, old + 1))
        ;                       /* someone beat us; old is refreshed, retry */
}

/* Or just let the compiler emit the single instruction: */
void simpler(void) {
    atomic_fetch_add(&counter, 1);      /* lock xadd on x86 */
}

/* Publishing data safely needs ORDERING, not just atomicity. */
atomic_bool ready = false;
int payload = 0;

void producer(void) {
    payload = 42;
    atomic_store_explicit(&ready, true, memory_order_release);
    /* release: everything written before this is visible to anyone
       who reads `ready` with acquire ordering. */
}

bool consumer(int *out) {
    if (atomic_load_explicit(&ready, memory_order_acquire)) {
        *out = payload;                 /* guaranteed to see 42 */
        return true;
    }
    return false;
}
```

```python
import threading, itertools

# CPython has no user-facing atomics, but some operations are atomic
# *because of the GIL* - which is an implementation detail, not a
# language guarantee, and is going away with free-threaded builds.

counter = itertools.count()          # thread-safe by design
next(counter)                        # a genuinely atomic increment

# This is NOT safe, GIL or not - it is three bytecodes with a
# preemption point between them:
shared = 0
def unsafe():
    global shared
    shared += 1

# The portable answer is a lock, and it costs ~50ns uncontended:
lock = threading.Lock()
def safe():
    global shared
    with lock:
        shared += 1

# Detect the problem rather than reasoning about it: run under
# `python -X dev` or use a thread sanitiser in C/C++/Go/Rust.
```

A lock is a way to make a region of code behave as though it were a single instruction, from the point of view of other threads. Building one correctly requires hardware help.

<a id="25-3-building-one-from-an-atomic-instruction"></a>

### 25.3 Building one from an atomic instruction

```text
Naive, and broken:
                while (flag == 1) ; // two threads can both pass this test
                flag = 1; // ...and both reach here

                Correct, using test-and-set (one indivisible instruction):
                while (test_and_set(&flag) == 1) ; // atomically read old value AND set to 1
                // critical section // only the thread that read 0 gets in
                flag = 0;

                That spins. To sleep instead, the kernel must be involved - which is
                what a futex is: spin briefly in user space, and only enter the kernel
                if the lock is actually contended.
```

| Lock type | On contention | Uncontended cost | Use when |
| --- | --- | --- | --- |
| **Spinlock** | busy-waits | ~20 ns | kernel code, hold time < a context switch, multicore only |
| **Mutex (futex)** | spins briefly, then sleeps | ~20 ns | everything in user space, by default |
| **RW lock** | readers share, writers exclude | ~40 ns | long read sections, heavily read-dominated |
| **Recursive mutex** | same thread may re-enter | ~30 ns | rarely — it usually means unclear ownership |
| **Seqlock** | readers retry on a version change | ~5 ns read | tiny, frequently-read data (timekeeping in the kernel) |
| **RCU** | readers never block at all | ~0 | read-mostly kernel structures; writers copy and swap |

> **Tip**
>
> **A spinlock on a single core is a guaranteed deadlock in the making.** The holder cannot make progress while the spinner burns the only CPU. Spinlocks are only sensible when the holder is genuinely running on another core, which is why they are kernel primitives and not something you should reach for in application code.

<a id="25-4-using-locks-well"></a>

### 25.4 Using locks well

- **Shrink the critical section** — Compute outside the lock, mutate inside. Never hold a lock across I/O or a syscall — a 2 µs lock becomes a 2 ms lock.
- **Lock data, not code** — Write down which lock protects which fields and keep it next to the declaration. "This function is synchronised" tells you nothing about invariants.
- **Use scoped acquisition** — `with lock:`, RAII, `defer`. Manual unlock plus an early return or an exception is the most common leak.
- **Do not use an RW lock reflexively** — It has more bookkeeping than a mutex, and with short sections the extra cost exceeds what the extra parallelism buys.
- **Do not roll your own lock-free structure** — Correct lock-free code needs precise memory ordering and hits problems like ABA. Use a reviewed library.

<a id="26-semaphores-and-condvars"></a>

## 26. Semaphores & Condition Variables

A mutex answers "one at a time". Two other questions need different tools: "how many are available?" and "wait until this becomes true".

<a id="26-1-semaphores"></a>

### 26.1 Semaphores

A semaphore is an integer with two atomic operations: `wait` (decrement; block while the value would go negative) and `post` (increment; wake a waiter). Initialise it to 1 and you have a mutex; initialise it to N and you have a permit pool.

> **Warning**
>
> A binary semaphore is *not* a mutex, despite looking like one. A mutex has an **owner**: only the locking thread may unlock it, which enables error checking, priority inheritance and deadlock detection. A semaphore has no owner — any thread may `post` it — which is what makes it right for signalling between threads and wrong as a general mutual-exclusion primitive.

<a id="26-2-condition-variables"></a>

### 26.2 Condition variables

A condition variable lets a thread sleep until some predicate over shared state becomes true. It is always paired with a mutex, and the pairing is not decoration: `wait` atomically releases the mutex and sleeps, then re-acquires it before returning. Without that atomicity there is a window in which the state changes between your check and your sleep, and you sleep forever — the *lost wakeup*.

> **Key idea**
>
> **Always wait in a loop, never in an `if`.** `while (!predicate) cond.wait(lock);` Three reasons: spurious wakeups are permitted by POSIX; `notify_all` wakes several threads and only one can win; and another thread may change the state between the wakeup and your re-acquiring the mutex. The loop costs one comparison and removes an entire class of intermittent bugs.

> **Interactive animation:** `producer-consumer` — rendered by the page script in the HTML version.

**A bounded queue, done properly**

```python
import threading, collections

class BoundedQueue:
    def __init__(self, capacity):
        self.items = collections.deque()
        self.capacity = capacity
        self.mutex = threading.Lock()
        self.not_full = threading.Condition(self.mutex)
        self.not_empty = threading.Condition(self.mutex)

    def put(self, item):
        with self.mutex:
            while len(self.items) >= self.capacity:   # WHILE, never IF
                self.not_full.wait()                  # releases the mutex atomically
            self.items.append(item)
            self.not_empty.notify()                   # wake exactly one consumer

    def get(self):
        with self.mutex:
            while not self.items:
                self.not_empty.wait()
            item = self.items.popleft()
            self.not_full.notify()
            return item

# Two condition variables on one mutex is the correct shape. Using a
# single condition and notify_all() also works, but wakes every waiter
# to discover that most of them still cannot proceed - the "thundering
# herd", which turns O(1) work into O(n) wakeups.
```

```c
#include <pthread.h>

#define CAP 128
typedef struct {
    int buf[CAP], head, tail, count;
    pthread_mutex_t m;
    pthread_cond_t not_full, not_empty;
} queue_t;

void q_put(queue_t *q, int v) {
    pthread_mutex_lock(&q->m);
    while (q->count == CAP)                     /* WHILE, never IF */
        pthread_cond_wait(&q->not_full, &q->m); /* unlocks + sleeps atomically */
    q->buf[q->tail] = v;
    q->tail = (q->tail + 1) % CAP;
    q->count++;
    pthread_cond_signal(&q->not_empty);
    pthread_mutex_unlock(&q->m);
}

int q_get(queue_t *q) {
    pthread_mutex_lock(&q->m);
    while (q->count == 0)
        pthread_cond_wait(&q->not_empty, &q->m);
    int v = q->buf[q->head];
    q->head = (q->head + 1) % CAP;
    q->count--;
    pthread_cond_signal(&q->not_full);
    pthread_mutex_unlock(&q->m);
    return v;
}
```

<a id="27-classic-synchronisation-problems"></a>

## 27. Classic Synchronisation Problems

These four are not academic exercises. Each isolates one failure mode you will meet in production, and knowing the shape lets you recognise it in code that looks nothing like the textbook version.

<a id="27-1-producer-consumer"></a>

### 27.1 Producer–consumer

Covered in §26. The lesson is **back-pressure**: a bounded buffer converts a throughput mismatch into a blocked producer instead of an out-of-memory kill. Every thread pool, message queue and socket backlog is this problem.

<a id="27-2-readers-writers"></a>

### 27.2 Readers–writers

Many readers may share; a writer needs exclusivity. The trap is the policy question hiding inside:

- **Reader-preference** — New readers join while readers are active. Maximum read throughput, and a continuous stream of readers **starves writers forever**.
- **Writer-preference** — Waiting writers block new readers. Writers make progress; heavy write load starves readers instead.
- **Fair / FIFO** — Queue everyone in arrival order, batching adjacent readers. Neither starves; slightly lower peak throughput. This is what you want by default.

<a id="27-3-dining-philosophers"></a>

### 27.3 Dining philosophers

Five philosophers, five forks, each needs the two beside them. If all five pick up their left fork at once, all five hold one and wait for one: deadlock, and the canonical demonstration of circular wait.

- **Resource ordering** — Number the forks; always take the lower-numbered one first. One philosopher then reaches for the higher fork first, breaking the symmetry — and the cycle. This is the fix you should use in real code.
- **Limit concurrency** — A semaphore permitting only four at the table guarantees one can always eat.
- **All-or-nothing** — Acquire both forks atomically under a global lock, or not at all.
- **Naive retry** — Put the fork down and try again — deadlock becomes **livelock**: everyone busy, nobody eating. Randomised backoff is required.

<a id="27-4-the-sleeping-barber"></a>

### 27.4 The sleeping barber

A barber sleeps when no customers wait; customers leave if the waiting room is full. This is a thread pool with a bounded queue and a rejection policy — precisely the shape of an HTTP server with a connection backlog. The lesson is that **shedding load is a valid strategy**: refusing a request quickly is better than accepting it into an unbounded queue where it will time out anyway.

**Philosophers, with and without ordering**

```python
import threading, time, random

N = 5
forks = [threading.Lock() for _ in range(N)]

def philosopher_deadlocks(i):
    """Everyone grabs left first -> all five hold one fork -> deadlock."""
    left, right = forks[i], forks[(i + 1) % N]
    for _ in range(100):
        left.acquire()
        time.sleep(0.001)          # widen the window so it actually happens
        right.acquire()
        right.release(); left.release()

def philosopher_ordered(i):
    """Always take the lower-numbered fork first. No cycle is possible."""
    a, b = sorted((i, (i + 1) % N))
    for _ in range(100):
        with forks[a]:
            with forks[b]:
                pass               # eat

ts = [threading.Thread(target=philosopher_ordered, args=(i,)) for i in range(N)]
for t in ts: t.start()
for t in ts: t.join()
print("everyone ate")
```

```c
#include <pthread.h>
#include <stdio.h>

#define N 5
static pthread_mutex_t fork_[N];

static void *philosopher(void *arg) {
    long i = (long)arg;
    int a = i, b = (i + 1) % N;
    if (a > b) { int t = a; a = b; b = t; }   /* global ordering: no cycle */

    for (int k = 0; k < 1000; k++) {
        pthread_mutex_lock(&fork_[a]);
        pthread_mutex_lock(&fork_[b]);
        /* eat */
        pthread_mutex_unlock(&fork_[b]);
        pthread_mutex_unlock(&fork_[a]);
    }
    return NULL;
}

int main(void) {
    pthread_t t[N];
    for (int i = 0; i < N; i++) pthread_mutex_init(&fork_[i], NULL);
    for (long i = 0; i < N; i++) pthread_create(&t[i], NULL, philosopher, (void *)i);
    for (int i = 0; i < N; i++) pthread_join(t[i], NULL);
    puts("everyone ate");
    return 0;
}
```

<a id="28-deadlock-handling"></a>

## 28. Deadlock Prevention, Avoidance & Detection

Deadlock requires four conditions to hold at once. Break any one and it is impossible.

> **Interactive animation:** `deadlock` — rendered by the page script in the HTML version.

| Condition | Meaning | How you would break it | Practical? |
| --- | --- | --- | --- |
| Mutual exclusion | the resource cannot be shared | make it shareable — immutable data, per-thread copies | sometimes; the best fix when it applies |
| Hold and wait | holds one while requesting another | acquire everything at once, or release before waiting | yes — `trylock` with backoff |
| No preemption | cannot be taken by force | timeouts; roll back and retry | yes — this is what databases do |
| Circular wait | a cycle in the wait-for graph | impose a global lock ordering | **yes — the standard answer** |

<a id="28-1-avoidance-the-banker-s-algorithm"></a>

### 28.1 Avoidance: the Banker's algorithm

Rather than preventing a condition, grant each request only if the resulting state is *safe* — meaning some ordering of the remaining processes can still finish. The algorithm is elegant and essentially never used, because it requires every process to declare its maximum resource need in advance, and the check is `O(n² × m)` on every request. Know it for the interview; do not plan to implement it.

<a id="28-2-detection-and-recovery"></a>

### 28.2 Detection and recovery

Let deadlock happen, then find cycles in the wait-for graph periodically and break one by killing or rolling back a victim. Databases do exactly this — when PostgreSQL returns *"deadlock detected"* it has run a cycle check and aborted the cheapest transaction. It works there because transactions are already designed to be retryable, which is the property that makes recovery acceptable.

> **Warning**
>
> **Livelock and starvation are not deadlock, and they look different in a thread dump.** In deadlock, threads are blocked and using no CPU. In livelock, threads are running flat out, repeatedly retrying and undoing each other — high CPU, zero progress. Starvation is one thread never getting a turn while others make progress. The fixes differ: ordering for deadlock, randomised backoff for livelock, ageing or fair queueing for starvation.

**Detecting and avoiding it in practice**

```bash
# A hung process: what is every thread blocked on?
gdb -p <pid> -batch -ex 'thread apply all bt' 2>/dev/null | head -60

# Python:
py-spy dump --pid <pid>

# Java:
jstack <pid> | grep -A 12 'Found one Java-level deadlock'

# Deadlock: blocked threads, no CPU. Livelock: spinning threads, no progress.
top -H -p <pid>

# The kernel's own detector for tasks stuck over 120s:
dmesg | grep -i 'hung_task\|blocked for more than'

# Database side:
# postgres: log_lock_waits = on, deadlock_timeout = 1s
# mysql:    SHOW ENGINE INNODB STATUS \G   -> LATEST DETECTED DEADLOCK
```

```python
import threading

# Two locks, and the classic bug: two code paths take them in
# opposite orders.
account_a = threading.Lock()
account_b = threading.Lock()

def transfer_bad(src, dst):
    with src:              # thread 1: a then b
        with dst:          # thread 2: b then a   -> cycle -> deadlock
            pass

# Fix 1: a global ordering. Any total order works as long as everyone
# agrees; id() is convenient and stable for the object's lifetime.
def transfer_ordered(src, dst):
    first, second = sorted((src, dst), key=id)
    with first:
        with second:
            pass

# Fix 2: try-lock with backoff. Breaks hold-and-wait instead.
import random, time
def transfer_trylock(src, dst):
    while True:
        with src:
            if dst.acquire(timeout=0.01):
                try:
                    return
                finally:
                    dst.release()
        time.sleep(random.uniform(0, 0.005))   # randomise, or you livelock
```

---

<a id="unit-8"></a>

## Unit 8 — Virtual Memory Internals & Allocators

Base-and-bounds, segmentation, multi-level page tables, the TLB, demand paging, replacement algorithms, thrashing, allocators and CPU cache coherence.

<a id="29-segmentation-and-fragmentation"></a>

## 29. Segmentation & Fragmentation

Start again from the bare machine. One program, physical addresses, no translation. It works. Now add a second program and three problems appear immediately, in this order:

1. **Protection.** Program A can write to program B's memory. Nothing stops it.
2. **Relocation.** The compiler emitted absolute addresses, but the program will be loaded wherever there is room. Every address in the binary is wrong.
3. **Allocation.** As programs start and exit, free memory becomes a patchwork of holes.

<a id="29-1-first-attempt-base-and-bounds"></a>

### 29.1 First attempt: base and bounds

Give the CPU two privileged registers. On every access compute `physical = virtual + base` and trap if `virtual >= bound`. This is astonishingly cheap — two registers and an adder — and solves protection and relocation completely. Programs can be written as though they start at zero, and the kernel can move one by copying it and updating `base`.

What it does not solve is allocation. Each process still needs one contiguous physical run, and the whole run must be resident even though most of it — the gap between heap and stack — is untouched.

> **Interactive animation:** `fragmentation` — rendered by the page script in the HTML version.

<a id="29-2-the-two-fragmentations"></a>

### 29.2 The two fragmentations

- **External** — Free memory exists but is split into pieces smaller than the request. The disease of variable-size contiguous allocation.
- **Internal** — You round the request up to a fixed unit and waste the remainder. The price of fixed-size allocation — a 1-byte file still occupies a 4 KB page.

You can have one or the other. Fixed-size units eliminate external fragmentation by construction, at the cost of a little internal waste. On a 4 KB page the expected waste is 2 KB per allocation — a rounding error against the benefit.

> **Key idea**
>
> That trade is the pivot of memory management. **Stop requiring contiguity, chop everything into equal pages, and let a table hide the scattering.** Everything from §29 onward is working out the consequences.

<a id="29-3-segmentation-variable-size-semantically-meaningful"></a>

### 29.3 Segmentation: variable-size, semantically meaningful

Generalise base-and-bounds to several base/bound pairs, one per logical region: code, data, heap, stack. Now the gap between heap and stack costs nothing, each segment gets its own permissions (code read-execute, data read-write), and sharing a code segment between processes is trivial.

Segmentation fails for the same reason base-and-bounds did, only later: segments are variable-sized, so external fragmentation returns, and a segment that grows must be moved or must fail.

<a id="29-4-paging-fixed-size-semantically-meaningless"></a>

### 29.4 Paging: fixed-size, semantically meaningless

Chop the virtual address space into fixed-size **pages** and physical memory into identically-sized **frames**. Any page can live in any frame. External fragmentation becomes impossible because every hole is exactly the size of every request.

|   | Segmentation | Paging |
| --- | --- | --- |
| Unit size | variable, logical | fixed, arbitrary |
| Fragmentation | external | internal, small |
| Address | segment + offset (two-dimensional) | one linear number the hardware splits |
| Permissions | natural — per logical region | per page; the kernel groups them into VMAs |
| Verdict | largely historical | universal |

Linux keeps the useful half of segmentation in software: a process's address space is a list of **VMAs** (virtual memory areas), each a contiguous range with uniform permissions and a backing object. `/proc/pid/maps` is a printout of that list. The hardware sees only pages.

**Reading a real address space**

```bash
cat /proc/self/maps
# 5566f8a00000-5566f8a02000 r--p  ...  /usr/bin/cat     <- text, read-only
# 5566f8a02000-5566f8a06000 r-xp  ...  /usr/bin/cat     <- executable
# 5566f8a06000-5566f8a08000 r--p  ...  /usr/bin/cat     <- rodata
# 5566f8a09000-5566f8a0a000 rw-p  ...  /usr/bin/cat     <- data + bss
# 5566f9c3b000-5566f9c5c000 rw-p  ...  [heap]
# 7ffd4a1b0000-7ffd4a1d1000 rw-p  ...  [stack]
# 7ffd4a1f4000-7ffd4a1f8000 r--p  ...  [vvar]
# 7ffd4a1f8000-7ffd4a1fa000 r-xp  ...  [vdso]           <- syscall-free calls
# ffffffffff600000-ffffffffff601000 --xp ... [vsyscall]

# Per-region resident and shared/private breakdown:
sudo awk '/^[0-9a-f]/ {r=$0} /^Rss:/ {print $2" kB  "r}' /proc/self/smaps | sort -rn | head

# Note "w" and "x" never appear together in a sane binary: W^X.
grep -c 'rwx' /proc/self/maps      # should be 0
```

```python
import re, collections

perms = collections.Counter()
total = collections.Counter()

for line in open("/proc/self/maps"):
    start, end = (int(x, 16) for x in line.split()[0].split("-"))
    flags = line.split()[1]
    name = line.split()[-1] if line.count(" ") > 5 else "[anon]"
    perms[flags] += 1
    total[flags] += end - start

for flag, count in perms.most_common():
    print(f"{flag}  {count:4d} regions  {total[flag] / 1024 / 1024:8.2f} MB")

# r-xp = code, r--p = constants, rw-p = data/heap/stack.
# Anything rwxp is a red flag: writable AND executable memory is how
# exploits turn a buffer overflow into code execution.
```

<a id="30-page-tables-and-tlb"></a>

## 30. Multi-Level Page Tables & the TLB

> **Interactive animation:** `page-translation` — rendered by the page script in the HTML version.

<a id="30-1-why-the-table-is-a-tree"></a>

### 30.1 Why the table is a tree

Do the arithmetic on a flat table. A 48-bit address space with 4 KB pages has `2³⁶` pages; at 8 bytes per entry that is **512 GB of page table per process**. Absurd — and almost entirely empty, since a process uses a tiny, sparse subset of its address space.

A multi-level table exploits the sparseness. Split the page number into chunks and index a tree; a whole subtree that maps nothing is a single null pointer.

```text
x86-64, 4-level, 4 KB pages:

                63 48 47 39 38 30 29 21 20 12 11 0
                ┌────────┬─────────┬─────────┬─────────┬─────────┬────────────┐
                │ unused │ PML4 │ PDPT │ PD │ PT │ offset │
                │ (sign) │ 9 bits │ 9 bits │ 9 bits │ 9 bits │ 12 bits │
                └────────┴─────────┴─────────┴─────────┴─────────┴────────────┘
                │ │ │ │ └─▶ byte in page
                │ │ │ └───▶ 512 entries → the frame
                │ │ └─────────▶ 512 entries, or a 2 MB huge page here
                │ └───────────────▶ 512 entries, or a 1 GB huge page here
                └─────────────────────▶ 512 entries; cr3 points at this table

                A minimal process: 4 tables × 4 KB = 16 KB, not 512 GB.
                Cost: a TLB miss now needs FOUR memory accesses, not one.
```

<a id="30-2-what-is-in-an-entry"></a>

### 30.2 What is in an entry

- **Frame number** — Where the page actually lives.
- **Valid / present** — Clear this bit and any access traps. The hook for demand paging, swapping and copy-on-write.
- **Writable** — Clear it to make a page read-only — how COW and W^X are enforced.
- **User / supervisor** — Clear it and only ring 0 may touch the page. This is what keeps the kernel mapping in every address space safe.
- **Accessed** — Set by hardware on any access. The kernel clears it periodically; this is how it approximates LRU without timestamps.
- **Dirty** — Set by hardware on write. A clean page can be dropped for free; a dirty one must be written out first.
- **NX / execute-disable** — Refuse to execute from this page. Turns most stack overflows from code execution into a crash.

<a id="30-3-the-tlb-is-what-makes-it-viable"></a>

### 30.3 The TLB is what makes it viable

Four memory accesses per translation would make every load five times slower. The **translation lookaside buffer** is a small, fully-associative cache of recent translations — typically 64 entries for L1 and 1000–2000 for L2 — with a hit rate above 99% on normal code. A hit costs essentially nothing; a miss costs the walk.

| Event | Cost | Handled by |
| --- | --- | --- |
| TLB hit | ~1 cycle | hardware, invisible |
| TLB miss, page present | ~100 cycles | hardware page walker |
| Page fault, minor (in RAM) | ~1–3 µs | kernel — just fix the mapping |
| Page fault, major (from SSD) | ~100 µs | kernel + real I/O + a context switch |

> **Tip**
>
> **Huge pages** attack TLB pressure directly. A 2 MB page covers 512× more memory per entry, so a database with a 64 GB buffer pool goes from millions of TLB-mappable pages to tens of thousands. For large-working-set workloads this is often a 5–20% win for one `madvise` call. The catch is that transparent huge pages must sometimes *compact* memory to find a contiguous 2 MB run, which causes latency spikes — which is why nearly every database's tuning guide says to set THP to `madvise` rather than `always`.

**Seeing translation cost**

```bash
# TLB misses and page-walk cycles for a real workload:
perf stat -e dTLB-loads,dTLB-load-misses,iTLB-load-misses ./workload

# Minor (mapping fixed in RAM) vs major (had to read from disk) faults:
/usr/bin/time -v ./workload | grep -i faults
ps -o min_flt,maj_flt,comm -p <pid>

# Transparent huge pages: 'always' can cause compaction stalls.
cat /sys/kernel/mm/transparent_hugepage/enabled
grep AnonHugePages /proc/meminfo

# How much of this process is backed by huge pages?
grep -E 'AnonHugePages|Rss' /proc/<pid>/smaps_rollup
```

```c
#include <stdio.h>
#include <stdlib.h>
#include <sys/mman.h>
#include <time.h>

#define GB (1024UL * 1024 * 1024)

/* Random access over a large region is dominated by TLB misses, not by
   the memory latency people usually blame. Compare with and without
   huge pages to see the translation cost on its own. */
static double walk(char *p, size_t n, int huge) {
    if (huge) madvise(p, n, MADV_HUGEPAGE);
    for (size_t i = 0; i < n; i += 4096) p[i] = 1;      /* fault it all in */

    struct timespec a, b;
    clock_gettime(CLOCK_MONOTONIC, &a);
    volatile long sum = 0;
    for (int r = 0; r < 20000000; r++)
        sum += p[(rand() % (n / 4096)) * 4096];          /* one page each */
    clock_gettime(CLOCK_MONOTONIC, &b);
    return (b.tv_sec - a.tv_sec) + (b.tv_nsec - a.tv_nsec) / 1e9;
}

int main(void) {
    size_t n = 2 * GB;
    char *p = mmap(NULL, n, PROT_READ | PROT_WRITE,
                   MAP_PRIVATE | MAP_ANONYMOUS, -1, 0);
    printf("4K pages : %.2f s\n", walk(p, n, 0));
    printf("2M pages : %.2f s\n", walk(p, n, 1));
    return 0;
}
```

<a id="31-demand-paging-and-mmap"></a>

## 31. Demand Paging, Swap & mmap

Once translation exists, a page need not be in memory at all. Clear the valid bit and the hardware will tell you the moment somebody touches it. That single hook turns the page fault from an error into the most reused mechanism in the kernel.

<a id="31-1-what-happens-on-a-fault"></a>

### 31.1 What happens on a fault

1. The MMU finds `valid = 0` (or a permission violation) and traps. The faulting address is left in `cr2`.
2. The kernel looks the address up in the process's VMA list. **No VMA covers it** → `SIGSEGV`. Done.
3. A VMA covers it, so the access is legal. Which kind of fault is it?

   - Anonymous, never touched → allocate a zeroed frame. *Minor fault.*
   - File-backed, already in the page cache → just point the PTE at it. *Minor fault.*
   - File-backed, not cached → start disk I/O, block the process. *Major fault.*
   - Present but read-only, and this was a write to a COW page → copy it.
   - Swapped out → read it back from swap. *Major fault.*
4. Update the PTE, flush the stale TLB entry, return — and the CPU *re-executes the faulting instruction*, which now succeeds.

> **Key idea**
>
> Step 4 is the elegant part: the kernel never has to emulate the instruction or know what it was doing. It fixes the mapping and lets the hardware try again. That is why one mechanism can serve lazy allocation, COW, swapping and mmap'd files without any of them knowing about the others.

<a id="31-2-copy-on-write"></a>

### 31.2 Copy-on-write

> **Interactive animation:** `copy-on-write` — rendered by the page script in the HTML version.

<a id="31-3-overcommit-and-the-oom-killer"></a>

### 31.3 Overcommit and the OOM killer

Because pages are allocated on first touch, Linux happily promises more memory than it has — **overcommit**. This is not recklessness: most programs touch far less than they allocate, and `fork` would be impossible otherwise. But it moves the failure from `malloc` returning `NULL` (which you could handle) to a page fault the kernel cannot satisfy (which it cannot). At that point the **OOM killer** picks a victim by score — roughly, the process using the most memory — and kills it.

> **Warning**
>
> This is why a container exits with code **137** (128 + SIGKILL) rather than raising an out-of-memory exception: nothing in your program was consulted. And why the victim is often not the guilty process — the leak may be in a small process, but the killer targets the largest one. Set a cgroup memory limit so the kill is scoped to the offender, and expose `memory.events` so you can see it happening.

**Faults, overcommit and the killer**

```python
import mmap, resource, os

def faults():
    r = resource.getrusage(resource.RUSAGE_SELF)
    return r.ru_minflt, r.ru_majflt

before = faults()
region = mmap.mmap(-1, 512 * 1024 * 1024)     # reserve 512 MB
print("after reserving :", faults(), "  (unchanged - nothing touched)")

for off in range(0, len(region), 4096):        # touch every page once
    region[off] = 1
print("after touching  :", faults(), "  (one minor fault per page)")

# Read a file with and without the page cache warm to see MAJOR faults.
# echo 3 | sudo tee /proc/sys/vm/drop_caches   # then re-run
with open("/usr/bin/python3", "rb") as f:
    m = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
    for off in range(0, len(m), 4096):
        _ = m[off]
print("after mmap read :", faults())
```

```bash
# 0 = heuristic (default), 1 = always allow, 2 = strict accounting
cat /proc/sys/vm/overcommit_memory
cat /proc/meminfo | grep -E 'Commit|MemAvailable'

# Who did the OOM killer choose, and why?
dmesg -T | grep -i -A 5 'killed process'
journalctl -k | grep -i oom

# Bias the choice. -1000 makes a process immune; +1000 makes it the
# first victim. Use this for your monitoring agent, not your app.
echo -500 > /proc/<pid>/oom_score_adj
cat /proc/<pid>/oom_score

# In a container, scope the kill with a cgroup limit:
cat /sys/fs/cgroup/memory.max
cat /sys/fs/cgroup/memory.events      # oom_kill counter lives here
```

<a id="32-page-replacement"></a>

## 32. Page Replacement Algorithms

Memory fills up. Something must be evicted, and the choice determines whether the next fault is free or costs 100 µs.

> **Interactive animation:** `page-replacement` — rendered by the page script in the HTML version.

| Policy | Evicts | Verdict |
| --- | --- | --- |
| **Optimal (MIN)** | the page needed furthest in the future | unimplementable; the benchmark others are measured against |
| **FIFO** | the oldest loaded | trivial and bad — suffers Belady's anomaly |
| **LRU** | least recently used | excellent, but exact LRU needs a timestamp on every access |
| **Clock / second chance** | oldest with reference bit clear | the practical LRU approximation; nearly free |
| **LFU** | least frequently used | clings to pages that were hot once; needs ageing |
| **ARC / LIRS / MGLRU** | adaptive between recency and frequency | what modern kernels and databases actually use |

<a id="32-1-belady-s-anomaly"></a>

### 32.1 Belady's anomaly

Adding more frames should never cause more faults. Under FIFO it can. The reason is that FIFO's set of resident pages with `n+1` frames is not necessarily a superset of its set with `n` — it does not have the *stack property*. LRU and Optimal do have it and are therefore immune. This is the reason FIFO is a teaching example and not a real policy.

<a id="32-2-what-linux-actually-does"></a>

### 32.2 What Linux actually does

Not LRU, and not one list. Linux keeps **active** and **inactive** lists for file-backed and anonymous pages separately. New pages start inactive; a second reference promotes them to active. Reclaim scans the inactive list from the tail, using the hardware accessed bit as a second-chance signal. Separating file from anonymous matters because dropping a clean file page is free (it is still on disk) while evicting an anonymous page requires a swap write.

> **Tip**
>
> `swappiness` (0–200, default 60) is the balance between those two lists, not an on/off switch for swap. Setting it to 1 tells the kernel to strongly prefer dropping file cache over swapping anonymous memory — sensible for a database with its own cache, harmful for a machine with lots of idle anonymous memory that would be better on disk. Setting it to 0 does *not* disable swap; it just makes the kernel wait until it is desperate.

<a id="33-thrashing-and-working-set"></a>

## 33. Thrashing, Working Set & OOM Killer

The **working set** of a process is the set of pages it has referenced in the last `Δ` units of time. If the sum of all working sets exceeds physical memory, every eviction removes a page that is about to be needed, and the system enters **thrashing**: all time spent paging, none computing.

```text
throughput
                │ ▁▄████████▇▆
                │ ▁▄██ ▔▔▔▔▔▔▔▚▖
                │ ▄██ ▚▖ ← the cliff: working sets no
                │ ██ ▚▄▄▖ longer fit in RAM
                │██ ▔▔▔▔▔▔▔▔▔▔
                └────────────────────────────────────────────────▶ degree of multiprogramming

                Adding one more process past the cliff makes the whole machine slower.
                This is why admission control beats "just run more workers".
```

The failure mode is vicious because the obvious response makes it worse. Throughput drops, so a naive autoscaler or connection pool adds more workers, which increases the total working set, which increases paging. The only real fixes are to **reduce the number of concurrent processes** (admission control), reduce each one's footprint, or add memory.

> **Warning**
>
> **The signature is unmistakable.** CPU near zero, disk at 100% utilisation, load average climbing, `si`/`so` in `vmstat` non-zero and rising, major faults per second in the thousands, everything unresponsive including SSH. If you see high CPU instead, it is not thrashing — look elsewhere.

**Confirming thrashing**

```bash
# si/so are swap-in and swap-out pages per second. Sustained non-zero
# values with low 'us'/'sy' and high 'wa' is thrashing.
vmstat 1

# Major faults per second, per process - who is causing it?
pidstat -r 1 5 | sort -k 6 -rn | head

# Pressure Stall Information is the modern, direct answer:
# "some avg10=45.00" means 45% of the last 10s had a task stalled on memory.
cat /proc/pressure/memory

# Who is using swap?
for f in /proc/*/status; do
  awk '/^Name|^VmSwap/ {printf "%s ", $2} END {print ""}' "$f"
done | sort -k2 -rn | head
```

<a id="34-memory-allocators"></a>

## 34. Memory Allocators

The kernel hands out pages. Programs want arbitrary byte counts. Something has to bridge the two — and there is a bridge on each side of the syscall boundary.

<a id="34-1-in-user-space-malloc"></a>

### 34.1 In user space: `malloc`

`malloc` is a library, not a syscall. It obtains large regions from the kernel with `brk` or `mmap` and then sub-allocates. Modern allocators (glibc's ptmalloc, jemalloc, tcmalloc, mimalloc) all share the same structure:

- **Size classes** — Round requests to one of a few dozen sizes so free blocks are interchangeable.
- **Per-thread caches** — A thread-local free list means most allocations need no lock at all. This is the single biggest win in multithreaded allocators.
- **Arenas** — Several independent heaps so threads that do miss the cache contend with few others.
- **mmap for large blocks** — Above ~128 KB, go straight to the kernel and return the pages on `free` — so large allocations actually shrink RSS while small ones do not.

> **Warning**
>
> **`free()` usually does not return memory to the OS.** The block goes back on a free list for reuse. This is why RSS often looks like a ratchet: it grows and never falls, even though the program is not leaking. The mechanism is fine — reusing a page is far cheaper than unmapping and re-faulting it — but it makes "memory usage" a misleading metric. Compare `malloc_stats()` or jemalloc's arena stats with RSS before declaring a leak.

<a id="34-2-in-the-kernel-buddy-and-slab"></a>

### 34.2 In the kernel: buddy and slab

The kernel cannot page itself out and cannot afford fragmentation, so it uses two cooperating allocators:

1. **The buddy allocator** hands out physically contiguous power-of-two runs of pages. Splitting a block in half produces two "buddies"; when both are free they merge back, which keeps large contiguous runs available. Visible in `/proc/buddyinfo`.
2. **The slab allocator** sits on top for the many small, same-sized kernel objects (`task_struct`, `inode`, `dentry`). It keeps caches of pre-initialised objects, so allocating one is a pointer pop, and there is no fragmentation because every object in a cache is identical. Visible in `/proc/slabinfo` and `slabtop`.

**Where the memory went**

```bash
# Kernel object caches, sorted by size. Runaway dentry or inode caches
# are a classic cause of "the kernel ate my RAM".
sudo slabtop -o | head -15

# Free page runs by order - if only order-0 is left, huge page
# allocation will stall trying to compact memory.
cat /proc/buddyinfo

# The big picture: what is anonymous, what is file cache, what is kernel?
grep -E 'MemTotal|MemFree|MemAvailable|Cached|Slab|AnonPages|Shmem' /proc/meminfo

# Watch an allocator's behaviour rather than guessing:
ltrace -e 'malloc+free' ./program 2>&1 | head
valgrind --leak-check=full --show-leak-kinds=all ./program
MALLOC_ARENA_MAX=2 ./program        # cap glibc arenas in a container
```

```c
#include <stdio.h>
#include <stdlib.h>
#include <malloc.h>

/* Demonstrates that free() returns memory to the allocator, not the OS -
   except for large blocks, which came from mmap and go straight back. */
static long rss_kb(void) {
    long v = 0; char k[64];
    FILE *f = fopen("/proc/self/status", "r");
    while (fscanf(f, "%63s %ld", k, &v) == 2)
        if (!strcmp(k, "VmRSS:")) break;
    fclose(f);
    return v;
}

int main(void) {
    printf("start          %ld kB\n", rss_kb());

    void *small[100000];
    for (int i = 0; i < 100000; i++) small[i] = malloc(1000);
    printf("100k x 1 kB    %ld kB\n", rss_kb());
    for (int i = 0; i < 100000; i++) free(small[i]);
    printf("after free     %ld kB   <- barely moves\n", rss_kb());

    void *big = malloc(200 * 1024 * 1024);   /* > mmap threshold */
    ((char *)big)[0] = 1;
    printf("one 200 MB     %ld kB\n", rss_kb());
    free(big);
    printf("after free     %ld kB   <- returned, it was mmap'd\n", rss_kb());

    malloc_trim(0);                          /* ask glibc to give some back */
    printf("after trim     %ld kB\n", rss_kb());
    return 0;
}
```

<a id="35-cpu-caches-and-coherence"></a>

## 35. CPU Caches, MESI & False Sharing

> **Interactive animation:** `memory-hierarchy` — rendered by the page script in the HTML version.

Every level of that ladder is a cache for the level below, and every one works for the same two reasons: **temporal locality** (what you touched, you will touch again) and **spatial locality** (what is beside it, you will touch next). The OS did not invent these; it exploits them, and so should your data structures.

<a id="35-1-the-cache-line-is-the-unit-not-the-byte"></a>

### 35.1 The cache line is the unit, not the byte

Memory moves in 64-byte lines. Reading one byte fetches 64. This has two consequences worth internalising:

- **Sequential access is nearly free** — The first byte of a line costs a miss; the next 63 are hits. Plus the prefetcher notices the pattern and fetches ahead.
- **False sharing** — Two threads writing two *different* variables that share one line will ping-pong that line between cores, each invalidating the other. The variables are independent; the performance is not. Pad hot per-thread counters to 64 bytes.

> **Key idea**
>
> Row-major traversal of a 2-D array is often 5–10× faster than column-major, for one reason: the row walk uses all 64 bytes of every line it fetches, and the column walk uses 4 of them. No algorithmic change, no different Big-O — just respecting the transfer unit. This is the highest return-on-effort optimisation in most numeric code.

<a id="35-2-the-page-cache"></a>

### 35.2 The page cache

The OS's own cache, and the largest consumer of RAM on a typical server. Every file read and write goes through it unless you explicitly opt out with `O_DIRECT`. A read that hits is a `memcpy`; a write returns as soon as the data is in a dirty page, and a kernel thread flushes it later.

This is why `free` showing "almost no free memory" is normal and healthy — the kernel is using idle RAM as cache and will drop it instantly on demand. The number to read is **MemAvailable**, not **MemFree**.

**The page cache in action**

```bash
# 'buff/cache' is not used memory - 'available' is what you can still get.
free -h

# Cold vs warm read of the same file:
sync; echo 3 | sudo tee /proc/sys/vm/drop_caches >/dev/null
time cat bigfile > /dev/null      # cold: limited by the disk
time cat bigfile > /dev/null      # warm: limited by memcpy

# How much of a specific file is cached right now?
vmtouch -v bigfile

# Dirty pages awaiting writeback - large values mean a big loss window
# on power failure, and latency spikes when the flush finally happens.
grep -E 'Dirty|Writeback' /proc/meminfo
sysctl vm.dirty_ratio vm.dirty_background_ratio
```

```python
import os, time

PATH = "/tmp/cache-demo.bin"
with open(PATH, "wb") as f:
    f.write(os.urandom(256 * 1024 * 1024))

def read_all():
    t = time.perf_counter()
    with open(PATH, "rb") as f:
        while f.read(1 << 20):
            pass
    return time.perf_counter() - t

print(f"first read (may hit disk): {read_all():.3f}s")
print(f"second read (page cache) : {read_all():.3f}s")

# Tell the kernel what you intend, and it will behave better:
fd = os.open(PATH, os.O_RDONLY)
os.posix_fadvise(fd, 0, 0, os.POSIX_FADV_SEQUENTIAL)  # readahead aggressively
os.posix_fadvise(fd, 0, 0, os.POSIX_FADV_DONTNEED)    # drop it after use
os.close(fd)
os.unlink(PATH)
```

---

<a id="unit-9"></a>

## Unit 9 — IPC, Signals, File Systems & Storage I/O

Deep IPC mechanisms, signal semantics, the VFS layer, on-disk file system layouts, crash consistency, async I/O and HDD vs SSD internals.

<a id="36-ipc-internals"></a>

## 36. Inter-Process Communication in Depth

Isolation is the point of a process, so communication must be explicit. The mechanisms differ mainly in how many times the data is copied and who does the synchronising.

| Mechanism | Copies | Sync included | Scope | Typical latency |
| --- | --- | --- | --- | --- |
| Pipe / FIFO | 2 | yes — blocks when full or empty | one machine | ~5 µs |
| Unix domain socket | 2 | yes | one machine | ~10 µs |
| TCP loopback | 2+ | yes | network | ~30 µs |
| POSIX message queue | 2 | yes, with priorities | one machine | ~10 µs |
| Shared memory | **0** | **no — you provide it** | one machine | ~100 ns |
| Signal | — | n/a | one machine | ~2 µs |
| eventfd / futex | — | yes | one machine | ~1 µs |

<a id="36-1-pipes"></a>

### 36.1 Pipes

A pipe is a fixed-size kernel buffer (64 KB by default) with a read end and a write end. Its behaviour encodes two important rules: a writer blocks when the buffer is full — back-pressure again — and a reader sees end-of-file only when the *last* write descriptor closes. Forgetting to close the parent's copy of the write end is the classic reason a pipeline hangs forever.

Writing more than `PIPE_BUF` (4096 bytes) at once is not atomic, so concurrent writers can interleave mid-message. This is exactly why multi-process logging to one file produces occasional mangled lines.

<a id="36-2-shared-memory"></a>

### 36.2 Shared memory

Map the same physical frames into two address spaces and communication becomes an ordinary memory write: no syscall, no copy, nanoseconds. In exchange you get no synchronisation whatsoever and must supply it yourself — typically with a process-shared mutex or an atomic ring buffer placed *inside* the shared region.

**Shared memory between processes**

```python
import multiprocessing as mp
import time

def worker(buf, lock, n):
    for _ in range(n):
        with lock:                     # the OS gives you ZERO sync here -
            buf[0] += 1                # without the lock this loses updates

if __name__ == "__main__":
    # Genuinely shared memory: one physical page mapped into both processes.
    buf = mp.Array("q", 1, lock=False)
    lock = mp.Lock()                   # a process-shared futex

    N = 200_000
    ps = [mp.Process(target=worker, args=(buf, lock, N)) for _ in range(2)]
    t = time.perf_counter()
    [p.start() for p in ps]; [p.join() for p in ps]

    print("counter:", buf[0], "expected:", 2 * N)
    print(f"{(time.perf_counter() - t) / (2 * N) * 1e9:.0f} ns per locked increment")

    # Compare with a Queue, which copies through a pipe and pickles:
    q = mp.Queue()
    t = time.perf_counter()
    for i in range(20_000):
        q.put(i); q.get()
    print(f"{(time.perf_counter() - t) / 20_000 * 1e6:.1f} µs per queue round trip")
```

```c
#include <stdio.h>
#include <fcntl.h>
#include <unistd.h>
#include <sys/mman.h>
#include <pthread.h>

typedef struct {
    pthread_mutex_t lock;          /* the mutex lives IN the shared region */
    long counter;
} shared_t;

int main(void) {
    shared_t *s = mmap(NULL, sizeof *s, PROT_READ | PROT_WRITE,
                       MAP_SHARED | MAP_ANONYMOUS, -1, 0);

    /* A normal mutex is only valid within one address space. This
       attribute is what makes it work across processes. */
    pthread_mutexattr_t attr;
    pthread_mutexattr_init(&attr);
    pthread_mutexattr_setpshared(&attr, PTHREAD_PROCESS_SHARED);
    pthread_mutexattr_setrobust(&attr, PTHREAD_MUTEX_ROBUST); /* survive a crash */
    pthread_mutex_init(&s->lock, &attr);

    if (fork() == 0) {
        for (int i = 0; i < 100000; i++) {
            pthread_mutex_lock(&s->lock);
            s->counter++;
            pthread_mutex_unlock(&s->lock);
        }
        _exit(0);
    }
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&s->lock);
        s->counter++;
        pthread_mutex_unlock(&s->lock);
    }
    wait(NULL);
    printf("%ld\n", s->counter);       /* 200000 */
    return 0;
}
```

> **Interview**
>
> **"Which IPC would you choose?"** Default to a Unix domain socket: bidirectional, connection-oriented, works with `epoll`, and it can pass file descriptors between processes — a genuinely unique capability that underpins privilege separation in browsers and `systemd` socket activation. Reach for shared memory only when you have measured that the copy is your bottleneck, because you inherit the entire synchronisation problem.

<a id="37-signals"></a>

## 37. Signals

A signal is a software interrupt delivered to a process: one small integer, no payload, arriving at an arbitrary point in execution. It is the oldest IPC mechanism in Unix and by far the most misunderstood.

| Signal | Default | Catchable | Meaning |
| --- | --- | --- | --- |
| `SIGTERM` (15) | terminate | yes | polite "please stop" — what orchestrators send first |
| `SIGKILL` (9) | terminate | **no** | the kernel removes you; no cleanup, no handler |
| `SIGINT` (2) | terminate | yes | Ctrl-C from the terminal |
| `SIGSEGV` (11) | core dump | yes | you touched an address with no mapping |
| `SIGPIPE` (13) | terminate | yes | wrote to a pipe or socket with no reader |
| `SIGCHLD` (17) | ignore | yes | a child stopped or exited — reap it here |
| `SIGSTOP` (19) | stop | **no** | freeze; only `SIGCONT` resumes |
| `SIGHUP` (1) | terminate | yes | terminal closed; by convention, "reload config" |

> **Warning**
>
> **A signal handler runs on your thread's stack, at an arbitrary instruction.** It may interrupt `malloc` halfway through updating its free list. So a handler may only call **async-signal-safe** functions — a short list that excludes `printf`, `malloc` and almost every library you would want. Calling `printf` from a handler is the most common signal bug and it deadlocks rarely enough to reach production.

The standard discipline is the **self-pipe trick** or its modern replacements: the handler does nothing but set a `volatile sig_atomic_t` flag or write one byte to a pipe, and the real work happens in the main loop where normal rules apply. Linux offers `signalfd` and `eventfd` to make signals just another readable descriptor in your `epoll` set, which is strictly better.

**Graceful shutdown, done correctly**

```python
import signal, socket, sys, time

running = True

def on_term(signum, frame):
    # In Python the interpreter defers handlers to bytecode boundaries,
    # so this is safe-ish - but keep it to a flag regardless.
    global running
    running = False

signal.signal(signal.SIGTERM, on_term)
signal.signal(signal.SIGINT, on_term)

# Ignore SIGPIPE and handle the EPIPE error instead: otherwise a client
# disconnecting mid-response kills your whole server.
signal.signal(signal.SIGPIPE, signal.SIG_IGN)

print("working; send SIGTERM to stop cleanly")
while running:
    time.sleep(0.1)                  # ...real work here

print("draining connections, flushing, closing")   # THIS is why SIGTERM
sys.exit(0)                                        # is sent before SIGKILL
```

```c
#include <stdio.h>
#include <signal.h>
#include <unistd.h>
#include <string.h>

static volatile sig_atomic_t stop = 0;   /* the only safe handler state */

static void on_term(int sig) {
    (void)sig;
    stop = 1;                            /* no printf, no malloc, no locks */
}

int main(void) {
    struct sigaction sa;
    memset(&sa, 0, sizeof sa);
    sa.sa_handler = on_term;
    sigemptyset(&sa.sa_mask);
    sa.sa_flags = SA_RESTART;            /* restart interrupted syscalls */
    sigaction(SIGTERM, &sa, NULL);
    sigaction(SIGINT, &sa, NULL);
    signal(SIGPIPE, SIG_IGN);            /* handle EPIPE in code instead */

    while (!stop) {
        pause();                         /* sleep until a signal arrives */
    }

    printf("clean shutdown\n");          /* safe here - not in the handler */
    return 0;
}
```

<a id="38-vfs-and-descriptors"></a>

## 38. VFS, File Descriptors & Open File Table

"Everything is a file" means one interface — `open`, `read`, `write`, `close`, `lseek` — serves regular files, directories, devices, pipes, sockets, and kernel data exposed through `/proc` and `/sys`. One vocabulary, dozens of implementations behind a dispatch table.

<a id="38-1-the-three-levels"></a>

### 38.1 The three levels

```text
per-process system-wide per-file-system
                descriptor table open file table inode table
                ┌─────────────┐ ┌──────────────────┐ ┌──────────────┐
                │ 0 ──────────┼────┐ │ offset: 4096 │ │ inode 8421 │
                │ 1 ──────────┼──┐ └──▶│ flags: O_RDWR │───▶│ size, mode │
                │ 2 ──────────┼──┘ │ refcount: 2 │ │ uid, times │
                │ 3 ──────────┼───────▶│ offset: 0 │───▶│ block ptrs │
                └─────────────┘ │ flags: O_RDONLY │ └──────────────┘
                └──────────────────┘ ▲
                └── two open() calls make two
                entries pointing at ONE inode

                dup2(1, 2) -> fds 1 and 2 share ONE entry, so they share the OFFSET.
                open() twice -> separate entries, independent offsets, same file.
```

Every behaviour you have wondered about falls out of that picture. Redirecting both stdout and stderr with `>file 2>&1` makes them share an offset so their output interleaves correctly; `>file 2>file` creates two entries with independent offsets and they overwrite each other. A child inherits descriptors after `fork`, so parent and child share the offset — and appending safely from several processes needs `O_APPEND`, which makes seek-and-write atomic in the kernel.

<a id="38-2-directories-are-just-files"></a>

### 38.2 Directories are just files

A directory's contents are (name → inode number) pairs. The name is not in the inode. Consequences:

- **Hard link** — A second name for the same inode. The inode has a link count; the data goes away when it reaches zero *and* no process holds it open.
- **Symbolic link** — A tiny file containing a path. Resolved at every lookup, may dangle, may cross file systems.
- **Rename is atomic** — Within one file system it only rewrites directory entries, so it is instant regardless of file size — and it is the standard trick for atomic file replacement.
- **Delete does not free space** — Unlinking drops the link count; if a process still has it open, the blocks stay until the last descriptor closes.

**Descriptors, links and atomic replacement**

```python
import os, tempfile

# Two opens = two offsets. dup = one offset shared.
a = os.open("/etc/hostname", os.O_RDONLY)
b = os.open("/etc/hostname", os.O_RDONLY)
c = os.dup(a)
os.read(a, 4)
print("a:", os.lseek(a, 0, os.SEEK_CUR),
      "b:", os.lseek(b, 0, os.SEEK_CUR),      # 0  - independent
      "c:", os.lseek(c, 0, os.SEEK_CUR))      # 4  - shares a's entry
[os.close(fd) for fd in (a, b, c)]

# The only safe way to replace a config file: write a temp file in the
# SAME directory, fsync it, then rename. rename() is atomic, so a reader
# sees either the whole old file or the whole new one - never a partial.
def atomic_write(path, data):
    d = os.path.dirname(os.path.abspath(path))
    fd, tmp = tempfile.mkstemp(dir=d)
    try:
        with os.fdopen(fd, "w") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())          # the data is now durable
        os.replace(tmp, path)             # atomic swap of the name
        dirfd = os.open(d, os.O_RDONLY)   # and make the RENAME durable too
        os.fsync(dirfd)
        os.close(dirfd)
    except BaseException:
        os.unlink(tmp)
        raise

atomic_write("/tmp/config.json", '{"ok": true}')
```

```bash
# Names are cheap; the inode is the file.
echo hello > a
ln a b                      # hard link - same inode
ln -s a c                   # symlink   - a small file containing "a"
stat -c '%i %h %n' a b c    # inode, link count, name
rm a; cat b                 # fine: link count was 2
cat c                       # broken: the symlink pointed at the NAME

# "df says full, du says empty": deleted-but-open files.
lsof +L1
ls -l /proc/*/fd 2>/dev/null | grep deleted

# Descriptor limits - the usual cause of "too many open files".
ulimit -n
cat /proc/<pid>/limits | grep 'open files'
ls /proc/<pid>/fd | wc -l
```

<a id="39-file-system-implementation"></a>

## 39. File System Implementation

A disk offers fixed-size blocks at numeric addresses. A file system builds named, growable byte streams on top. Its on-disk layout is always some version of the same four regions.

```text
┌────────┬──────────────┬──────────────┬───────────────┬────────────────────────┐
                │ boot │ super block │ inode bitmap │ inode table │ data blocks │
                │ block │ (geometry, │ + data │ (one entry │ (file contents and │
                │ │ block size, │ bitmap │ per file) │ directory entries) │
                │ │ counts) │ (free maps) │ │ │
                └────────┴──────────────┴──────────────┴───────────────┴────────────────────────┘

                Reading /home/pankaj/notes.txt costs, cold:
                inode of / → data of / → inode of home → data of home →
                inode of pankaj → data of pankaj → inode of notes.txt → data
                = 8 disk reads for one open(). Hence the dentry cache.
```

> **Interactive animation:** `inode` — rendered by the page script in the HTML version.

<a id="39-1-three-ways-to-record-where-the-data-is"></a>

### 39.1 Three ways to record where the data is

- **Contiguous** — Store start and length. Fast sequential reads, trivial random access — and external fragmentation plus the impossibility of growth. Used only for read-only media.
- **Linked** — Each block points at the next. No fragmentation, no growth limit — and random access is `O(n)` because you must walk. FAT is this, with the pointers pulled out into one table so the walk is at least in memory.
- **Indexed (inodes)** — An index block holds the block numbers. Direct pointers for small files, single/double/triple indirection for large ones. Random access in a bounded number of steps, no fragmentation, and small files stay cheap.
- **Extents** — Store (start, length) pairs instead of individual block numbers. A 1 GB contiguous file needs one extent rather than 262,144 pointers. Every modern file system — ext4, XFS, btrfs, NTFS — uses these.

<a id="39-2-the-vfs-layer"></a>

### 39.2 The VFS layer

Linux supports dozens of file systems behind one API through the **virtual file system**: an abstract set of objects (superblock, inode, dentry, file) with operation tables that each concrete file system fills in. `read()` calls `file->f_op->read_iter()`, and whether that lands in ext4, NFS, procfs or FUSE is invisible to your program. It is straightforward object-oriented dispatch written in C, and it is what lets `/proc` pretend to be files that do not exist.

The **dentry cache** sits in front of it, memoising path components so the eight-read walk above happens once rather than on every `open`. This cache is frequently the largest slab consumer on a busy file server.

<a id="40-crash-consistency-and-journalling"></a>

## 40. Crash Consistency & Journalling

Appending one block to a file requires three separate writes: the data block, the inode (size and the new pointer), and the free-space bitmap. A crash between any two leaves the file system *inconsistent* — and the disk may reorder them, so "between" is not even well defined.

| Crash after | Result |
| --- | --- |
| data only | harmless — the block is not referenced by anything |
| inode only | the file points at a block the bitmap says is free: it will be handed to another file |
| bitmap only | a leaked block — space lost until `fsck` |
| inode + bitmap | the file contains whatever garbage was in that block: possibly another user's old data |

<a id="40-1-from-fsck-to-journalling"></a>

### 40.1 From `fsck` to journalling

The original answer was to scan the entire file system after a crash and repair whatever looks wrong. `fsck` works, is unbearably slow on a large volume, and cannot recover intent — it can tell that a block is orphaned but not what the file was supposed to contain.

**Journalling** borrows write-ahead logging from databases. Before touching the real structures, write what you are about to do into a circular log and commit it. After a crash, replay the log — every committed transaction is redone, every incomplete one ignored. Recovery time depends on the journal size, not the disk size, which is why a modern machine mounts in seconds after a power cut.

- **journal (full)** — Data and metadata both go to the journal. Safest, and everything is written twice.
- **ordered (default)** — Only metadata is journalled, but data is forced to disk *before* the metadata that references it. You never see another file's old bytes.
- **writeback** — Metadata journalled, data unordered. Fast, and after a crash a file can contain stale data from whoever owned that block previously.
- **Copy-on-write** — ZFS and btrfs never overwrite: they write new blocks and atomically swap the root pointer. No journal at all, plus free snapshots — at the cost of fragmentation over time.

<a id="40-2-fsync-is-the-only-durability-promise"></a>

### 40.2 `fsync` is the only durability promise

`write()` returning means the bytes are in the page cache. Nothing more. Until `fsync` returns, a power cut loses them. And `fsync` on the file is not enough when you created or renamed it — the *directory entry* needs its own `fsync`, which is the step almost everyone omits.

> **Warning**
>
> It gets worse: on Linux, if `fsync` fails, the dirty pages may be marked clean and dropped, so **retrying `fsync` can return success while your data is gone**. This is the "fsyncgate" that led PostgreSQL to panic and recover from the WAL rather than retry. The lesson for application code: treat a failed `fsync` as an unrecoverable error for that file, not something to retry.

**What durability costs**

```python
import os, time

def bench(label, do_fsync, n=2000):
    fd = os.open("/tmp/durability", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o644)
    t = time.perf_counter()
    for i in range(n):
        os.write(fd, b"x" * 512)
        if do_fsync:
            os.fsync(fd)                  # wait for the device, every time
    os.fsync(fd)
    os.close(fd)
    dt = time.perf_counter() - t
    print(f"{label:22} {n/dt:9.0f} writes/s")

bench("page cache only", False)           # tens of thousands per second
bench("fsync every write", True)          # hundreds - this is the device

# fdatasync skips metadata that does not affect retrieval (mtime), which
# is measurably faster and is what databases use for their log files.
# The full durable-create recipe:
#   1. write the data
#   2. fsync the FILE
#   3. rename into place
#   4. fsync the DIRECTORY   <- the step everyone forgets
```

```bash
# What journalling mode is this file system using?
sudo tune2fs -l /dev/sda1 | grep -i 'features\|journal'
mount | grep ' / '                       # look for data=ordered

# Is a device lying about flush? Batteries and capacitors matter here.
sudo hdparm -W /dev/sda                  # write cache enabled?

# Measure the real fsync latency of a device:
fio --name=fsync --rw=write --bs=4k --size=64m --fsync=1 --filename=/tmp/f

# Watch writeback happening:
grep -E 'Dirty|Writeback' /proc/meminfo
sudo iotop -o                            # which process is flushing?
```

<a id="41-io-subsystem"></a>

## 41. The I/O Subsystem & Async I/O

Devices are between a thousand and a billion times slower than the CPU, so the entire I/O design is about never blocking a core on one.

> **Interactive animation:** `interrupt` — rendered by the page script in the HTML version.

<a id="41-1-three-ways-to-move-the-data"></a>

### 41.1 Three ways to move the data

1. **Programmed I/O with polling.** The CPU asks "ready?" in a loop and copies byte by byte. Simple, and it burns a whole core. Only sensible when the wait is shorter than an interrupt — which, at ten million packets a second, it is.
2. **Interrupt-driven I/O.** The device raises a line when ready; the CPU does something else meanwhile. The CPU still copies the data, so a fast device generates an interrupt per block and the overhead dominates.
3. **DMA.** The device controller writes straight into RAM and interrupts once when the whole transfer is complete. The CPU is uninvolved for the duration. This is how all serious I/O works.

> **Key idea**
>
> DMA is also why an `fsync` is not enough on its own and why IOMMUs exist: a device writing directly into physical memory can, without an IOMMU, write *anywhere*. That is a security boundary problem, and it is why Thunderbolt DMA attacks were possible and why VMs need IOMMU support for device passthrough.

<a id="41-2-top-and-bottom-halves"></a>

### 41.2 Top and bottom halves

An interrupt handler runs with interrupts disabled on its core, so it must be short or it delays every other device. Linux therefore splits handling: the **top half** acknowledges the device and schedules work; the **bottom half** (softirq, tasklet, or a kernel thread) does the real processing later with interrupts enabled. Under extreme load even this is too expensive, so network drivers switch to **NAPI** polling — the one case where busy-waiting is correct, because at that rate there is always another packet.

<a id="41-3-the-four-i-o-models"></a>

### 41.3 The four I/O models

| Model | How you wait | Syscalls per op | Scales to |
| --- | --- | --- | --- |
| Blocking | the thread sleeps | 1 | hundreds of connections |
| `select`/`poll` | pass the whole set every call | 1 + O(n) scan | ~1000, then the scan dominates |
| `epoll`/`kqueue` | the kernel keeps the set; you get ready ones | ~1 per batch | hundreds of thousands |
| `io_uring`/IOCP | shared submission and completion rings | **0 in steady state** | millions of ops/sec |

**An epoll event loop**

```python
import selectors, socket

# selectors picks epoll on Linux, kqueue on BSD/macOS. One thread,
# one core, thousands of connections - because the thread only ever
# runs when a descriptor can actually make progress.
sel = selectors.DefaultSelector()

server = socket.socket()
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("127.0.0.1", 8080))
server.listen(512)                       # the accept backlog IS a bounded queue
server.setblocking(False)

def on_accept(sock):
    conn, _ = sock.accept()
    conn.setblocking(False)              # essential: one slow read would
    sel.register(conn, selectors.EVENT_READ, on_read)   # stall everyone

def on_read(conn):
    data = conn.recv(4096)
    if not data:
        sel.unregister(conn); conn.close(); return
    conn.sendall(b"HTTP/1.1 200 OK\r\nContent-Length: 2\r\n\r\nok")

sel.register(server, selectors.EVENT_READ, on_accept)

while True:
    for key, _ in sel.select():          # ONE syscall returns every ready fd
        key.data(key.fileobj)

# The cardinal rule: never make a blocking call in here. One synchronous
# database query stalls every other connection on this thread - the
# many-to-one thread model's flaw, rediscovered.
```

```bash
# Which I/O model is a process using? Look at what it blocks in.
strace -c -p <pid>              # epoll_wait? io_uring_enter? read?

# Accept backlog: Recv-Q on a LISTEN socket is the queue depth.
# If it sits at Send-Q (the limit), you are dropping connections.
ss -ltn

# Per-device I/O: %util near 100 with high await means the device is
# saturated; high await with low %util means queueing elsewhere.
iostat -xz 1

# Which process is doing the I/O?
sudo iotop -oPa
sudo biolatency-bpfcc 10 1     # latency histogram, from eBPF
```

<a id="42-disks-ssds-and-io-scheduling"></a>

## 42. Disks, SSDs & I/O Scheduling

<a id="42-1-spinning-disks"></a>

### 42.1 Spinning disks

A read costs **seek time** (move the arm, ~5–10 ms) plus **rotational latency** (wait for the sector, half a revolution ≈ 4 ms at 7200 rpm) plus **transfer** (microseconds). Mechanical positioning is 99% of the cost, which is why sequential access is 100× faster than random and why the order you serve requests in matters so much.

> **Interactive animation:** `disk-scheduling` — rendered by the page script in the HTML version.

<a id="42-2-ssds-are-a-different-machine"></a>

### 42.2 SSDs are a different machine

Flash has no moving parts, so seek distance is meaningless and random reads cost about the same as sequential ones. But it has a constraint no disk has: **you can program a page but you can only erase a whole block** (hundreds of pages). Overwriting 4 KB in place would mean erasing and rewriting megabytes.

The flash translation layer therefore never overwrites: it writes the new data elsewhere, remaps the logical address, and marks the old page invalid. A background **garbage collector** later consolidates partly-invalid blocks and erases them. Three consequences follow directly:

- **Write amplification** — A 4 KB logical write can cost far more physical writing. Keeping free space (over-provisioning) reduces it substantially.
- **TRIM matters** — The drive cannot know a block is unused unless the file system says so. Without TRIM the GC preserves data nobody wants.
- **Latency is bimodal** — Most writes are fast; the one that triggers GC is not. This is a common source of unexplained p99 spikes on otherwise idle-looking storage.

|   | HDD | SATA SSD | NVMe SSD |
| --- | --- | --- | --- |
| Random read latency | ~10 ms | ~100 µs | ~20 µs |
| Random IOPS | ~100 | ~90,000 | ~1,000,000 |
| Sequential vs random | 100× difference | ~2× difference | ~2× difference |
| Right I/O scheduler | `bfq` / `mq-deadline` | `mq-deadline` | `none` |

> **Warning**
>
> Carrying spinning-disk intuition to flash produces confidently wrong advice. "Defragment the database", "sort your I/O by offset", "sequential-only workloads" — all were sound in 2005 and are now noise or actively harmful (defragmenting an SSD just burns write cycles). Check what the device *is* before applying a rule about what it used to be.

**Knowing your storage**

```bash
# Rotational? 1 = spinning disk, 0 = SSD.
cat /sys/block/sda/queue/rotational

# Which scheduler is in use, and what is available?
cat /sys/block/nvme0n1/queue/scheduler      # [none] mq-deadline kyber bfq
echo none | sudo tee /sys/block/nvme0n1/queue/scheduler

# Queue depth and read-ahead - both worth tuning per workload.
cat /sys/block/sda/queue/nr_requests
blockdev --getra /dev/sda

# Measure rather than assume: random vs sequential on this device.
fio --name=randread --ioengine=libaio --direct=1 --rw=randread \
    --bs=4k --iodepth=32 --size=1G --runtime=30 --filename=/tmp/fio

# Is TRIM running?
sudo systemctl status fstrim.timer
lsblk --discard                              # DISC-GRAN non-zero = supported
```

---

<a id="unit-10"></a>

## Unit 10 — Security, Virtualisation & Practice

Linux security primitives, hypervisors and container internals, systematic Linux performance debugging, cheat sheet and playbooks.

<a id="43-protection-and-security"></a>

## 43. Protection & Security

*Protection* is the mechanism — who may do what. *Security* is the policy and the threat model. The kernel provides mechanism; you choose policy.

<a id="43-1-the-layers-from-hardware-up"></a>

### 43.1 The layers, from hardware up

1. **Privilege rings** — user code cannot execute privileged instructions (§15).
2. **Page permissions** — read/write/execute and user/supervisor per page. W^X means no page is both writable and executable, which turns most memory-corruption bugs into crashes rather than code execution.
3. **Users, groups and file modes** — the classic discretionary model. Coarse, but it is what everything else is built on.
4. **Capabilities** — split root's powers into ~40 pieces so a web server can bind port 80 (`CAP_NET_BIND_SERVICE`) without being able to load kernel modules.
5. **Mandatory access control** — SELinux and AppArmor add a policy the file owner cannot override.
6. **seccomp** — restrict a process to a whitelist of syscalls. This is the single most effective sandboxing tool available, and what container runtimes and browsers rely on.
7. **Namespaces and cgroups** — change what a process can see and how much it can use (§44).

<a id="43-2-why-exploitation-got-harder"></a>

### 43.2 Why exploitation got harder

- **ASLR** — Randomise where the stack, heap and libraries land, so an attacker cannot hard-code an address.
- **NX / DEP** — The stack is not executable, so injected shellcode cannot run. (Attackers responded with return-oriented programming, reusing existing code.)
- **Stack canaries** — A random value before the return address; if it changed, abort.
- **KASLR, KPTI, SMEP/SMAP** — The same ideas applied to the kernel — including unmapping the kernel during user execution, which is the Meltdown mitigation that made syscalls measurably slower.
- **Side channels remain** — Spectre and friends leak data through timing rather than memory access, so no permission bit stops them. Mitigation is expensive and ongoing.

**Locking a process down**

```python
import os, resource, ctypes

# 1. Drop privileges as early as possible, groups first - a common bug
#    is dropping the uid while keeping a privileged group.
def drop_privileges(uid, gid):
    os.setgroups([])
    os.setgid(gid)          # gid BEFORE uid, or you lose the right to do it
    os.setuid(uid)
    assert os.setuid not in (0,) and os.getuid() == uid

# 2. Bound the damage a bug can do.
resource.setrlimit(resource.RLIMIT_NOFILE, (1024, 1024))
resource.setrlimit(resource.RLIMIT_NPROC, (64, 64))       # no fork bombs
resource.setrlimit(resource.RLIMIT_CORE, (0, 0))          # no core dumps

# 3. Refuse to ever gain privilege again, even via a setuid binary.
PR_SET_NO_NEW_PRIVS = 38
ctypes.CDLL("libc.so.6").prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)

# 4. Then restrict syscalls with seccomp (via pyseccomp / libseccomp).
#    A parser that only needs read/write/exit does not need socket().
```

```bash
# Which mitigations does this CPU/kernel have enabled?
grep . /sys/devices/system/cpu/vulnerabilities/*

# ASLR: 2 = full (default), 0 = off. Turn it off only to debug.
cat /proc/sys/kernel/randomize_va_space
setarch $(uname -m) -R ./program        # run once with ASLR disabled

# What is this binary's own hardening?
checksec --file=/usr/bin/ssh            # RELRO, canary, NX, PIE

# Capabilities instead of root:
sudo setcap cap_net_bind_service=+ep ./server
getcap ./server

# Is the process seccomp-confined?  2 = filter mode.
grep Seccomp /proc/<pid>/status

# systemd does most of this declaratively:
#   NoNewPrivileges=yes  PrivateTmp=yes  ProtectSystem=strict
#   SystemCallFilter=@system-service     MemoryMax=512M
```

<a id="44-virtualisation-and-containers-internals"></a>

## 44. Virtualisation & Containers Under the Hood

Virtualisation applies the OS's own trick one level up: give each guest the illusion of a whole machine. Containers do something quite different despite the similar packaging.

<a id="44-1-hypervisors"></a>

### 44.1 Hypervisors

A virtual machine monitor multiplexes real hardware among guest kernels. The hard part is that a guest kernel expects to execute privileged instructions. Three solutions were tried in order:

1. **Trap-and-emulate** — run the guest deprivileged and emulate each trapping instruction. Classic x86 broke this: seventeen instructions failed silently instead of trapping.
2. **Binary translation** (VMware) — rewrite the guest kernel's instruction stream on the fly. Ingenious and complex.
3. **Hardware assist** (Intel VT-x, AMD-V) — add a genuine "guest mode" so privileged instructions trap properly, plus *nested paging* (EPT) so guest-virtual → guest-physical → host-physical translation happens in hardware. This is what everything uses now.

<a id="44-2-containers"></a>

### 44.2 Containers

A container is an ordinary process with three kernel features applied. There is no container object in the kernel — `ps` on the host shows the processes plainly.

- **Namespaces — what it can see** — PID, mount, network, user, UTS, IPC, cgroup, time. Created by passing `CLONE_NEW*` flags to the same `clone()` that makes threads.
- **cgroups — what it can use** — CPU weight and quota, memory limit, I/O bandwidth, PID count. Exceeding the memory limit means an OOM kill scoped to the container.
- **Union file system — what it reads** — Layered, copy-on-write images. Read-only layers shared between containers; writes copy the file up. The same lazy-copy idea as §31, at file granularity.

> **Warning**
>
> Two consequences bite people constantly. First, **a runtime that sizes its thread pool or heap from the host's CPU and memory count will be wrong inside a container**, because `/proc/cpuinfo` and `/proc/meminfo` still describe the host — read `/sys/fs/cgroup/cpu.max` and `memory.max` instead. Second, your process is **PID 1**, so it must reap zombies and handle `SIGTERM`, or use `--init`.

**Building a container by hand**

```bash
# There is no magic. unshare creates namespaces directly.
sudo unshare --pid --fork --mount-proc --uts --net --ipc --mount bash
hostname isolated                 # UTS namespace: does not affect the host
ps aux                            # PID namespace: bash is PID 1
ip addr                           # NET namespace: only loopback exists
exit

# cgroup v2 limits, applied by hand:
sudo mkdir /sys/fs/cgroup/demo
echo "200000 1000000" | sudo tee /sys/fs/cgroup/demo/cpu.max   # 0.2 CPU
echo "256M"           | sudo tee /sys/fs/cgroup/demo/memory.max
echo $$               | sudo tee /sys/fs/cgroup/demo/cgroup.procs
# ...this shell is now limited. Check the accounting:
cat /sys/fs/cgroup/demo/cpu.stat /sys/fs/cgroup/demo/memory.events

# From outside, a container is just processes:
docker run -d --name x --memory 256m --cpus 0.5 nginx
ps -ef | grep nginx               # visible on the host
sudo ls -l /proc/<pid>/ns         # its namespace identifiers
cat /proc/<pid>/cgroup            # which cgroup it belongs to
```

```python
import os

def cgroup_limits():
    """Read the limits that actually apply, not the host's hardware."""
    try:
        quota, period = open("/sys/fs/cgroup/cpu.max").read().split()
        cpus = None if quota == "max" else int(quota) / int(period)
    except FileNotFoundError:
        cpus = None
    try:
        mem = open("/sys/fs/cgroup/memory.max").read().strip()
        mem = None if mem == "max" else int(mem)
    except FileNotFoundError:
        mem = None
    return cpus, mem

cpus, mem = cgroup_limits()
print("host cores reported by the OS:", os.cpu_count())
print("cores this cgroup may use    :", cpus)
print("memory limit (bytes)         :", mem)

# Size pools from the LIMIT, not from cpu_count(). Getting this wrong on
# a 64-core host with a 0.5-CPU quota creates 64 worker threads that
# collectively get half a core - all switching, no throughput.
workers = max(1, int(cpus or os.cpu_count()))
print("threads to start             :", workers)
```

<a id="45-linux-performance-debugging"></a>

## 45. Performance Debugging on Linux

Everything above becomes useful the moment you can measure it. The method matters more than the tools: start from a symptom, form a hypothesis about *which resource* is the constraint, and take the measurement that would disprove it.

<a id="45-1-the-use-method"></a>

### 45.1 The USE method

For every resource, check three things: **U**tilisation, **S**aturation (queued work), **E**rrors. It is systematic, it terminates, and it finds problems that intuition skips past.

| Resource | Utilisation | Saturation | Errors |
| --- | --- | --- | --- |
| CPU | `mpstat -P ALL 1` | run queue in `vmstat`, `/proc/pressure/cpu` | throttling in `cpu.stat` |
| Memory | `free -h`, `MemAvailable` | `si`/`so`, major faults, PSI | OOM kills in `dmesg` |
| Disk | `iostat -xz 1` (%util) | `aqu-sz`, `await`, PSI io | `dmesg`, SMART |
| Network | `sar -n DEV 1` | `ss -ti` retransmits, backlog drops | `ip -s link`, `netstat -s` |

<a id="45-2-the-first-sixty-seconds"></a>

### 45.2 The first sixty seconds

**A triage checklist**

```bash
uptime                  # is load high, and is it rising?
dmesg -T | tail -30     # OOM kills, disk errors, hung tasks
vmstat 1 5              # r (runnable) vs b (blocked); si/so = swapping
mpstat -P ALL 1 3       # one hot core, or all of them? %iowait? %steal?
pidstat 1 3             # which process is responsible
iostat -xz 1 3          # %util, await, queue depth per device
free -h                 # available, not free. Is swap in use?
sar -n DEV 1 3          # network throughput and errors
top -H                  # per-thread view of the top offender

# Then narrow down:
cat /proc/pressure/{cpu,io,memory}     # PSI beats load average
perf top -p <pid>                      # where are the cycles going?
perf record -F 99 -g -p <pid> -- sleep 20 && perf report
strace -c -f -p <pid>                  # which syscalls dominate?

# %steal above zero on a VM means the hypervisor is descheduling you -
# the problem is not on your machine at all.
```

> **Key idea**
>
> Two numbers separate almost every case. **High CPU + slow** → you are compute-bound; profile the code and look at cache misses. **Low CPU + slow** → you are blocked; find the syscall, the lock, or the downstream service. Reaching for a CPU profiler on a blocked process is the most common wasted hour in performance work.

<a id="45-3-flame-graphs-and-ebpf"></a>

### 45.3 Flame graphs and eBPF

A CPU flame graph shows where cycles go: sample stacks at 99 Hz, aggregate, plot width by frequency. An **off-CPU** flame graph is the more useful half for the "low CPU + slow" case: it samples where threads are *blocked*, aggregating by the stack that led to the sleep. eBPF makes both cheap enough to run in production, along with tools like `biolatency`, `runqlat` (scheduler queueing) and `execsnoop`.

**Profiling both halves**

```bash
# On-CPU: where are the cycles spent?
perf record -F 99 -a -g -- sleep 30
perf script | stackcollapse-perf.pl | flamegraph.pl > cpu.svg

# Off-CPU: where is the time spent BLOCKED? Usually more informative.
sudo offcputime-bpfcc -df -p <pid> 30 | flamegraph.pl > offcpu.svg

# Scheduler latency: how long do runnable threads wait for a core?
sudo runqlat-bpfcc 10 1

# Block I/O latency distribution:
sudo biolatency-bpfcc 10 1

# What is being executed, system-wide? Great for finding surprise forks.
sudo execsnoop-bpfcc

# One-off questions with bpftrace:
sudo bpftrace -e 'tracepoint:syscalls:sys_enter_openat { @[comm] = count(); }'
sudo bpftrace -e 'kprobe:vfs_read { @bytes = hist(arg2); }'
```

<a id="46-cheat-sheet"></a>

## 46. Cheat Sheet

<a id="46-1-latency-numbers"></a>

### 46.1 Latency numbers

| Operation | Time | If L1 were 1 second |
| --- | --- | --- |
| L1 cache reference | `1 ns` | 1 second |
| Branch mispredict | `3 ns` | 3 seconds |
| L2 cache reference | `4 ns` | 4 seconds |
| Mutex lock/unlock, uncontended | `20 ns` | 20 seconds |
| Main memory reference | `100 ns` | 1.5 minutes |
| Compress 1 KB with Snappy | `2 µs` | 33 minutes |
| System call | `1–2 µs` | ~25 minutes |
| Context switch | `1–5 µs` | ~1 hour |
| Send 1 KB over 1 Gbps | `10 µs` | 3 hours |
| SSD random read | `100 µs` | 1 day |
| Read 1 MB sequentially from SSD | `250 µs` | 3 days |
| Round trip within a datacentre | `500 µs` | 6 days |
| Disk seek | `10 ms` | 4 months |
| Round trip California ↔ Netherlands | `150 ms` | 5 years |

<a id="46-2-the-system-calls-worth-knowing-by-heart"></a>

### 46.2 The system calls worth knowing by heart

| Area | Calls |
| --- | --- |
| Processes | `fork`, `clone`, `execve`, `wait4`, `exit_group`, `getpid`, `kill` |
| Files | `open`, `read`, `write`, `close`, `lseek`, `stat`, `unlink`, `rename`, `fsync` |
| Descriptors | `dup2`, `pipe`, `fcntl`, `splice`, `sendfile` |
| Memory | `mmap`, `munmap`, `mprotect`, `brk`, `madvise`, `mlock` |
| Sockets | `socket`, `bind`, `listen`, `accept4`, `connect`, `setsockopt` |
| Waiting | `epoll_create1`, `epoll_ctl`, `epoll_wait`, `futex`, `io_uring_enter` |
| Isolation | `unshare`, `setns`, `seccomp`, `prctl`, `capset` |

<a id="46-3-files-that-answer-questions"></a>

### 46.3 Files that answer questions

| Path | Tells you |
| --- | --- |
| `/proc/PID/status` | state, threads, VmRSS, VmSwap, seccomp mode |
| `/proc/PID/maps`, `smaps_rollup` | every mapping, and where the memory really went |
| `/proc/PID/fd/` | open descriptors — including deleted-but-open files |
| `/proc/PID/stack`, `wchan` | which kernel function a blocked task is sitting in |
| `/proc/PID/limits`, `cgroup` | rlimits, and which container it belongs to |
| `/proc/pressure/{cpu,io,memory}` | PSI — the single best saturation signal |
| `/proc/meminfo`, `slabinfo`, `buddyinfo` | where all the RAM is |
| `/sys/fs/cgroup/*` | the limits that actually apply to you |
| `/sys/block/DEV/queue/*` | rotational, scheduler, read-ahead, queue depth |

<a id="47-pattern-recognition-playbook"></a>

## 47. Pattern-Recognition Playbook

Symptom on the left, the mechanism from this course on the right. Most production mysteries are on this list.

| Symptom | Almost certainly | Confirm with |
| --- | --- | --- |
| High latency, CPUs idle | blocked on I/O, a lock, or a downstream call (§19, §25) | `ps` state, off-CPU profile, thread dump |
| High CPU, low throughput | cache misses, lock contention, or GC (§25, §35) | `perf stat`, `perf top` |
| Load average huge, CPUs idle | tasks stuck in `D` state — storage (§19) | `ps -eo stat,wchan`, `iostat` |
| Everything freezes, disk at 100% | thrashing (§33) | `vmstat` si/so, `/proc/pressure/memory` |
| Killed with exit code 137 | OOM killer or a cgroup memory limit (§31, §44) | `dmesg`, `memory.events` |
| RSS grows and never falls | allocator free lists, not necessarily a leak (§34) | `malloc_stats`, `smaps_rollup`, valgrind |
| `df` full but `du` small | deleted files still held open (§38) | `lsof +L1` |
| "Too many open files" | descriptor leak or a low `RLIMIT_NOFILE` (§19) | `ls /proc/PID/fd \| wc -l` |
| Data lost after a power cut | no `fsync`, or no directory `fsync` (§40) | read the write path; `strace -e fsync` |
| Wrong answers only under load | a data race (§25) | thread sanitiser; look for unlocked shared state |
| Hangs, no CPU used | deadlock (§28) | thread dump — two threads, two locks, opposite order |
| Spins at 100%, no progress | livelock or a busy-wait loop (§28) | `perf top` shows the retry loop |
| Slow only after container start | cold page cache, or cgroup CPU throttling (§35, §44) | `cpu.stat` `nr_throttled` |
| p99 spikes on an idle SSD | flash garbage collection, or THP compaction (§30, §42) | `biolatency`, THP setting |
| Slow on a big machine only | NUMA remote memory or cross-socket migration (§24) | `numastat`, `perf stat -e node-load-misses` |
| `%steal` above zero | the hypervisor is descheduling your vCPU (§44) | `mpstat -P ALL` — not your problem to fix |

<a id="47-1-the-three-moves-behind-every-mechanism"></a>

### 47.1 The three moves behind every mechanism

1. **Add a level of indirection.** Page tables, file descriptors, the VFS, the IDT, the FTL inside an SSD. Costs a lookup; buys relocation, sharing and protection.
2. **Cache the expensive thing.** TLB, page cache, dentry cache, allocator free lists, per-CPU run queues. Costs coherence and staleness; buys orders of magnitude.
3. **Do it lazily.** Demand paging, copy-on-write, overcommit, delayed allocation, buffered writes. Costs a fault later and a durability window; buys never paying for what you do not use.

> **Key idea**
>
> Meet an unfamiliar mechanism and ask which of the three it is. Then ask what it costs, because all three have the same shape of bill: indirection costs a lookup, caching costs staleness, laziness costs a spike at the worst moment. Every "surprising" OS behaviour in this course is one of those three bills arriving.

<a id="48-where-to-go-next"></a>

## 48. Where to Go Next

1. 📚 Browse the [Operating Systems catalog](os-courses.html) or jump back to [Basic](#basic) for a quick refresher.

Reading about this material does not stick. Building small pieces of it does. The projects below are ordered so each one uses what the previous one taught, and each is small enough to finish.

<a id="48-1-six-projects-in-order"></a>

### 48.1 Six projects, in order

1. **A shell.** `fork`, `exec`, `wait`, then pipes with `pipe` and `dup2`, then redirection, then background jobs and `SIGCHLD`. You will get the descriptor-closing bug and learn more from it than from this page. *Covers §19, §19, §36, §37, §38.*
2. **A thread pool with a bounded queue.** Mutex plus two condition variables, graceful shutdown, and a deliberate test that would fail without the loop around `wait`. *Covers §33–27.*
3. **A memory allocator.** Start with `sbrk` and a free list, add splitting and coalescing, then size classes. Measure fragmentation against `malloc`. *Covers §29, §34.*
4. **A scheduler simulator.** Implement FCFS, SJF, RR, priority and MLFQ over the same workload and plot the metrics from §22. Then add I/O bursts and watch which policies cope. *Covers §30–23.*
5. **A page-replacement simulator.** FIFO, LRU, Clock and Optimal on a real trace (`valgrind --tool=lackey` will produce one). Reproduce Belady's anomaly deliberately. *Covers §39–33.*
6. **A user-space file system with FUSE.** Inodes, directories, and a block allocator. Then kill it mid-write and see exactly why journalling exists. *Covers §46–40.*

<a id="48-2-then-look-at-your-own-machine"></a>

### 48.2 Then look at your own machine

- **Read `/proc` for a real service** — Its maps, its descriptors, its cgroup, its state. Predict what you will find before you look.
- **Trace a request end to end** — `strace -f` one HTTP request through your service and count the syscalls. The number is usually shocking.
- **Make a flame graph of something slow** — Then make an off-CPU one and see how different the story is.
- **Break something on purpose** — Fill a disk, exhaust descriptors, trigger an OOM kill, cause a deadlock. Recognising the signature later is worth more than reading about it.

<a id="48-3-going-deeper"></a>

### 48.3 Going deeper

1. 📘 [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — free, and the clearest book on this material. Virtualisation, then concurrency, then persistence.
2. 🧪 [MIT 6.1810 and xv6](https://pdos.csail.mit.edu/6.828/) — a complete Unix kernel you can read in a weekend, with labs that make you implement page tables, a scheduler and a file system.
3. 🐧 [LWN's kernel index](https://lwn.net/Kernel/Index/) — how the ideas here are actually evolving: EEVDF, MGLRU, io_uring, folios.
4. 🔍 [Brendan Gregg — Linux performance](https://www.brendangregg.com/linuxperf.html) — the USE method, flame graphs, and the eBPF toolkit.
5. 📖 [man7.org](https://man7.org/linux/man-pages/) — the manual pages are the specification, and section 2 and 7 are far better written than their reputation suggests.
6. 🖥️ ["CPU utilization is wrong"](https://www.brendangregg.com/blog/2017-05-09/cpu-utilization-is-wrong.html) — a short read that will change how you interpret every dashboard you own.

> **Key idea**
>
> If you remember one thing from forty sections: **the operating system is not magic, it is a set of trades somebody made on your behalf.** Learn what each one bought and what it cost, and the machine stops being mysterious — it becomes a system you can reason about, and occasionally out-argue.

> *"Those who do not understand Unix are condemned to reinvent it, poorly."* — Henry Spencer

---

TechToday Study Library — Operating Systems
