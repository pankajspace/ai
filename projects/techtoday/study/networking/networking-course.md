<!--
Source: networking-course.html
Title: Computer Networking Course | TechToday
Description: A complete Computer Networking course from Basic mental models to Advanced protocol internals — Ethernet, ARP, IPv4 and IPv6, subnetting, routing, OSPF and BGP, NAT, DHCP, UDP and TCP internals, DNS, HTTP/1.1 through HTTP/3, TLS, load balancing, CDNs, cloud networking, security and performance debugging.
Theme-color: #0b0d10
Stylesheets: networking-study.css, ../../site-header.css
Scripts: networking-study.js
-->

Navigation: [TechToday](../../index.html) · [← Networking Courses](networking-courses.html)

<a id="networking-course"></a>

# Computer Networking

A network is a machine you can never see all of at once, which is why it is usually taught as a list of acronyms. Start with **Basic** (14 topics) for the everyday mental models, animations and commands you meet every week, then continue to **Advanced** (38 topics) for protocol internals, IPv6, OSPF and BGP, TCP tuning, HTTP/2 and QUIC, cloud networking, security and production debugging. Press **Play** on any animation to watch the idea move, and switch the language tabs to read the code in Python, JavaScript or the shell.

> **Key idea**
>
> The whole subject answers one question: **how do you get a message from one machine to another when nobody in the middle knows both ends, links keep failing, and everything is shared with strangers?** Every mechanism below — MAC addresses, IP, routing, TCP, DNS, TLS — is one layer's answer to a slice of that question, and every layer works by *trusting the layer below to be unreliable*.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [What a Network Actually Is](#1-what-a-network-is)
2. [The Link Layer — MAC, Switches & ARP](#2-the-link-layer)
3. [IP Addresses & Subnets](#3-ip-addresses-and-subnets)
4. [Routing & NAT](#4-routing-and-nat)
5. [Ports, Sockets & the Two Transports](#5-ports-and-transports)
6. [The TCP Connection](#6-the-tcp-connection)
7. [Reliability — Loss & Retransmission](#7-reliability)
8. [Flow Control & Congestion Control](#8-flow-and-congestion-control)
9. [DNS](#9-dns)
10. [HTTP — 1.1, 2 and 3](#10-http)
11. [TLS & HTTPS](#11-tls-and-https)
12. [Proxies, Load Balancers & CDNs](#12-proxies-and-cdns)
13. [Debugging a Network Problem](#13-debugging)
14. [Basic Recap: The Whole Thing on One Page](#14-basic-recap)

**Advanced**

15. [Why Layers Exist](#15-why-layers-exist)
16. [The OSI and TCP/IP Models](#16-osi-and-tcp-ip)
17. [Encapsulation and the Life of a Frame](#17-encapsulation)
18. [Latency, Bandwidth and the Bandwidth-Delay Product](#18-latency-and-bandwidth)
19. [The Link Layer and Ethernet](#19-the-link-layer-ethernet)
20. [Switching, VLANs and Spanning Tree](#20-switching-and-vlans)
21. [ARP and Neighbour Discovery](#21-arp-and-ndp)
22. [IPv4 Addressing](#22-ipv4-addressing)
23. [Subnetting and CIDR Arithmetic](#23-subnetting)
24. [IPv6](#24-ipv6)
25. [The IP Header, MTU and Fragmentation](#25-the-ip-header)
26. [ICMP, ping and traceroute](#26-icmp)
27. [Routing Fundamentals](#27-routing)
28. [Interior Routing — RIP and OSPF](#28-interior-routing)
29. [BGP and the Shape of the Internet](#29-bgp)
30. [NAT and Private Addressing](#30-nat)
31. [DHCP and Autoconfiguration](#31-dhcp)
32. [Ports, Sockets and the Socket API](#32-sockets)
33. [UDP](#33-udp)
34. [TCP Connection Management](#34-tcp-connections)
35. [TCP Reliability](#35-tcp-reliability)
36. [TCP Flow Control](#36-tcp-flow-control)
37. [TCP Congestion Control](#37-tcp-congestion-control)
38. [TCP Performance Tuning](#38-tcp-tuning)
39. [DNS in Depth](#39-dns)
40. [HTTP/1.1](#40-http11)
41. [HTTP/2](#41-http2)
42. [HTTP/3 and QUIC](#42-http3)
43. [TLS and the PKI](#43-tls)
44. [Writing Network Code](#44-network-code)
45. [Proxies and Load Balancing](#45-proxies)
46. [CDNs and Anycast](#46-cdns)
47. [Cloud Networking](#47-cloud-networking)
48. [Network Security](#48-security)
49. [Performance Debugging Playbook](#49-performance-debugging)
50. [Cheat Sheet](#50-cheat-sheet)
51. [Pattern-Recognition Playbook](#51-pattern-playbook)
52. [Where to Go Next](#52-where-to-go-next)

---

<a id="basic"></a>

## Basic

The fourteen ideas every software engineer meets at work: encapsulation, switching and ARP, subnets, routing and NAT, TCP reliability and congestion control, DNS, HTTP, TLS, load balancers, CDNs and bottom-up debugging — each with a mental model, an animation and runnable commands. Stop here and you can already diagnose most production network failures.

<a id="unit-1"></a>

## Unit 1 — Getting Packets Across

How a packet crosses one link and then the internet: MAC addresses, IP addressing, routing and NAT.

<a id="1-what-a-network-is"></a>

## 1. What a Network Actually Is

Before any protocol, one idea: **a network is not a wire between you and the server**. There is no circuit, no reserved path, nothing that belongs to your conversation. There is only a sequence of independent machines, each of which receives a chunk of bytes, looks at the front of it, and shoves it one step further. Nobody along the way knows the whole route, remembers your previous packet, or promises that the next one will arrive.

Everything else in networking is built to make that brutal arrangement feel like a reliable pipe. And the tool used to build it is **layering**: each layer solves exactly one problem, and hands the rest down.

> **Analogy** 📮
>
> **Picture it — a letter inside an envelope inside a mailbag**
>
> You write a letter (the HTTP request). You put it in an envelope addressed to a person (TCP: which conversation). That envelope goes into a larger one addressed to a building in another city (IP: which machine). That goes into a mailbag addressed to *the next depot down the road* — and the mailbag is thrown away and rewritten at every single depot (Ethernet: this hop only). The letter itself is never opened until it reaches the person named on the innermost envelope.

That is the whole model, and it is worth stating the consequence plainly: **the outermost header is always local and temporary; the innermost is end to end**. A router rewrites the mailbag and leaves everything inside untouched. That single rule explains why you can change from Wi-Fi to fibre mid-download, why a firewall can filter on IP addresses but needs extra work to see HTTP, and why encryption at one layer hides everything above it and nothing below it.

> **Interactive animation:** `encapsulation` — rendered by the page script in the HTML version.

- **Ethernet header** `14 B`
- **IP header** `20 B`
- **TCP header** `20 B`
- **Typical MTU** `1500 B`

<a id="the-four-layers-you-need"></a>

### The four layers you actually need

Textbooks teach seven OSI layers. In practice you need four, and you should be able to name what each one adds that the one below could not do:

- **Link (Ethernet, Wi-Fi)** — Moves a frame between two devices *on the same physical segment*. Addresses are MAC addresses, burnt into the NIC. Has no idea what a network is.
- **Network (IP)** — Moves a packet between any two machines on Earth, hop by hop. Addresses are IP addresses, assigned by location in the topology. Makes no promise of delivery, order, or speed.
- **Transport (TCP, UDP)** — Moves data between two *programs*. Adds port numbers so one machine can hold thousands of conversations — and, in TCP's case, adds the illusion of a reliable ordered stream.
- **Application (HTTP, DNS, TLS)** — Gives the bytes meaning. This is where your code lives, and it is the only layer that knows what a "request" or a "web page" is.

> **Tip**
>
> When something is broken, debug **bottom up**, because a lower layer failing always looks like a higher layer failing. Do I have a link? Do I have an IP and a gateway? Can I ping the gateway? Can I resolve the name? Can I open the port? Does the request return? Five commands in that order find the fault far faster than staring at application logs.

**Interview question**

*Your service can reach a database by IP but not by hostname. Which layer is broken, and why does that immediately tell you where to look?*

Reaching it by IP proves the link, network and transport layers are fine — frames leave, routing works, the port is open. Only the *name to address* step failed, and that is DNS, an application-layer service. So the fault is in the resolver configuration, the DNS server, or the record itself — never in routing or firewalls. Layering turns "the network is broken" into a two-line diagnosis.

**Prove it, layer by layer**

```bash
# link + network: is there a route and does the far end answer?
ip route get 10.0.4.21
ping -c2 10.0.4.21

# transport: is the port actually open?
nc -vz 10.0.4.21 5432

# application: does the name resolve at all?
dig +short db.internal
resolvectl query db.internal
```

```python
import socket

host = "db.internal"

try:
    infos = socket.getaddrinfo(host, 5432, proto=socket.IPPROTO_TCP)
    print("resolved:", {i[4][0] for i in infos})
except socket.gaierror as exc:
    # gaierror is *always* a name-resolution failure, never a routing one
    print("DNS failed:", exc)

# compare with the same test against the literal address
with socket.create_connection(("10.0.4.21", 5432), timeout=2) as s:
    print("tcp to the IP works:", s.getpeername())
```

> **Warning**
>
> **The most useful number in networking is the round trip time.** Bandwidth you can buy; latency is bounded by physics. Light in fibre covers roughly 200 km per millisecond, and real paths are far from straight — so London to New York is about 70 ms round trip and always will be. Any design that needs ten sequential round trips has a floor of 700 ms no matter how fast the servers are.

---

<a id="2-the-link-layer"></a>

## 2. The Link Layer — MAC, Switches & ARP

- **MAC address** `48 bits`
- **Scope** `one segment`
- **Switch lookup** `O(1)`
- **ARP cache life** `~minutes`

Your network card cannot send anything to an IP address. It can only put a frame on the wire addressed to a **MAC address** — 48 bits, assigned by the manufacturer, flat and unstructured. Flat is the important word: a MAC address tells you *who*, never *where*. There is no organisation to it, so no router could ever build a table of the world's MAC addresses.

> **Analogy** 🏢
>
> **Picture it — names versus street addresses**
>
> A MAC address is a person's name: unique, permanent, and completely useless for delivery unless you already know which room they are in. An IP address is a street address: it encodes location, so anybody can narrow it down without knowing the person. Networks need both — the name for the last few metres, the street address for everything else.

The device that connects machines on a segment is a **switch**, and it is remarkable mostly for how little configuration it needs. It learns the entire topology from ordinary traffic, using one rule: *the source address of an arriving frame tells me which port that machine is on*.

> **Interactive animation:** `switching` — rendered by the page script in the HTML version.

- **Strength — zero configuration** — Plug in a switch and it works. It builds its forwarding table from the traffic itself, and ages entries out when machines move.
- **Strength — real parallelism** — Two pairs of machines on different ports can talk simultaneously at full speed. The old shared hub gave everyone one collision domain; a switch gives each port its own.
- **Weakness — broadcasts reach everyone** — ARP, DHCP and discovery protocols are flooded to every port forever. One flat segment with thousands of hosts spends real bandwidth and CPU on noise.
- **Weakness — loops are catastrophic** — Two switches wired in a loop flood a broadcast to each other endlessly. Without spanning tree, one cable turns a working LAN into a dead one in seconds.

<a id="arp-the-missing-link"></a>

### ARP — the missing link between the two address types

So the machine has an IP address to send to, and a NIC that only understands MAC addresses. Something must bridge the two, and that something is **ARP** — a protocol so simple it is almost rude: shout the question at everyone on the segment and wait for the one machine that recognises itself.

> **Interactive animation:** `arp` — rendered by the page script in the HTML version.

> **Key idea**
>
> The decision every host makes before sending *any* packet: **mask the destination with my own subnet mask. Same network → ARP for the destination itself. Different network → ARP for the default gateway.** That is the entire routing logic of an ordinary machine, and it explains why a wrong subnet mask breaks connectivity in one direction only, and why a wrong gateway breaks everything except the local subnet.

**Interview question**

*Two machines on the same switch, same subnet, cannot ping each other. What do you check, in what order?*

Because they are on the same subnet, *no routing is involved at all* — so the gateway, the routing table and the firewall's forwarding rules are all irrelevant. That leaves three possibilities, and the ARP cache distinguishes them immediately. If the ARP entry is `INCOMPLETE`, the ARP request itself is not getting a reply — physical link, VLAN mismatch, or a host-level firewall blocking ARP. If the ARP entry *resolves* but ping still fails, the frames are arriving and ICMP is being dropped by a host firewall. If the two machines disagree about the mask, one thinks the other is remote and sends via the gateway.

**Answer — inspect the layer-2 state**

```bash
ip -brief addr             # my address and mask - do we really agree on the subnet?
ip neigh                   # the ARP cache: REACHABLE, STALE or INCOMPLETE?
ip neigh flush all         # force a fresh ARP round for a clean test

# watch the actual ARP conversation on the wire
sudo tcpdump -ni eth0 arp

# INCOMPLETE  -> nothing replied: link, VLAN, or host firewall
# REACHABLE but ping fails -> frames arrive, ICMP is being filtered
```

```python
import ipaddress

def is_local(src: str, dst: str, prefix: int) -> bool:
    """The exact test every host performs before sending a packet."""
    net = ipaddress.ip_network(f"{src}/{prefix}", strict=False)
    return ipaddress.ip_address(dst) in net

# both hosts agree - frames go directly, ARP for the destination
print(is_local("10.0.0.7", "10.0.0.9", 24))    # True

# one host was configured /25 by mistake: it now thinks .130 is remote
print(is_local("10.0.0.7", "10.0.0.130", 25))  # False -> sent to the gateway
```

> **Warning**
>
> **ARP has no authentication whatsoever.** Any machine on the segment can answer "that IP is me", and everyone will believe it — that is ARP spoofing, and it is why being on the same LAN as an attacker is genuinely dangerous, and why TLS matters even on a network you own.

<a id="3-ip-addresses-and-subnets"></a>

## 3. IP Addresses & Subnets

- **IPv4 address** `32 bits`
- **IPv6 address** `128 bits`
- **/24 usable hosts** `254`
- **Router lookup** `longest prefix`

An IPv4 address is 32 bits, and the dots are decoration. What makes it useful is that it is **hierarchical**: the left-hand bits identify a network, the right-hand bits identify a host inside it, and a router only ever has to care about the left-hand part. That is what lets the entire internet be routed with under a million table entries instead of billions.

> **Analogy** ☎️
>
> **Picture it — a phone number**
>
> `+44 20 7946 0123`. The exchange in Tokyo does not know that subscriber; it knows only that `+44` goes to the UK. London's exchange knows `20` is its own and looks at the rest. Each level strips a prefix it understands and ignores the rest. Subnet masks are the same idea with the boundary made explicit — and made *movable*.

The notation `10.0.4.0/24` means "the first 24 bits are the network". Everything you need — network address, broadcast address, host range, host count — falls straight out of that one number with an AND and an OR.

> **Interactive animation:** `subnetting` (option=26) — rendered by the page script in the HTML version.

> **Key idea**
>
> Two facts carry almost all subnetting questions. **Every extra prefix bit halves the block**: /24 = 254 usable, /25 = 126, /26 = 62, /27 = 30, /28 = 14, /29 = 6, /30 = 2. And **a longer prefix always wins** in a routing table, regardless of row order — which is how a specific override coexists with a catch-all default route.

- **Private ranges — reusable everywhere**`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Never routed on the internet, which is why every office and every VPC can use them at once.
- **Loopback — `127.0.0.0/8`** — Never leaves the machine. Binding a server to `127.0.0.1` instead of `0.0.0.0` is the single most common reason a container is unreachable.
- **Link-local — `169.254.0.0/16`** — Self-assigned when DHCP fails. Seeing it means "nobody answered my DHCP request", not "my network is fine".
- **Overlapping ranges** — Two sites that both chose `10.0.0.0/16` can never be joined by a VPN without NAT. Pick your private ranges as if you will merge companies one day.

<a id="getting-an-address"></a>

### Getting an address in the first place

A machine joining a network has a chicken-and-egg problem: it needs an address to talk, and it must talk to get one. **DHCP** breaks the cycle with broadcast, and while it is at it hands over the mask, gateway and DNS servers — most of what you think of as "network settings" arrives in one message.

> **Interactive animation:** `dhcp` — rendered by the page script in the HTML version.

**Interview question**

*You need to carve `10.20.0.0/16` into subnets for three availability zones, each with a public and a private subnet. What do you allocate, and what goes wrong if you make them too small?*

Six subnets means borrowing three bits (2³ = 8 blocks, two spare for growth), giving six `/19`s of 8,190 hosts each. The reason to be generous is that **a subnet cannot be resized after it has resources in it** — you would have to rebuild. The reason not to use the whole /16 is that you will eventually peer this network with another one, and overlapping ranges cannot be peered at all. Allocate a large block, subnet it sparsely, and leave gaps.

**Answer — subnet arithmetic in code**

```python
import ipaddress

vpc = ipaddress.ip_network("10.20.0.0/16")

# borrow 3 bits -> eight /19 blocks, six used, two held in reserve
blocks = list(vpc.subnets(prefixlen_diff=3))
names = ["public-a", "private-a", "public-b", "private-b", "public-c", "private-c"]

for name, net in zip(names, blocks):
    hosts = net.num_addresses - 2          # network + broadcast are not usable
    print(f"{name:<11} {net}  {net[1]} - {net[-2]}  ({hosts} hosts)")
# public-a    10.20.0.0/19  10.20.0.1 - 10.20.31.254  (8190 hosts)
# private-a   10.20.32.0/19  10.20.32.1 - 10.20.63.254  (8190 hosts)
# public-b    10.20.64.0/19  10.20.64.1 - 10.20.95.254  (8190 hosts)
# private-b   10.20.96.0/19  10.20.96.1 - 10.20.127.254  (8190 hosts)
# public-c    10.20.128.0/19  10.20.128.1 - 10.20.159.254  (8190 hosts)
# private-c   10.20.160.0/19  10.20.160.1 - 10.20.191.254  (8190 hosts)

# the membership test a router performs, in one line
print(ipaddress.ip_address("10.20.36.9") in blocks[1])   # True
```

```javascript
const toInt = (ip) => ip.split(".").reduce((a, o) => (a << 8) + Number(o), 0) >>> 0;
const toIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");

function subnets(cidr, extraBits) {
    const [base, prefix] = cidr.split("/");
    const newPrefix = Number(prefix) + extraBits;
    const size = 2 ** (32 - newPrefix);
    return Array.from({ length: 2 ** extraBits }, (_, i) => {
        const network = (toInt(base) + i * size) >>> 0;
        return {
            cidr: `${toIp(network)}/${newPrefix}`,
            firstHost: toIp(network + 1),
            lastHost: toIp(network + size - 2),
            hosts: size - 2,
        };
    });
}

console.table(subnets("10.20.0.0/16", 3).slice(0, 6));
```

> **Tip**
>
> IPv6 removes the arithmetic entirely: subnets are **always /64**, addresses are plentiful, and NAT is unnecessary. The habits that survive are the same — hierarchy, prefixes and longest-prefix match — which is why learning IPv4 subnetting is still worth an afternoon.

<a id="4-routing-and-nat"></a>

## 4. Routing & NAT

- **Router's memory of you** `none`
- **Decision per packet** `next hop only`
- **TTL start** `64`
- **Internet routing table** `~950k prefixes`

A router does one job, millions of times a second: take a packet, find the longest matching prefix in its table, decrement the TTL, wrap the packet in a fresh link-layer frame for that next hop, and forget it ever existed. **No router knows the full path.** The route is an emergent property of a lot of independent local decisions.

> **Analogy** 🚏
>
> **Picture it — asking directions in a strange city**
>
> You do not ask for the whole route. You ask one person, who points down a road; at the next junction you ask again. Nobody you meet knows your entire journey, and if a road closes the next person simply points somewhere else. You arrive anyway — and two friends making the same trip may take different streets.

> **Interactive animation:** `routing` — rendered by the page script in the HTML version.

> **Key idea**
>
> **Longest prefix match** is the one rule to memorise. Rows are not tried in order and there is no "first match wins" — the most specific prefix always wins. `0.0.0.0/0` matches everything, which is why it is the default route and always the loser in any tie.

<a id="nat-in-practice"></a>

### NAT — why your laptop's address is a lie

Your machine almost certainly has a private address that is meaningless on the internet. A NAT device rewrites the source address and port on the way out, remembers the swap, and reverses it on the way back. It was invented to conserve IPv4 addresses, and it accidentally became the firewall most people rely on.

> **Interactive animation:** `nat` — rendered by the page script in the HTML version.

- **Strength — one address for thousands** — Port translation means a single public IP can serve an entire office. This is the only reason IPv4 survived the 2010s.
- **Strength — closed by default** — An unsolicited inbound packet has no table entry and is dropped. Free protection, at least against untargeted scanning.
- **Weakness — inbound needs plumbing** — Port forwarding, STUN, TURN and hole punching all exist because NAT broke the end-to-end model that peer-to-peer protocols assumed.
- **Weakness — mappings expire silently** — An idle TCP mapping is dropped after minutes to hours. The connection is not closed — it is *forgotten*, so the next packet vanishes and the app hangs until a timeout.

**Interview question**

*A long-lived worker connection to a database "goes stale" every night, and only in the cloud environment. Why, and what fixes it?*

Between the worker and the database sits a NAT gateway (or a load balancer) with an idle timeout — commonly 350 seconds on cloud NAT. Overnight the connection is idle past that, and the mapping is silently deleted. Neither end is told, so both still believe the connection is `ESTABLISHED`. The next query is sent into a void and blocks until the TCP retransmission timer eventually gives up, minutes later. The fix is to send traffic more often than the timeout: **TCP keep-alives set well below the idle timer**, or an application-level ping, or a connection pool that recycles idle connections. Retries alone do not help, because the first query after the gap is always lost.

**Answer — keep the mapping alive**

```python
import socket

s = socket.create_connection(("db.internal", 5432))

# start probing after 60s idle, every 15s, give up after 4 failures
s.setsockopt(socket.SOL_SOCKET, socket.SO_KEEPALIVE, 1)
s.setsockopt(socket.IPPROTO_TCP, socket.TCP_KEEPIDLE, 60)
s.setsockopt(socket.IPPROTO_TCP, socket.TCP_KEEPINTVL, 15)
s.setsockopt(socket.IPPROTO_TCP, socket.TCP_KEEPCNT, 4)

# a probe every 60s is far below a 350s NAT timeout, so the mapping never expires
# - and a genuinely dead peer is now detected in ~2 minutes instead of ~15
```

```bash
# system-wide defaults are far too patient for NATed paths
sysctl net.ipv4.tcp_keepalive_time     # 7200 = two hours!
sysctl -w net.ipv4.tcp_keepalive_time=60
sysctl -w net.ipv4.tcp_keepalive_intvl=15
sysctl -w net.ipv4.tcp_keepalive_probes=4

# is the connection really still there? Send-Q stuck and growing = nobody is listening
ss -tino state established '( dport = :5432 )'
```

---

<a id="unit-2"></a>

## Unit 2 — Transport

How two programs hold a reliable conversation over an unreliable network.

<a id="5-ports-and-transports"></a>

## 5. Ports, Sockets & the Two Transports

- **Port number** `16 bits`
- **UDP header** `8 B`
- **TCP header** `20 B+`
- **Demux key** `4-tuple`

IP gets a packet to a machine. It does not get it to *a program* — and a machine runs hundreds. The transport layer adds a 16-bit **port number** at each end, and the kernel uses the resulting four values to decide which socket the bytes belong to.

> **Analogy** 🏨
>
> **Picture it — a hotel and its room numbers**
>
> The street address gets the post to the building; the room number gets it to the guest. The front desk can hold a thousand simultaneous conversations without confusion because every letter carries both. And two different guests can write to the same room in another hotel at the same time — the reply finds its way back because the *pair* of rooms is unique.

> **Interactive animation:** `sockets` — rendered by the page script in the HTML version.

> **Key idea**
>
> A connection is identified by the **four-tuple** `(src ip, src port, dst ip, dst port)`. Only one of the four must differ for two connections to be distinct. So a server is *not* limited to 65535 connections on port 443 — but a client connecting repeatedly to **the same** destination is limited by its ephemeral port range, which is where "cannot assign requested address" under load comes from.

On top of ports sit exactly two transports worth knowing. They differ in one decision — *who is responsible for loss* — and everything else follows from it.

> **Interactive animation:** `udp-vs-tcp` (option=udp) — rendered by the page script in the HTML version.

|   | UDP | TCP |
| --- | --- | --- |
| Unit | datagram — boundaries preserved | byte stream — boundaries lost |
| Setup cost | none, first packet is data | one round trip before any data |
| On loss | gone, silently | retransmitted automatically |
| On reorder | delivered out of order | buffered and reordered |
| Congestion | none — you can flood a link | backs off automatically |
| Natural fit | DNS, voice, video, games, QUIC | HTTP, databases, SSH, anything transactional |

> **Warning**
>
> **TCP is a byte stream, not a message stream.** Two `send()` calls may arrive as one `recv()`, and one `send()` may arrive as three. Any protocol over TCP must carry its own framing — a length prefix, a delimiter, or chunked encoding. Assuming "one send, one receive" is the most common bug in hand-rolled network code, and it usually only shows up under load or across the internet, never on localhost.

**Interview question**

*Write a TCP client that reads a length-prefixed message correctly. Why can you not just call `recv(n)` once?*

Because `recv(n)` means "give me *up to* n bytes" — it returns whatever has arrived, which may be 1 byte or 3 of the 4 header bytes. The stream has no memory of your message boundaries, so the reader must loop until it has exactly what it needs. This is the code every protocol library has at its core.

**Answer — frame a byte stream**

```python
import socket, struct

def recv_exactly(sock: socket.socket, n: int) -> bytes:
    """recv() returns 'up to n' bytes - so loop until we truly have n."""
    buf = bytearray()
    while len(buf) < n:
        chunk = sock.recv(n - len(buf))
        if not chunk:                      # empty bytes = peer closed cleanly
            raise ConnectionError(f"closed after {len(buf)} of {n} bytes")
        buf += chunk
    return bytes(buf)

def read_message(sock: socket.socket) -> bytes:
    header = recv_exactly(sock, 4)         # 4-byte big-endian length prefix
    (length,) = struct.unpack("!I", header)
    if length > 10 * 1024 * 1024:          # never trust a length off the wire
        raise ValueError("message too large")
    return recv_exactly(sock, length)

def send_message(sock: socket.socket, payload: bytes) -> None:
    sock.sendall(struct.pack("!I", len(payload)) + payload)   # sendall loops for you
```

```javascript
const net = require("net");

function readMessages(socket, onMessage) {
    let buffer = Buffer.alloc(0);

    socket.on("data", (chunk) => {
        // chunks are arbitrary slices of the stream - accumulate, then parse
        buffer = Buffer.concat([buffer, chunk]);

        while (buffer.length >= 4) {
            const length = buffer.readUInt32BE(0);
            if (buffer.length < 4 + length) break;      // message not complete yet
            onMessage(buffer.subarray(4, 4 + length));
            buffer = buffer.subarray(4 + length);        // may hold the next message
        }
    });
}

const socket = net.createConnection({ host: "127.0.0.1", port: 9000 });
readMessages(socket, (msg) => console.log("message:", msg.toString()));
```

<a id="6-the-tcp-connection"></a>

## 6. The TCP Connection

- **Setup** `1 RTT`
- **Teardown** `4 segments`
- **TIME_WAIT** `~60 s`
- **State lives in** `both kernels`

A TCP connection is not a thing in the network. It is **agreed state in two kernels** — two sets of sequence numbers, windows and timers that happen to be consistent. Routers in between know nothing about it. That is why a connection survives a route change, and why it can also be "established" on one side and long gone on the other.

> **Interactive animation:** `tcp-handshake` — rendered by the page script in the HTML version.

> **Analogy** 📞
>
> **Picture it — "can you hear me?"**
>
> Before a serious phone call you both confirm the line works: "hello?" — "yes, I hear you, can you hear me?" — "yes". Three messages, and only now does either of you start talking. TCP does exactly this, and for exactly the same reason: *each side needs proof that the other can both send and receive*.

> **Key idea**
>
> Three states you will actually see in `ss` or `netstat`, and what each one accuses:
>
> - **SYN_SENT** piling up — your SYNs are going nowhere. A firewall dropping (not rejecting) packets, or the wrong address entirely.
> - **CLOSE_WAIT** piling up — *your* application received a FIN and never called `close()`. This is a bug in your code, not the network, and it leaks file descriptors until the process dies.
> - **TIME_WAIT** piling up — you are opening and closing connections at a furious rate. Not an error, but a sign that you should be reusing connections.

- **Why TIME_WAIT exists** — A delayed duplicate from the old connection could otherwise land inside a brand-new one that happens to reuse the same four-tuple. Sixty seconds of silence guarantees it has expired.
- **Why it hurts** — Whoever closes first pays it. A client or proxy that opens a fresh connection per request exhausts its ephemeral ports long before the server is stressed.
- **The real fix — keep-alive** — Reuse the connection. One handshake amortised over a thousand requests removes the handshake latency, the TIME_WAIT, and the slow start.
- **The wrong fix**`SO_REUSEADDR` on the client, or aggressively recycling TIME_WAIT, papers over the problem and can resurrect exactly the bug the state prevents.

**Interview question**

*Under load your service logs "cannot assign requested address" when calling an internal API. Nothing is wrong with the API. What is happening?*

Your process is opening a new TCP connection per request and closing it. Each close leaves a `TIME_WAIT` holding that four-tuple for around a minute. Since the destination IP and port are fixed, the only variable is your source port, and Linux offers roughly 28,000 of them — so at more than about 470 new connections per second you run out. The right fix is **connection pooling / keep-alive**, which turns 470 connections per second into a handful held open. Widening `ip_local_port_range` is a stopgap that buys you a small multiple, not a solution.

**Answer — pool the connections**

```python
import requests

# WRONG: a brand-new connection, handshake and TIME_WAIT per call
def fetch_bad(url):
    return requests.get(url, timeout=2).json()

# RIGHT: one Session reuses connections through a pool
session = requests.Session()
adapter = requests.adapters.HTTPAdapter(
    pool_connections=20,      # distinct hosts to keep pools for
    pool_maxsize=100,         # sockets kept alive per host
    max_retries=0,            # retries belong at the application layer
)
session.mount("http://", adapter)
session.mount("https://", adapter)

def fetch_good(url):
    return session.get(url, timeout=2).json()
```

```bash
# count sockets by state - TIME_WAIT dominating confirms the diagnosis
ss -tan | awk 'NR>1 {print $1}' | sort | uniq -c | sort -rn

# how many ephemeral ports do we actually have?
sysctl net.ipv4.ip_local_port_range        # 32768 60999 -> ~28k

# a stopgap, not a fix: widen the range while you deploy pooling
sysctl -w net.ipv4.ip_local_port_range="10240 65535"
```

<a id="7-reliability"></a>

## 7. Reliability — Loss & Retransmission

- **Sequence numbers count** `bytes`
- **Fast retransmit** `~1 RTT`
- **Timeout retransmit** `200 ms+`
- **Dup ACKs to trigger** `3`

IP loses packets — routinely, by design, whenever a queue is full. TCP's reliability is built from three cheap ingredients: **number every byte, acknowledge what you have, and resend what was never acknowledged**. Everything else is a refinement of how quickly loss is noticed.

> **Analogy** 📄
>
> **Picture it — numbered pages by fax**
>
> You fax a 200-page document. The other side calls back: "I have everything up to page 47." That is a cumulative ACK — one short message covering all of it. If they keep repeating "still up to 47" while pages 48 onward keep arriving, you know precisely which page to resend, and you know it without waiting for any clock.

> **Interactive animation:** `tcp-retransmission` (option=fast) — rendered by the page script in the HTML version.

> **Key idea**
>
> The two recovery paths have wildly different costs, and knowing which one you are hitting is most of TCP debugging. **Fast retransmit** is triggered by three duplicate ACKs and costs about one round trip. **An RTO timeout** costs at least 200 ms — often a full second after backoff — and resets the congestion window to one segment. A p50 of 5 ms with a p99 of almost exactly 200 ms or 1 s is a retransmission timeout, not slow code.

- **Cumulative ACK**"I have everything below X." One lost ACK is harmless because the next one covers it — elegant and self-healing.
- **...but it hides the details** — A cumulative ACK cannot say "I have 5 and 7 but not 6", so a naive sender would resend everything after the gap.
- **SACK fixes that** — Selective acknowledgement lists the blocks actually received, so only the true gap is retransmitted. On by default everywhere; worth confirming it survived your middleboxes.
- **Loss ≠ congestion** — TCP assumes every loss means the network is full. On a wireless link, loss is often just interference — and backing off makes throughput worse for no reason.

> **Tip**
>
> Retransmissions are measurable, not mysterious. `ss -ti` prints `retrans:` counters, RTT and its variance per connection; `nstat -az TcpRetransSegs` gives the machine-wide count. A retransmission rate above roughly **0.5%** on a wired path means something in the middle is dropping, and no amount of application tuning will help.

<a id="8-flow-and-congestion-control"></a>

## 8. Flow Control & Congestion Control

- **Receiver's limit** `rwnd`
- **Network's limit** `cwnd`
- **In flight** `min of the two`
- **Throughput** `window / RTT`

Two completely different things can force a sender to slow down, and confusing them wastes days. **Flow control** protects the *receiver* from being overrun. **Congestion control** protects the *network* from being overrun. They use separate windows, and a sender may keep in flight only the smaller of the two.

> **Analogy** 🚰
>
> **Picture it — filling a bath through a hose**
>
> Flow control is the bath telling you it is nearly full, so stop pouring. Congestion control is the hose itself: push harder than it can carry and the excess just backs up. Both limit your rate, but the remedy is completely different — a bigger bath solves one, and nothing but patience solves the other.

> **Interactive animation:** `tcp-window` — rendered by the page script in the HTML version.

> **Key idea**
>
> **Throughput = window ÷ RTT.** On a 100 ms path a 64 KB window gives about 5 Mbit/s no matter how much bandwidth you paid for. This is the bandwidth-delay product, and it is why a transatlantic copy that stubbornly refuses to go faster is nearly always a *window* problem, not a *bandwidth* problem. Window scaling and larger socket buffers are the lever.

The second window is more interesting, because nothing tells the sender how fast the network can go. It has to **discover** the limit by probing until something breaks, then back off — forever.

> **Interactive animation:** `congestion-control` (option=reno) — rendered by the page script in the HTML version.

**Interview question**

*Two data centres are connected by a 1 Gbit/s link with 80 ms RTT. A single `scp` transfer only reaches 6 Mbit/s. The link is not busy. Why?*

Compute the bandwidth-delay product: 1 Gbit/s × 0.08 s = 10 MB. To keep that pipe full a sender must have **10 MB in flight**. A default 64 KB window gives 64 KB ÷ 0.08 s ≈ 6.5 Mbit/s — which matches the observed number exactly. Nothing is broken; the window is the bottleneck. Fix it by enabling window scaling and raising the socket buffer limits, or sidestep it with parallel streams. Note also that a *single* lost packet on such a path is brutal: recovering a large window one segment per 80 ms RTT takes minutes.

**Answer — size the window to the pipe**

```python
bandwidth_bps = 1_000_000_000        # 1 Gbit/s
rtt_seconds = 0.080                  # 80 ms

bdp_bytes = bandwidth_bps / 8 * rtt_seconds
print(f"bandwidth-delay product: {bdp_bytes / 1e6:.1f} MB in flight to fill the pipe")
# bandwidth-delay product: 10.0 MB in flight to fill the pipe

for window_kb in (64, 1024, 16384):
    throughput = (window_kb * 1024 * 8) / rtt_seconds
    print(f"{window_kb:>6} KB window -> {throughput / 1e6:6.1f} Mbit/s")
#     64 KB window ->    6.6 Mbit/s
#   1024 KB window ->  104.9 Mbit/s
#  16384 KB window -> 1677.7 Mbit/s
```

```bash
# is window scaling even on? (it must be, for windows above 64 KB)
sysctl net.ipv4.tcp_window_scaling

# raise the auto-tuning ceiling: min, default, max bytes
sysctl -w net.ipv4.tcp_rmem="4096 131072 16777216"
sysctl -w net.ipv4.tcp_wmem="4096 131072 16777216"

# watch it work: cwnd, rtt and the negotiated send window, live
ss -ti dst 10.20.0.9 | grep -E 'cwnd|rtt|send'
```

> **Warning**
>
> **Bufferbloat.** A loss-based sender only stops when a packet is dropped — so if a router has a huge buffer, the sender happily fills it and every flow sharing that link inherits hundreds of milliseconds of pure queueing delay. Symptom: a large download makes video calls unusable while showing zero packet loss. The fix lives in the router (fair queueing, CoDel), not in your application.

---

<a id="unit-3"></a>

## Unit 3 — Applications & the Web

The protocols every web request depends on: naming, HTTP, encryption and the boxes in between.

<a id="9-dns"></a>

## 9. DNS

- **Transport** `UDP 53`
- **Cold lookup** `4 queries`
- **Warm lookup** `< 1 ms`
- **Change latency** `= TTL`

Nothing on the internet routes on names, so every connection begins with a translation you did not write and cannot see. DNS is a **distributed, cached, delegated database** — and the three adjectives are the whole design.

> **Analogy** 📚
>
> **Picture it — a librarian who only knows other librarians**
>
> You ask for a book. The librarian does not have it, but knows which building holds that category; that building's librarian knows which floor; that floor's librarian actually has it. Nobody holds the full catalogue, everybody holds one level of referral, and the answer is remembered on the way back so the next person is served instantly.

> **Interactive animation:** `dns-resolution` — rendered by the page script in the HTML version.

> **Key idea**
>
> **TTL is a promise you cannot withdraw.** Once an answer leaves the authoritative server, it lives in caches you do not control for the full TTL — resolvers, operating systems, browsers, and JVMs that famously cache forever. So the migration procedure is always: lower the TTL to 60 s *at least a full TTL before* the change, make the change, verify, then raise it again.

- **A / AAAA** — Name → IPv4 / IPv6 address. The ordinary case.
- **CNAME** — Name → another name. Cannot coexist with other records at the same name, which is why the bare apex of a domain needs an ALIAS/ANAME instead.
- **MX / TXT** — Mail routing and verification (SPF, DKIM, domain ownership). Deleting a "useless" TXT record is a classic way to break email for a week.
- **DNS is not a load balancer** — Round-robin A records give you crude spreading with no health checks and client-side caching you cannot flush. Use it for coarse geography, not for failover.

**Interview question**

*You point a domain at a new server. Some users reach it immediately, others get the old one for hours. Nothing is wrong with either server. Explain.*

Caching, at several independent levels. Each resolver holds the old record until *its* copy's TTL expires, and its countdown started whenever *it* asked — so different users expire at different moments. Some clients are worse: an old JVM caches successful lookups forever by default, and browsers keep their own cache. This is why "DNS propagation" is a misleading phrase; nothing propagates, records simply expire at different times. The fix is planning, not force: lower the TTL in advance and **keep the old server running until the longest TTL has passed**.

**Answer — see exactly what each layer believes**

```bash
# what does the authoritative server say? (bypasses every cache)
dig @ns1.example.com www.example.com +norecurse

# what does a public resolver still have cached, and for how long?
dig @1.1.1.1 www.example.com          # look at the TTL - it counts DOWN

# replay the full delegation walk: root -> .com -> authoritative
dig +trace www.example.com

# and what does THIS machine believe, cache included?
resolvectl query www.example.com
```

```python
import socket, time

# getaddrinfo goes through the OS resolver and its cache - not the network,
# which is why this can keep returning a stale answer long after dig is correct
for _ in range(3):
    infos = socket.getaddrinfo("www.example.com", 443, proto=socket.IPPROTO_TCP)
    print(sorted({info[4][0] for info in infos}))
    time.sleep(1)

# in the JVM the equivalent trap is networkaddress.cache.ttl, which historically
# defaulted to "cache forever" - always set it explicitly in long-lived services
```

<a id="10-http"></a>

## 10. HTTP — 1.1, 2 and 3

- **HTTP/1.1** `1 request at a time`
- **HTTP/2** `multiplexed on TCP`
- **HTTP/3** `multiplexed on QUIC`
- **Browser conns per host** `6`

HTTP itself is simple: a request line, headers, a blank line, a body. What changed across three versions is not the semantics — a `GET` is still a `GET` — but **how many conversations can share one connection, and what blocks what**.

> **Interactive animation:** `http-versions` (option=h1) — rendered by the page script in the HTML version.

> **Key idea**
>
> Follow head-of-line blocking as it moves down the stack, because that is the entire story. **HTTP/1.1** blocks at the HTTP layer — one request per connection, so browsers open six. **HTTP/2** fixes that with binary framing and streams, but all streams share one TCP connection, so a single lost packet stalls every stream — blocking moved into TCP. **HTTP/3** replaces TCP with QUIC, which tracks loss per stream, so it is finally gone.

- **Keep-alive is free money** — Reusing a connection removes a TCP handshake, a TLS handshake and a slow start per request. It is almost always the largest single client-side win.
- **HTTP/1.1 workarounds hurt on HTTP/2** — Domain sharding and giant bundles were invented to beat the six-connection limit. On HTTP/2 they split the connection, break priorities and defeat caching.
- **Status codes are a contract**`4xx` means do not retry, the request is wrong. `5xx` and `429` mean retry with backoff and jitter. Retrying a `400` forever is how you build an outage.
- **Idempotency decides retry safety**`GET`, `PUT` and `DELETE` can be retried; `POST` cannot, unless you send an idempotency key. Networks retry — plan for duplicates.

> **Tip**
>
> The header that solves the most real problems is `Cache-Control`. `no-store` for anything private, `public, max-age=31536000, immutable` for hashed static assets, and `stale-while-revalidate` to serve instantly while refreshing in the background. Get those three right and you have removed most of your traffic before writing any code.

<a id="11-tls-and-https"></a>

## 11. TLS & HTTPS

- **TLS 1.3 handshake** `1 RTT`
- **Resumed** `0 RTT`
- **TLS 1.2 handshake** `2 RTT`
- **Gives you** `privacy + integrity + identity`

TLS provides three things, and people remember only the first. **Confidentiality**: nobody can read the traffic. **Integrity**: nobody can modify it undetected. **Identity**: you are talking to who you think. Without the third the first two are worthless — a perfectly encrypted channel to an attacker is still an attacker.

> **Analogy** 🛂
>
> **Picture it — a passport check before a private room**
>
> Anyone can offer you a soundproof room. The point of the passport check is to establish that the person leading you into it is the bank manager and not a stranger who bought the same door. The certificate is the passport; the certificate authority is the issuing government; your browser's trust store is the list of governments you accept.

> **Interactive animation:** `tls-handshake` — rendered by the page script in the HTML version.

> **Warning**
>
> **Disabling certificate verification is not "fixing a TLS error".** `verify=False`, `-k`, `rejectUnauthorized: false` — each of these turns an authenticated channel into an encrypted one with a stranger. The real causes are almost always mundane: an expired certificate, a missing intermediate in the chain, a hostname that does not match the SAN list, or a clock that is wrong.

**Interview question**

*A certificate works in your browser but your service rejects it with "unable to get local issuer certificate". Both machines trust the same CA. What is different?*

The server is not sending the full chain. Browsers hide this: when an intermediate is missing they quietly fetch it using the AIA extension, so the page loads. Most libraries do not — they check the chain exactly as presented and fail. So the certificate is fine and the trust store is fine; the **server's bundle is incomplete**. Fix it on the server by concatenating the leaf and every intermediate (never the root) into the chain file, and verify with a client that does not do you any favours.

**Answer — inspect the chain as presented**

```bash
# what does the server actually send? Look for the full chain, not just the leaf
openssl s_client -connect example.com:443 -servername example.com -showcerts </dev/null

# the verdict line, and the expiry dates
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName

# curl fails the same way a library would - a better test than a browser
curl -sSv https://example.com >/dev/null
```

```python
import ssl, socket

ctx = ssl.create_default_context()          # verifies hostname AND chain - keep it that way

with socket.create_connection(("example.com", 443), timeout=3) as raw:
    with ctx.wrap_socket(raw, server_hostname="example.com") as tls:
        cert = tls.getpeercert()
        print("protocol :", tls.version())              # TLSv1.3
        print("cipher   :", tls.cipher()[0])
        print("expires  :", cert["notAfter"])
        print("names    :", [v for k, v in cert["subjectAltName"] if k == "DNS"])

# ssl.SSLCertVerificationError with 'unable to get local issuer certificate'
# means the SERVER omitted an intermediate - not that you should disable verification
```

<a id="12-proxies-and-cdns"></a>

## 12. Proxies, Load Balancers & CDNs

- **L4 balancer** `sees the 4-tuple`
- **L7 balancer** `sees the request`
- **CDN edge RTT** `2–20 ms`
- **Origin RTT** `50–250 ms`

Almost nothing in production talks directly to the process that answers it. In between sit proxies — and there are only two interesting kinds. A **layer 4** balancer forwards packets by four-tuple: fast, protocol-agnostic, blind to content. A **layer 7** balancer terminates the connection, reads the request, and can route by path, header or cookie — and therefore must also terminate TLS.

> **Interactive animation:** `load-balancing` (option=rr) — rendered by the page script in the HTML version.

> **Key idea**
>
> Choose the algorithm by **how variable your request cost is**. Uniform requests → round robin, and its simplicity is a feature. Wildly variable requests → least connections, so slow backends stop attracting work. Cache locality or sticky sessions → consistent hashing, accepting that it makes deploys and drains harder. And whichever you pick, **health checks are what actually keep you up**.

The other machine in the middle is a cache close to the user. Its main product is not bandwidth — it is **the elimination of distance**, and with it the round trips that dominate page load.

> **Interactive animation:** `cdn` — rendered by the page script in the HTML version.

- **Latency collapses** — TCP and TLS handshakes now complete against a server milliseconds away, so even uncacheable, personalised responses get faster.
- **Origin load collapses** — A 95% hit ratio means 20× fewer requests reach your servers — the cheapest capacity you will ever buy.
- **Invalidation is the hard part** — A purge must reach every edge. Hash your filenames (`app.9f2a1c.js`) so a deploy is a new URL and nothing ever needs purging.
- **You lose the client's IP** — Everything behind a proxy sees the proxy's address unless `X-Forwarded-For` is set and — importantly — *trusted only from your own proxies*. Blindly trusting that header is a real vulnerability.

> **Warning**
>
> **A padlock in the browser says nothing about your internal network.** If TLS terminates at the load balancer, the traffic behind it is plaintext unless you re-encrypt. Decide that deliberately — and if the answer is "the internal network is trusted", make sure you can defend why.

---

<a id="unit-4"></a>

## Unit 4 — Putting It to Work & Recap

A systematic way to debug network problems, and the whole stack on one page.

<a id="13-debugging"></a>

## 13. Debugging a Network Problem

- **Method** `bottom up`
- **Refused** `RST — nothing listening`
- **Timed out** `dropped — firewall`
- **Works small, hangs big** `MTU`

Almost every network problem is diagnosed by the same ladder, climbed from the bottom. The value of doing it in order is that **a failure at any layer looks identical from the application** — "it's slow", "it hangs", "connection error" — and only the ladder distinguishes them.

> **Interactive animation:** `traceroute` — rendered by the page script in the HTML version.

> **Key idea**
>
> Two failure messages that are almost never read carefully enough. **Connection refused** means a machine answered with a TCP RST — you reached it, and nothing is listening on that port. **Connection timed out** means *silence* — a firewall dropped the packet, or you are talking to the wrong address entirely. The first is an application problem; the second is a network problem. They are never confused once you know the difference.

The other classic is a connection that establishes happily and then hangs the moment something large is transferred. That shape — small requests fine, big responses dead — has one usual cause.

> **Interactive animation:** `ip-fragmentation` — rendered by the page script in the HTML version.

**Interview question**

*"The API is slow." Give the sequence of commands that narrows this to a layer in under two minutes.*

Work upward, and let each answer eliminate a whole class of causes. Name resolution first, because a slow DNS lookup is invisible in application logs. Then reachability and RTT, to separate network latency from server time. Then the port itself, to distinguish refused from filtered. Then a full HTTP timing breakdown, which splits DNS, connect, TLS and server processing into separate numbers — and at that point the answer is usually obvious. Only then look at retransmissions.

**Answer — the two-minute ladder**

```bash
# 1. name -> address, and how long that itself took
dig +stats api.example.com | grep -E 'Query time|ANSWER'

# 2. is the host reachable, and what is the real RTT?
ping -c5 api.example.com

# 3. is the port open? refused (RST) and filtered (silence) are different bugs
nc -vz api.example.com 443

# 4. split the request into phases - this usually ends the investigation
curl -sS -o /dev/null -w \
 'dns %{time_namelookup}s  connect %{time_connect}s  tls %{time_appconnect}s
server %{time_starttransfer}s  total %{time_total}s\n' \
 https://api.example.com/health

# 5. is the path itself lossy? sustained loss to the FINAL hop is what counts
mtr -rwc 50 api.example.com

# 6. are we retransmitting? >0.5% on a wired path means the network is dropping
ss -ti state established '( dport = :443 )' | grep -o 'retrans:[0-9/]*'
```

```python
import socket, ssl, time

host, port = "api.example.com", 443
t0 = time.perf_counter()

addr = socket.getaddrinfo(host, port, proto=socket.IPPROTO_TCP)[0][4]
t_dns = time.perf_counter()

sock = socket.create_connection(addr, timeout=5)
t_tcp = time.perf_counter()

tls = ssl.create_default_context().wrap_socket(sock, server_hostname=host)
t_tls = time.perf_counter()

tls.sendall(b"GET /health HTTP/1.1\r\nHost: " + host.encode() + b"\r\nConnection: close\r\n\r\n")
tls.recv(1)                              # block until the FIRST byte comes back
t_first = time.perf_counter()

print(f"dns    {t_dns  - t0:.3f}s")      # slow here -> resolver, not your service
print(f"tcp    {t_tcp  - t_dns:.3f}s")   # slow here -> distance, or a full accept queue
print(f"tls    {t_tls  - t_tcp:.3f}s")   # slow here -> handshake, cert chain, CPU
print(f"server {t_first - t_tls:.3f}s")  # slow here -> and only here is it your code
```

> **Tip**
>
> Learn to read `tcpdump` even a little — it is the only tool that shows what actually happened rather than what a library reported. `sudo tcpdump -ni any port 443 and host 10.0.4.21` answers "did my packet even leave?", which is the question that ends most arguments between two teams.

<a id="14-basic-recap"></a>

## 14. Basic Recap: The Whole Thing on One Page

Every idea in this course appears, in order, in the most ordinary act on the internet: typing a URL and pressing Enter. Watch the time accumulate, and notice how little of it belongs to the server.

> **Interactive animation:** `packet-journey` — rendered by the page script in the HTML version.

> **Key idea**
>
> **Latency is composed of round trips, and round trips are bounded by physics.** Every serious web performance technique — keep-alive, connection pooling, HTTP/2 multiplexing, TLS 1.3 and resumption, CDNs, HTTP/3 — attacks the *number of round trips*, not the amount of compute. Once you see that, the whole field stops looking like a pile of acronyms.

| Symptom | Most likely layer | First thing to check |
| --- | --- | --- |
| Connection refused, instantly | Transport | Is anything in `LISTEN`? Bound to `127.0.0.1` instead of `0.0.0.0`? |
| Connection times out | Network / firewall | Security group, route table, NACL — packets are being dropped, not rejected |
| Works by IP, not by name | Application (DNS) | `dig` against the authoritative server, then the resolver |
| Handshake fine, large transfers hang | Network (MTU) | Tunnel or VPN in the path; ICMP being blocked |
| p99 spikes to exactly ~200 ms or ~1 s | Transport | TCP retransmission timeout — check `retrans` counters |
| Throughput capped far below the link | Transport | Bandwidth-delay product — window size, not bandwidth |
| Idle connections die overnight | Network (NAT / LB) | Idle timeout; enable keep-alives below it |
| Certificate error in code, fine in browser | Application (TLS) | Missing intermediate in the server's chain |
| "Cannot assign requested address" under load | Transport | Ephemeral port exhaustion — pool your connections |
| One user slow, everyone else fine | Link / last mile | `mtr` from that user; bufferbloat on their uplink |

<a id="basic-you-can-now"></a>

### You can now…

1. **Trace a packet across all four layers** — explain what changes at every hop (MAC addresses) and what stays end to end (IPs, ports, TLS).
2. **Read any CIDR block and route table** — tell whether two IPs are on the same subnet, why NAT needs port translation, and how longest prefix match picks the next hop.
3. **Explain TCP's three jobs** — connection lifecycle, loss recovery (fast retransmit vs RTO), and why throughput is bounded by window ÷ RTT and congestion control.
4. **Debug production network failures bottom up** — separate DNS failures, refused vs timed-out sockets, MTU black holes, and TLS chain errors in minutes.
5. **Continue to [Advanced](#advanced) below** — for IPv6, VLANs, OSPF and BGP, TCP tuning, HTTP/2 and QUIC internals, cloud networking, security and the full performance playbook.

> **Interview**
>
> **If you remember five things:** layering means the outermost header is local and the innermost is end to end; longest prefix match decides every route; a connection is state in two kernels, identified by a four-tuple; throughput is window ÷ RTT while latency is round trips × distance; and when it breaks, debug bottom up — refused and timed out are different bugs.

---

<a id="advanced"></a>

## Advanced

Everything beneath the everyday abstractions in full depth: formal layering, bandwidth-delay math, Ethernet and VLANs, IPv6, OSPF and BGP, TCP internals and tuning, HTTP/1.1 through HTTP/3 and QUIC, PKI, socket programming, cloud networking, security and the production performance playbook.

<a id="unit-5"></a>

## Unit 5 — Foundations & Performance Math

Layers, encapsulation and the two numbers, latency and bandwidth, that govern every network.

<a id="15-why-layers-exist"></a>

## 15. Why Layers Exist

> **Key idea**
>
> In [Basic (§1–§14)](#basic) you built the everyday mental models for packets, subnets, TCP, DNS, HTTP and TLS. Advanced unpacks the formal reasoning, the wire-level edge cases and the numbers behind every one of them.

Begin with the raw problem, stripped of all vocabulary. You have two computers and something that can carry a signal between them — copper, fibre, radio. You want a program on one to send a message to a program on the other. Between you and that goal sit five independent difficulties, and it is worth stating them separately because each one is eventually solved by a different layer:

1. **Signalling.** A voltage on a wire is not a bit. Both ends must agree on how a 1 is encoded, how fast bits arrive, and where one frame ends and the next begins.
2. **Sharing.** More than two devices want the same medium. Something must decide who transmits and how a receiver knows a message was meant for it.
3. **Reaching strangers.** The destination is not on your wire. Some system must forward messages through machines that have no interest in your conversation.
4. **Reliability.** Signals get corrupted, queues overflow, links fail mid-transfer. Someone must notice and repair it — or explicitly decide not to.
5. **Meaning.** Even a perfectly delivered pile of bytes is useless unless both programs agree what they represent.

You could solve all five at once, in one enormous protocol. People tried. The reason nobody does it any more is not elegance — it is **independent evolution**. Ethernet has been replaced by Wi-Fi and fibre; IPv4 is being replaced by IPv6; HTTP has been through four major versions. Each of those changes happened without rewriting the others, because the interface between layers stayed fixed while the implementations churned.

> **Analogy** 🚢
>
> **Picture it — the shipping container**
>
> A container's dimensions and lifting points are standardised; what is inside is nobody's business. That one interface let ships, cranes, trucks and trains all be redesigned independently over sixty years. The container is the layer boundary, and it is worth remembering that the standard is *deliberately unambitious*: it says nothing about cargo, insurance, or routes.

<a id="1-1-what-a-layer-boundary-guarantees"></a>

### 1.1 What a layer boundary actually guarantees

The rule that makes layering work is narrower than people assume: **layer N on one machine communicates only with layer N on the other machine, using services provided by layer N−1**. It does not know how N−1 works, and it must not care.

The consequence is the one worth internalising: **each layer assumes the layer below is unreliable and adds only what it needs**. Ethernet detects corruption but does not repair it. IP forwards packets but does not promise they arrive. TCP repairs loss but knows nothing about which bytes mean what. Nobody duplicates work, and nobody trusts anybody.

> **Warning**
>
> **Layering is a model, not a law.** Real systems violate it constantly and usefully: NAT rewrites transport ports inside a network device, load balancers read HTTP at layer 7, QUIC puts a transport inside UDP inside IP. When a violation surprises you, that is usually where the bug is — a "transparent" middlebox that is not transparent at all.

<a id="16-osi-and-tcp-ip"></a>

## 16. The OSI and TCP/IP Models

Two models are in circulation. **OSI** has seven layers and is the vocabulary everyone uses; **TCP/IP** has four and is what actually runs. Learn OSI for the words — "that's a layer 4 load balancer" is a sentence you will hear weekly — and TCP/IP for the reality.

| OSI | TCP/IP | Unit | Address | Examples |
| --- | --- | --- | --- | --- |
| 7 Application | Application | message | URL, hostname | HTTP, DNS, SMTP, gRPC |
| 6 Presentation | — | — | TLS, JSON, gzip |   |
| 5 Session | — | — | (largely fictional in practice) |   |
| 4 Transport | Transport | segment / datagram | port | TCP, UDP, QUIC |
| 3 Network | Internet | packet | IP address | IP, ICMP, routing protocols |
| 2 Data link | Link | frame | MAC address | Ethernet, Wi-Fi, ARP |
| 1 Physical | bit / symbol | — | copper, fibre, radio |   |

Layers 5 and 6 are the weakest part of OSI and the reason practitioners quietly ignore it. TLS is the classic embarrassment: it is usually called layer 6, but it runs over TCP and carries HTTP, so by the model's own rules it is simultaneously above and below itself. The TCP/IP model shrugs and calls it application-layer, which is closer to how it is implemented.

> **Tip**
>
> The layer numbers earn their keep in exactly one place: describing middleboxes. A **layer 4** load balancer forwards by four-tuple without reading the payload — fast, protocol agnostic, and it cannot route by URL. A **layer 7** load balancer terminates the connection, parses HTTP, and can route by path, header or cookie — and therefore must hold your TLS keys. That single distinction decides most architecture arguments about proxies.

<a id="17-encapsulation"></a>

## 17. Encapsulation and the Life of a Frame

Layering is an idea; encapsulation is the mechanism. Each layer takes the unit handed down to it, prepends its own header, and passes the result down as an opaque payload. On the way up, each layer removes exactly the header it added.

> **Interactive animation:** `encapsulation` — rendered by the page script in the HTML version.

<a id="3-1-headers-and-overhead"></a>

### 3.1 The cost of all those headers

Overhead is fixed per packet, so it matters enormously for small packets and hardly at all for large ones:

| Header | Size | Carries |
| --- | --- | --- |
| Ethernet | 14 B + 4 B FCS | destination MAC, source MAC, ethertype, checksum |
| IPv4 | 20 B (typical) | source and destination IP, TTL, protocol, fragmentation fields |
| IPv6 | 40 B (fixed) | same idea, bigger addresses, no fragmentation or checksum |
| TCP | 20 B + options | ports, sequence, acknowledgement, flags, window, checksum |
| UDP | 8 B | ports, length, checksum — and nothing else |

A one-byte keystroke over SSH costs 54 bytes of headers to deliver — 98% overhead. A 1460-byte bulk segment costs the same 54 bytes, or 3.6%. This is why **packets per second, not bits per second, is usually the limiting resource** on routers, firewalls and virtual NICs, and why batching small messages is such a reliable optimisation.

> **Warning**
>
> Encapsulation nests further than the table suggests. A VXLAN-encapsulated packet inside a cloud network carries Ethernet-in-UDP-in-IP-in-Ethernet, and a VPN adds more. Each wrapper steals bytes from the payload, which is why **tunnels are where MTU problems live** — see section 11.

<a id="18-latency-and-bandwidth"></a>

## 18. Latency, Bandwidth and the Bandwidth-Delay Product

Before any protocol, get the physics straight, because most performance mistakes are made here. **Bandwidth** is how many bits per second a link can carry. **Latency** is how long one bit takes to arrive. They are almost unrelated, and only one of them is for sale.

> **Analogy** 🚚
>
> **Picture it — a lorry full of hard drives**
>
> A van carrying 1,000 disks across a country in six hours has staggering bandwidth — petabits per second — and appalling latency. A fibre link has modest bandwidth and millisecond latency. For bulk migration the van wins; for a database query it is useless. Ask which one your workload actually needs before optimising either.

Latency has four components, and only one of them is under anyone's control:

- **Propagation delay** — Distance ÷ speed of light in the medium — about 200 km per millisecond in fibre. Physics. Unimprovable except by moving the data closer, which is exactly what a CDN does.
- **Transmission delay** — Packet size ÷ link rate. Real on slow links: 1500 bytes on a 1 Mbit/s uplink is 12 ms.
- **Queueing delay** — Time spent waiting in router buffers. Highly variable, and the main cause of jitter and of bufferbloat.
- **Processing delay** — Routing lookups, checksums, encryption. Usually microseconds on hardware, but real in virtualised and software paths.

| Path | Typical RTT | What that means |
| --- | --- | --- |
| Same host (loopback) | < 0.1 ms | Why localhost benchmarks lie about everything |
| Same rack | 0.1–0.5 ms | Chatty service calls are affordable here |
| Same region, cross-AZ | 0.5–2 ms | Synchronous replication is viable |
| Same continent | 10–40 ms | Chatty protocols start to hurt badly |
| Transatlantic | 70–90 ms | Every extra round trip is visible to a human |
| Antipodal | 250–300 ms | Only round-trip count matters; bandwidth is irrelevant |

<a id="4-1-bandwidth-delay-product"></a>

### 4.1 The bandwidth-delay product

The two numbers combine into the single most useful quantity in transport performance: **BDP = bandwidth × round-trip time**. It is the amount of data that must be *in flight* — sent but not yet acknowledged — to keep the pipe full. Send less and the link idles while you wait for acknowledgements.

> **Key idea**
>
> **Throughput = window ÷ RTT**, capped by bandwidth. A 64 KB window on an 80 ms path yields 6.5 Mbit/s regardless of a 10 Gbit/s link. Whenever a transfer refuses to speed up, compute the BDP before blaming anything else — it identifies the bottleneck in ten seconds.

**Worked example**

*A backup runs between two regions, 1 Gbit/s available, 90 ms RTT. It sustains 5.8 Mbit/s. Where is the limit, and what are the options?*

BDP = 125 MB/s × 0.09 s = 11.25 MB in flight to saturate. The measured rate implies a window of about 65 KB — the classic unscaled TCP maximum. So the sender is window-limited, not bandwidth-limited. Three fixes, in order of preference: raise the socket buffer ceilings so auto-tuning can scale the window; run parallel streams so several windows add up; or, if the path is also lossy, switch congestion control to BBR, since a loss-based algorithm recovers a large window agonisingly slowly at 90 ms per round trip.

**BDP arithmetic and the fix**

```python
def bdp_bytes(bits_per_second: float, rtt_seconds: float) -> float:
    return bits_per_second / 8 * rtt_seconds

def throughput_bps(window_bytes: float, rtt_seconds: float) -> float:
    return window_bytes * 8 / rtt_seconds

link, rtt = 1_000_000_000, 0.090
print(f"need {bdp_bytes(link, rtt) / 1e6:.1f} MB in flight")     # need 11.2 MB in flight

for kb in (64, 512, 4096, 16384):
    mbps = throughput_bps(kb * 1024, rtt) / 1e6
    print(f"{kb:>6} KB window -> {mbps:8.1f} Mbit/s")
#     64 KB window ->      5.8 Mbit/s
#    512 KB window ->     46.6 Mbit/s
#   4096 KB window ->    372.8 Mbit/s
#  16384 KB window ->   1491.3 Mbit/s
```

```bash
# confirm the window really is the limit, live
ss -ti dst 10.30.0.7 | grep -oE 'rtt:[0-9.]+|cwnd:[0-9]+|send [0-9.]+[MK]bps'

# raise the auto-tuning ceiling (min default max)
sysctl -w net.ipv4.tcp_rmem="4096 262144 33554432"
sysctl -w net.ipv4.tcp_wmem="4096 262144 33554432"

# measure with and without parallel streams to separate window from path limits
iperf3 -c 10.30.0.7 -t 20            # single stream
iperf3 -c 10.30.0.7 -t 20 -P 8       # eight streams: 8 windows in parallel
```

<a id="unit-6"></a>

## Unit 6 — The Link Layer in Depth

Moving frames across a single local network.

<a id="19-the-link-layer-ethernet"></a>

## 19. The Link Layer and Ethernet

The link layer moves a frame between two devices that share a medium. Its scope is one hop and no further, and everything about it follows from that limitation.

An **Ethernet frame** is: destination MAC (6 bytes), source MAC (6), ethertype (2), payload (46–1500), frame check sequence (4). The ethertype says what is inside — `0x0800` for IPv4, `0x86DD` for IPv6, `0x0806` for ARP — which is how the receiver knows which upstairs protocol to hand it to.

```text
 0 6 12 14 n
                +-------------------+------------------+-----+---------------------------+-----+
                | destination MAC | source MAC | typ | payload | FCS |
                | 6 bytes | 6 bytes | 2 | 46 - 1500 bytes | 4 |
                +-------------------+------------------+-----+---------------------------+-----+
                who gets it who sent it what's the IP packet lives here CRC-32
                (this hop) (this hop) inside detect only

```

Three details of that structure are worth dwelling on:

- **MAC addresses are flat** — 48 bits, first 24 identifying the manufacturer. No hierarchy at all, so no aggregation is possible — which is precisely why a global network cannot be built from MAC addresses alone.
- **The FCS detects, it does not correct** — A corrupted frame is silently discarded. Repair is somebody else's problem, and that somebody is TCP.
- **Minimum payload of 46 bytes** — A leftover from collision detection on shared coax. Small packets are padded, which is one more reason tiny messages are inefficient.
- **The broadcast address**`ff:ff:ff:ff:ff:ff` reaches every device on the segment — the escape hatch that makes ARP and DHCP possible.

<a id="5-1-collision-and-broadcast-domains"></a>

### 5.1 Collision domains and broadcast domains

Original Ethernet was a shared cable: only one device could transmit at a time, and simultaneous transmissions collided. CSMA/CD — listen, transmit, detect the collision, back off randomly, retry — managed the chaos, and it worked until utilisation rose, at which point throughput collapsed.

Switches killed collisions by giving every port its own segment, so modern full-duplex Ethernet has no collisions at all. But the second domain survived: **a broadcast still reaches every port**. One switch, or twenty switches wired together, is a single broadcast domain — and that is the unit that does not scale. Splitting broadcast domains is the entire purpose of VLANs and subnets.

> **Tip**
>
> Wi-Fi reintroduces every problem switches solved. It is half duplex, it is a shared medium with hidden nodes, it uses collision *avoidance* plus link-layer retransmission, and the rate adapts constantly with signal quality. So on Wi-Fi, packet loss is often **not** congestion — which quietly breaks TCP's central assumption and is a major reason BBR exists.

<a id="20-switching-and-vlans"></a>

## 20. Switching, VLANs and Spanning Tree

A switch performs one algorithm, and it is short enough to state in full: on receiving a frame, record *source MAC → arrival port* in the forwarding table; then look up the *destination MAC*; if it is known, send the frame out of that port only; if it is unknown or is a broadcast, flood it out of every port except the one it came in on.

> **Interactive animation:** `switching` — rendered by the page script in the HTML version.

That is all. There is no configuration, no protocol between switches for learning, and no memory beyond a table with an ageing timer of a few minutes. The elegance is real, and so are the two failure modes it creates.

<a id="6-1-loops-and-spanning-tree"></a>

### 6.1 Loops and spanning tree

Connect two switches with two cables and a broadcast will circulate between them forever. Nothing in the algorithm stops it — **there is no TTL at layer 2**. Worse, each lap re-triggers flooding, so a single broadcast becomes an exponential storm that saturates every link within seconds and takes the segment down completely.

**Spanning Tree Protocol** exists solely to prevent this. Switches elect a root bridge, compute the shortest path to it, and deliberately *disable* the ports that would create a loop, leaving exactly one active path between any two points. Redundant cables are kept as hot spares, unblocked automatically when a link fails.

> **Warning**
>
> Classic STP takes **30–50 seconds** to reconverge; RSTP cuts that to a few seconds. Either way it is slow enough to be visible as an outage, which is why data-centre fabrics have largely abandoned spanning tree in favour of routed (layer 3) designs with ECMP, where loops are prevented by TTL and multiple paths can be used *simultaneously* rather than blocked.

<a id="6-2-vlans"></a>

### 6.2 VLANs

A **VLAN** splits one physical switch into several independent virtual switches. Each port is assigned a VLAN ID, and the switch will not forward a frame between VLANs at all — they are separate broadcast domains that happen to share hardware. Traffic between them must be routed, which means it can be filtered and counted.

Frames crossing between switches carry an **802.1Q tag** — 4 extra bytes holding the VLAN ID — on a link configured as a *trunk*. Two consequences follow immediately: those 4 bytes eat into the MTU (hence 1504-byte "baby giant" frames), and a misconfigured trunk is a security hole, because VLAN separation is enforced entirely by configuration.

> **Tip**
>
> The mapping to remember: **one VLAN ≈ one subnet ≈ one broadcast domain**. When someone says "put the printers on their own VLAN", they mean: give them their own broadcast domain and their own IP prefix, so their noise stays local and a firewall rule can be written about them.

<a id="21-arp-and-ndp"></a>

## 21. ARP and Neighbour Discovery

Two addressing systems now exist: MAC addresses that identify machines and IP addresses that identify locations. Something must map the second onto the first for the final hop of every delivery, and that something is the **Address Resolution Protocol**.

> **Interactive animation:** `arp` — rendered by the page script in the HTML version.

ARP is deliberately primitive. There is no server, no configuration, and no state beyond a cache: a request is broadcast to the whole segment, and the machine that owns the address answers. Note what it is *not* — it is not a layer 3 protocol, since ARP frames carry ethertype `0x0806` and are never routed. ARP works only within one broadcast domain, which is exactly the scope where a MAC address is meaningful.

<a id="7-1-the-decision-before-every-packet"></a>

### 7.1 The decision made before every packet

Before a host transmits anything it performs one test, and the entire behaviour of the stack follows from the answer:

```text
 destination AND my_mask == my_network ?
                | |
                yes no
                | |
                ARP for the DESTINATION ARP for the DEFAULT GATEWAY
                frame goes straight to it frame goes to the router,
                whose MAC replaces the destination's
                - the IP header is untouched

```

This explains two otherwise baffling symptoms. A host with the **wrong mask** may reach some addresses and not others, because it misclassifies part of its own subnet as remote. A host with the **wrong gateway** reaches everything local and nothing else — the local case never consults the gateway at all.

<a id="7-2-gratuitous-arp-and-failover"></a>

### 7.2 Gratuitous ARP, proxy ARP, and how failover works

A **gratuitous ARP** is an unsolicited announcement: "this IP is at this MAC". It looks like an oddity until you realise it is the mechanism behind almost every layer-2 failover. A virtual IP moves to a standby machine, the standby broadcasts a gratuitous ARP, every host and switch updates its cache, and traffic follows within a second — no routing protocol involved.

**Proxy ARP** is a router answering on behalf of a machine that is not on the segment. It is mostly a legacy compatibility feature today and a reliable source of confusion when enabled by accident.

> **Warning**
>
> Both mechanisms exist because **ARP believes whatever it is told**. The same property is ARP spoofing: an attacker on your segment announces the gateway's IP as their own MAC, and every host obediently sends them all outbound traffic. Defences are switch features — dynamic ARP inspection, port security — plus the assumption you should hold anyway: *the local network is not trustworthy, so use TLS*.

IPv6 replaces ARP with **Neighbour Discovery**, carried over ICMPv6 and using multicast instead of broadcast, so only the plausible targets are interrupted rather than every device. It also folds in router discovery and address autoconfiguration, which is why IPv6 hosts can configure themselves without DHCP.

**Inspecting the neighbour table**

```bash
ip neigh show                       # the modern command (arp -an still works)
# 10.0.0.1 dev eth0 lladdr ee:aa:00:00:00:01 REACHABLE
# 10.0.0.9 dev eth0  INCOMPLETE       <- nothing answered: link/VLAN/firewall

ip neigh flush dev eth0             # force fresh resolution for a clean test
sudo tcpdump -ni eth0 arp           # watch the questions and answers directly

# IPv6 equivalent: neighbour solicitation / advertisement over ICMPv6
sudo tcpdump -ni eth0 icmp6 and ip6[40] == 135
```

```python
import ipaddress, subprocess

def neighbours() -> dict[str, str]:
    """Parse `ip neigh` into {ip: state} - INCOMPLETE entries are the interesting ones."""
    out = subprocess.run(["ip", "neigh"], capture_output=True, text=True).stdout
    table = {}
    for line in out.splitlines():
        parts = line.split()
        if parts:
            table[parts[0]] = parts[-1]
    return table

for ip, state in neighbours().items():
    if state == "INCOMPLETE":
        print(f"{ip}: no ARP reply - check link, VLAN, or host firewall")

def next_hop(dst: str, my_ip: str, prefix: int, gateway: str) -> str:
    """Who do we ARP for? The whole of host routing, in three lines."""
    local = ipaddress.ip_network(f"{my_ip}/{prefix}", strict=False)
    return dst if ipaddress.ip_address(dst) in local else gateway
```

<a id="unit-7"></a>

## Unit 7 — The Network Layer & Internet Routing

Addressing and routing packets across networks, all the way up to the shape of the internet.

<a id="22-ipv4-addressing"></a>

## 22. IPv4 Addressing

An IPv4 address is 32 bits — about 4.3 billion values, of which a large fraction is reserved. Written as four decimal octets purely for human convenience; every operation on it is a bitwise operation.

The crucial property is **hierarchy**. Addresses are allocated by position in the network, so a router can summarise millions of hosts as one prefix. Without that the global routing table would need billions of entries instead of roughly 950,000, and no hardware could hold it.

| Range | Name | Why you meet it |
| --- | --- | --- |
| `0.0.0.0/8` | this network | `0.0.0.0` as a bind address means "every interface" |
| `10.0.0.0/8` | private | 16.7M addresses — the default choice for VPCs and offices |
| `127.0.0.0/8` | loopback | Never leaves the host; binding here hides a service from the world |
| `169.254.0.0/16` | link-local | Self-assigned when DHCP fails; also the cloud metadata address |
| `172.16.0.0/12` | private | 1M addresses — Docker's default bridge lives here |
| `192.168.0.0/16` | private | 65k addresses — home routers |
| `100.64.0.0/10` | carrier-grade NAT | Your "public" IP may be one of these behind an ISP's NAT |
| `224.0.0.0/4` | multicast | One-to-many; used by routing protocols and mDNS |

> **Key idea**
>
> **Choose private ranges as though you will merge with another company.** Two networks that both used `10.0.0.0/16` cannot be peered or VPN-linked without double NAT, which is painful forever. Pick an unusual block — `10.87.0.0/16`, not `10.0.0.0/16` — and document it. This costs nothing today and saves a migration later.

Historical note worth knowing because the vocabulary persists: addresses were originally divided into fixed **classes** (A = /8, B = /16, C = /24). The scheme was catastrophically wasteful — an organisation needing 300 addresses was given 65,534 — and was replaced in 1993 by **CIDR**, which made the prefix length arbitrary. When someone says "a class C", they mean a /24, and they are using a term that has been obsolete for three decades.

<a id="23-subnetting"></a>

## 23. Subnetting and CIDR Arithmetic

A subnet mask marks the boundary between the network part and the host part. In CIDR notation the mask is a single number: `/24` means the first 24 bits are network. Everything else is derived.

> **Interactive animation:** `subnetting` — rendered by the page script in the HTML version.

<a id="9-1-the-four-operations"></a>

### 9.1 The four operations

- **Network address**`address AND mask`. Zero every host bit. This is the single test a router performs.
- **Broadcast address**`network OR NOT mask`. Set every host bit. Cannot be assigned to a machine.
- **Usable range** — network + 1 through broadcast − 1. Two addresses lost per subnet, which is why a /31 is useless for hosts (and why /31 is specially permitted for point-to-point links).
- **Host count**`2^(32 − prefix) − 2`. Memorise the ladder: /24 = 254, /25 = 126, /26 = 62, /27 = 30, /28 = 14, /29 = 6, /30 = 2.

<a id="9-2-vlsm-and-supernetting"></a>

### 9.2 Variable-length subnetting and aggregation

Prefixes nest, so a block can be split unevenly — a /24 into one /25, one /26 and two /27s — sized to actual need. That is **VLSM**, and it is how any real allocation plan is built.

The same nesting runs in reverse. Four adjacent /24s that share the first 22 bits can be advertised as one `/22`. This **aggregation** is what keeps the global routing table manageable — and why address blocks are allocated in contiguous, power-of-two-aligned chunks.

**Worked example**

*Plan addressing for a VPC in three availability zones, each needing a public subnet (~500 hosts) and a private subnet (~4000 hosts), with room to double.*

Take `10.42.0.0/16` — deliberately not `10.0.0.0/16`, to survive a future merger. Private subnets need 4000 usable, so a /20 (4094) is the smallest fit; double that need means /19 (8190) is the safer choice. Public subnets need 500, so /23 (510) fits but /22 gives headroom. Allocate the three /19s from the bottom of the range and the three /22s from a separate region of it, so each group can be summarised in a single firewall or route-table rule. Leave the upper half of the /16 entirely unallocated: **the most common addressing mistake is packing subnets tightly**, since a subnet cannot be resized once resources live in it.

**Generate and validate the plan**

```python
import ipaddress

vpc = ipaddress.ip_network("10.42.0.0/16")
private = list(ipaddress.ip_network("10.42.0.0/18").subnets(new_prefix=19))[:3]
public = list(ipaddress.ip_network("10.42.128.0/20").subnets(new_prefix=22))[:3]

for zone, net in zip("abc", private):
    print(f"private-{zone}  {net}  {net.num_addresses - 2:>5} usable")
# private-a  10.42.0.0/19   8190 usable
# private-b  10.42.32.0/19   8190 usable
for zone, net in zip("abc", public):
    print(f"public-{zone}   {net}  {net.num_addresses - 2:>5} usable")
# public-a   10.42.128.0/22   1022 usable
# public-b   10.42.132.0/22   1022 usable
# public-c   10.42.136.0/22   1022 usable

# never let two subnets overlap - this assertion belongs in your IaC tests
allocated = private + public
for a, b in ((x, y) for x in allocated for y in allocated if x != y):
    assert not a.overlaps(b), f"{a} overlaps {b}"

# and confirm everything still fits inside the VPC
assert all(net.subnet_of(vpc) for net in allocated)
print("free space:", list(vpc.address_exclude(ipaddress.ip_network('10.42.0.0/17'))))
# free space: [IPv4Network('10.42.128.0/17')]
```

```javascript
const toInt = (ip) => ip.split(".").reduce((a, o) => (a << 8) + Number(o), 0) >>> 0;
const toIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");

function cidrInfo(cidr) {
    const [base, p] = cidr.split("/");
    const prefix = Number(p);
    const mask = prefix === 0 ? 0 : (-1 << (32 - prefix)) >>> 0;
    const network = (toInt(base) & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    return {
        network: toIp(network),
        firstHost: toIp(network + 1),
        lastHost: toIp(broadcast - 1),
        broadcast: toIp(broadcast),
        usable: broadcast - network - 1,
    };
}

const overlaps = (a, b) => {
    const ra = cidrInfo(a), rb = cidrInfo(b);
    return toInt(ra.network) <= toInt(rb.broadcast) && toInt(rb.network) <= toInt(ra.broadcast);
};

console.log(cidrInfo("10.42.0.0/19"));
// { network: '10.42.0.0', firstHost: '10.42.0.1', lastHost: '10.42.31.254', broadcast: '10.42.31.255', usable: 8190 }
console.log(overlaps("10.42.0.0/19", "10.42.16.0/20"));   // true
```

<a id="24-ipv6"></a>

## 24. IPv6

IPv6 addresses are 128 bits — 3.4 × 10³⁸ of them, enough to abandon scarcity as a design constraint entirely. Written as eight groups of four hex digits, with one run of zeros collapsible to `::`, so `2001:0db8:0000:0000` `:0000:0000:0000:0001` becomes `2001:db8::1`.

| Difference | What changes in practice |
| --- | --- |
| Subnets are always /64 | Subnetting arithmetic disappears; the lower 64 bits are the interface identifier |
| No NAT | Every device is globally addressable — so the firewall, not NAT, is your only boundary |
| No broadcast | Replaced by multicast groups, so only interested devices are interrupted |
| No router fragmentation | Path MTU discovery is mandatory; blocking ICMPv6 breaks the protocol outright |
| SLAAC | Hosts self-configure from a router advertisement; DHCPv6 is optional |
| Fixed 40-byte header | Simpler and faster to parse; options move into extension headers |

Addresses you will actually meet: `::1` is loopback; `fe80::/10` is link-local and exists on every interface whether you asked for it or not; `fc00::/7` is unique-local (the closest thing to a private range); `2000::/3` is globally routable. A single interface normally holds several addresses at once, which surprises people used to IPv4.

> **Warning**
>
> The practical trap in dual-stack environments is **silent preference**. Most resolvers and clients try AAAA before A. If IPv6 is configured but broken — a common state — every connection stalls until it falls back. Happy Eyeballs (RFC 8305) races both families and picks the winner after a short head start, which is why browsers hide the problem and your backend service does not. In code, **always iterate over every result from `getaddrinfo`** rather than taking the first.

<a id="25-the-ip-header"></a>

## 25. The IP Header, MTU and Fragmentation

The IPv4 header is 20 bytes, and only a handful of its fields matter day to day:

- **TTL** — Decremented at every hop; at zero the packet is destroyed and ICMP is returned. Loop protection — and the mechanism traceroute exploits.
- **Protocol** — Says what is inside: 6 = TCP, 17 = UDP, 1 = ICMP. How the receiving stack knows which module to call.
- **Source / destination** — The only end-to-end identifiers in the packet. Rewritten only by NAT.
- **Identification, flags, offset** — The fragmentation machinery discussed below.
- **DSCP / ECN** — Quality-of-service marking, and explicit congestion notification — a router can *mark* a packet instead of dropping it.

Every link imposes a **maximum transmission unit**: 1500 bytes on standard Ethernet, 9000 on a jumbo-frame data-centre network, less on tunnels. A packet larger than the next link's MTU must be fragmented or dropped.

> **Interactive animation:** `ip-fragmentation` — rendered by the page script in the HTML version.

<a id="11-1-why-fragmentation-is-avoided"></a>

### 11.1 Why fragmentation is avoided

1. **Loss is amplified.** Reassembly is all-or-nothing, so losing one fragment discards the whole datagram. Three fragments turn 1% packet loss into ~3% datagram loss.
2. **Reassembly costs memory** at the destination, and only there — fragments are never reassembled in transit.
3. **Middleboxes hate it.** Only the first fragment carries the TCP or UDP ports, so firewalls and load balancers cannot classify the rest.
4. **IPv6 forbids it in routers** outright.

So senders set the **don't fragment** bit and rely on **path MTU discovery**: a router that cannot forward the packet drops it and returns ICMP *fragmentation needed* naming the MTU it can handle. TCP goes further and negotiates a maximum segment size during the handshake, so it rarely produces an oversized packet at all.

> **Key idea**
>
> **The MTU black hole.** If a firewall blocks ICMP, the notification never arrives: the sender keeps retransmitting a packet that can never fit. The signature is unmistakable — the *handshake succeeds and small requests work, but anything large hangs completely*. Suspect it whenever a VPN, GRE tunnel, VXLAN overlay or PPPoE link is in the path, and test with `ping -M do -s 1472`, reducing the size until it passes.

**Find the real path MTU**

```bash
# -M do sets don't-fragment; -s is PAYLOAD size (add 28 for ICMP+IP headers)
ping -M do -s 1472 -c 1 example.com     # 1472 + 28 = 1500 - passes on plain Ethernet
ping -M do -s 1452 -c 1 example.com     # 1480 - typical over a PPPoE or GRE tunnel
ping -M do -s 1372 -c 1 example.com     # 1400 - typical over a VPN

# "Frag needed and DF set" = you have exceeded the path MTU; go smaller
# total silence instead of that message = ICMP is being filtered -> black hole

tracepath example.com                    # reports the discovered PMTU per hop
ip route get 93.184.216.34               # shows a cached mtu for this destination

# workaround at the edge: clamp TCP MSS so the sender never overshoots
iptables -t mangle -A FORWARD -p tcp --tcp-flags SYN,RST SYN \
  -j TCPMSS --clamp-mss-to-pmtu
```

```python
import socket

def path_mtu(host: str, port: int = 443) -> int:
    """Ask the kernel what MTU it discovered for this destination."""
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    # refuse to fragment, so the kernel performs path MTU discovery
    s.setsockopt(socket.IPPROTO_IP, socket.IP_MTU_DISCOVER, socket.IP_PMTUDISC_DO)
    s.connect((host, port))
    mtu = s.getsockopt(socket.IPPROTO_IP, socket.IP_MTU)
    s.close()
    return mtu

print(path_mtu("example.com"))   # 1500 normally; 1400-ish through a VPN

# a black hole looks like: handshake fine (small packets), then the first
# large response never arrives and the socket eventually times out
```

<a id="26-icmp"></a>

## 26. ICMP, ping and traceroute

**ICMP** is IP's control channel. It carries no user data; it exists so that machines can report problems about other packets. It is not optional plumbing — several protocols depend on it, and blocking it wholesale breaks them.

| Message | Meaning | Who relies on it |
| --- | --- | --- |
| Echo request / reply (8 / 0) | "are you there?" | `ping` |
| Time exceeded (11) | TTL hit zero here | `traceroute`, loop detection |
| Destination unreachable (3) | no route, or port closed | fast failure instead of a timeout |
| Frag needed, code 3/4 | packet too big, MTU is *n* | path MTU discovery — **never block this** |

> **Interactive animation:** `traceroute` — rendered by the page script in the HTML version.

> **Warning**
>
> Three ways people misread traceroute. **`* * *` is usually not loss** — most routers rate-limit or suppress ICMP while forwarding traffic perfectly. **A high RTT at one hop is not a slow hop** — it means that router deprioritised your ICMP reply; only a rise that *persists to the final hop* is real. And **the path is not one path** — ECMP hashes each probe onto a different parallel link, so consecutive lines may describe different routes. Use `mtr` for a statistical view, and `traceroute -T -p 443` to follow the port your application actually uses.

<a id="27-routing"></a>

## 27. Routing Fundamentals

Routing is the process by which a packet crosses networks it has no relationship with. The mechanism is startlingly minimal: **every router makes one local decision, and the path is what emerges**.

> **Interactive animation:** `routing` — rendered by the page script in the HTML version.

<a id="13-1-the-forwarding-algorithm"></a>

### 13.1 The forwarding algorithm

1. Receive a frame; discard the link-layer header.
2. Verify the IP header checksum; drop the packet if it fails.
3. Decrement TTL. If it reaches zero, drop it and send ICMP time exceeded.
4. Find the **longest matching prefix** for the destination in the forwarding table.
5. If the next hop is on a directly connected network, resolve its MAC with ARP; otherwise use the next-hop router's MAC.
6. Build a fresh link-layer frame and transmit. Forget everything.

Step 4 is the interesting one. Prefixes are stored in a structure — historically a trie, today usually TCAM in hardware — that returns the most specific match in constant time, regardless of table size. Order in a configuration file is irrelevant; specificity decides.

> **Key idea**
>
> **Longest prefix match** is why a default route and a specific override can coexist, why a `/32` host route always wins, and why announcing a more specific prefix than somebody else steals their traffic (section 15). It is the single rule that carries the most weight in the whole subject.

<a id="13-2-reading-a-routing-table"></a>

### 13.2 Reading a real routing table

**The routing table, and how to interrogate it**

```bash
ip route
# default via 10.0.0.1 dev eth0 proto dhcp metric 100
# 10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.7
# 172.17.0.0/16 dev docker0 proto kernel scope link src 172.17.0.1
#
# 'scope link'  = directly connected, ARP for the destination itself
# 'via X'       = send to router X, ARP for X

# never guess which entry wins - ask the kernel to run the algorithm for you
ip route get 93.184.216.34
ip route get 10.0.0.9

# policy routing: Linux consults several tables in rule order
ip rule show
ip route show table all | head -20

# a host route is the most specific override possible
sudo ip route add 93.184.216.34/32 via 10.0.0.2
```

```python
import ipaddress

TABLE = [
    ("10.0.0.0/24",     "on-link"),
    ("93.184.0.0/16",   "10.0.0.3"),
    ("93.184.216.0/24", "10.0.0.2"),
    ("0.0.0.0/0",       "10.0.0.1"),   # default - matches everything, always loses ties
]

def longest_prefix_match(destination: str):
    """Exactly what a router does, minus the hardware."""
    dst = ipaddress.ip_address(destination)
    best = None
    for cidr, next_hop in TABLE:
        net = ipaddress.ip_network(cidr)
        if dst in net and (best is None or net.prefixlen > best[0].prefixlen):
            best = (net, next_hop)
    return best

print(longest_prefix_match("93.184.216.34"))   # /24 wins over /16 and /0
print(longest_prefix_match("93.184.9.1"))      # /16 wins over /0
print(longest_prefix_match("8.8.8.8"))         # only the default matches
```

<a id="13-3-static-versus-dynamic"></a>

### 13.3 Static versus dynamic routing

Static routes are typed in by a human: predictable, auditable, and completely unable to react to a failure. Dynamic routing protocols exchange reachability information so that routers recompute paths automatically when a link dies. Almost every real network uses static routes at the edges and a dynamic protocol in the core.

Dynamic protocols split into two families, and the distinction is worth holding onto: **distance vector** protocols tell their neighbours what they know ("I can reach X in 4 hops"), while **link state** protocols tell everyone what they see ("these are my links"), and each router computes the whole map itself.

<a id="28-interior-routing"></a>

## 28. Interior Routing — RIP and OSPF

Inside one organisation — an **autonomous system** — the goal is simply to find good paths quickly. Nobody is negotiating money or policy, so the protocols optimise for convergence speed.

<a id="14-1-rip"></a>

### 14.1 RIP, and why simple is not enough

**RIP** is distance vector: every 30 seconds each router broadcasts its table, neighbours add one to each metric and keep the best. It is trivially simple, and it fails in an instructive way.

When a network disappears, the news travels slowly while stale information circulates — **count-to-infinity**. Router A hears from B that X is reachable in 2 hops, not realising B's route *goes through A*. The metric climbs one hop at a time until it reaches 16, which RIP defines as unreachable. That cap is also RIP's diameter limit: no network more than 15 hops across. Split horizon and poison reverse mitigate it; they do not cure it.

<a id="14-2-ospf"></a>

### 14.2 OSPF

**OSPF** takes the opposite approach. Each router floods a description of its own links to every other router, so all of them build an identical map of the topology — the link-state database. Each then runs **Dijkstra's shortest path algorithm** locally to compute its own tree.

- **Fast convergence** — A failure is flooded immediately and everyone recomputes. Seconds, not minutes, and no count-to-infinity because nobody relies on hearsay.
- **Cost-based metrics** — Link cost is derived from bandwidth, so a gigabit path beats a slow path even if it has more hops. Equal-cost paths can be used simultaneously (ECMP).
- **Heavier** — Every router holds the full database and runs Dijkstra. Large domains are split into **areas**, all connecting to a backbone (area 0), so flooding stays local.
- **Single administration only** — It assumes every participant is trusted and shares one goal — which is precisely why it cannot be used between companies.

> **Tip**
>
> If you know Dijkstra from an algorithms course, you already know the core of OSPF: nodes are routers, edges are links, weights are costs, and the output is a shortest-path tree rooted at yourself. The [DSA crash course](../dsa/dsa-crash-course.html) has the algorithm animated; the only addition here is the flooding protocol that keeps every router's copy of the graph identical.

<a id="29-bgp"></a>

## 29. BGP and the Shape of the Internet

Between organisations everything changes. Roughly 75,000 autonomous systems must exchange routes while competing commercially, trusting each other minimally, and honouring contracts. No shortest-path algorithm can express "prefer the transit provider we pay less for" — so **BGP is a path-vector protocol driven by policy, not by distance**.

> **Interactive animation:** `bgp` — rendered by the page script in the HTML version.

<a id="15-1-how-a-route-is-chosen"></a>

### 15.1 How a route is chosen

An announcement carries the prefix plus the list of autonomous systems it has traversed. Each AS prepends itself before passing it on, which prevents loops (an AS seeing its own number discards the route) and gives a crude length metric. Selection then runs down a fixed list:

1. **Highest local preference** — a purely local business decision. This is where "send traffic via the cheap transit" is expressed, and it outranks everything else.
2. **Shortest AS path** — the only vaguely topological criterion, and a poor proxy for latency.
3. Origin type, MED, eBGP over iBGP, lowest IGP cost to the next hop, and finally the lowest router ID as a tie-break.

> **Key idea**
>
> **BGP optimises for money and policy, not speed.** This is why a packet from London to Paris can travel via New York, and why "the internet routes around damage" is only true on a scale of minutes. Convergence after a withdrawal is measured in tens of seconds — during which packets are dropped or loop.

<a id="15-2-hijacks-and-leaks"></a>

### 15.2 Hijacks and route leaks

BGP was designed among people who knew each other, and it shows: an announcement is believed because it was made. Two failure classes follow. A **hijack** announces someone else's prefix — usually a more specific one, which wins by longest prefix match and silently attracts their traffic. A **route leak** re-advertises routes learned from one provider to another, turning a small network into an accidental transit for traffic it cannot carry.

Both have taken large services offline. The mitigations — RPKI origin validation, IRR filtering, maximum prefix limits — are deployed unevenly, so the honest summary is that **the global routing system still rests substantially on trust**.

<a id="30-nat"></a>

## 30. NAT and Private Addressing

NAT was an emergency measure to slow IPv4 exhaustion, and it became the most consequential violation of the end-to-end principle in the internet's history.

> **Interactive animation:** `nat` — rendered by the page script in the HTML version.

What is almost always meant by "NAT" is **NAPT** — network address *and port* translation, sometimes called PAT or masquerading. The router rewrites the source address *and* the source port, so a single public address can multiplex tens of thousands of internal flows, keyed by port.

| Variant | What it does | Where you meet it |
| --- | --- | --- |
| Source NAT (masquerade) | rewrites the source on the way out | every home router; cloud NAT gateways |
| Destination NAT (port forward) | rewrites the destination on the way in | exposing a home server; Kubernetes services |
| Full NAT / 1:1 | maps one private address to one public | elastic IPs on cloud instances |
| Carrier-grade NAT | ISP NATs many customers together | mobile networks; `100.64.0.0/10` addresses |

<a id="16-1-what-nat-breaks"></a>

### 16.1 What NAT breaks

- **Inbound connections** — No table entry means the packet is dropped. Servers behind NAT need explicit port forwarding; peer-to-peer needs STUN to learn its public mapping, hole punching to create one, and TURN to relay when that fails.
- **Long-idle connections** — Mappings are soft state with idle timeouts — often 350 s on cloud NAT gateways. Neither endpoint is told, so the connection simply stops working.
- **Embedded addresses** — Any protocol that puts an IP address inside its payload — classic FTP, SIP — needs an application-layer gateway to rewrite it, and those gateways are a reliable source of bizarre bugs.
- **...but it does hide the inside** — Unsolicited inbound traffic is dropped by default. It is not a real security policy, but it is a genuine reduction in exposure.

> **Warning**
>
> **The port exhaustion trap.** A NAT gateway allocates ports per *destination* tuple. Thousands of instances all connecting to one popular destination — an S3 endpoint, an external API — share a single public address and can exhaust its ~64k ports. The symptom is intermittent connection failures under load that no single instance can reproduce. Fixes: more NAT addresses, a VPC endpoint that bypasses NAT entirely, or connection reuse so fewer ports are needed.

<a id="31-dhcp"></a>

## 31. DHCP and Autoconfiguration

A host joining a network needs an address before it can ask for one. DHCP resolves the paradox with broadcast, and delivers the rest of the configuration in the same exchange.

> **Interactive animation:** `dhcp` — rendered by the page script in the HTML version.

The four messages — **D**ISCOVER, **O**FFER, **R**EQUEST, **A**CK — carry more than an address. The ACK typically includes the subnet mask, the default gateway, DNS servers, the domain search list, the lease time, and often an NTP server. Nearly everything a user thinks of as "network settings" arrives here.

A lease is *borrowed*. At 50% of the lease time the client renews with a unicast REQUEST directly to the server; at 87.5% it broadcasts, hoping any server will answer. Only if both fail does it give up the address.

> **Key idea**
>
> `169.254.x.x` means **nobody answered the DISCOVER**. It is a self-assigned link-local address, and it tells you exactly where to look: the DHCP server, the relay agent, or the VLAN the port landed in. It never means the network is partially working.

Because DHCP is broadcast-based, it does not cross routers. Networks that centralise their DHCP server use a **relay agent** on each router, which forwards the broadcast as a unicast to the server and stamps in which subnet it came from so the right pool is used.

> **Warning**
>
> DHCP is unauthenticated, so a **rogue DHCP server** — a misconfigured home router plugged into an office port is the classic case — can hand out its own address as the gateway and intercept everything. The switch feature that prevents it is DHCP snooping, which only accepts offers from designated ports.

<a id="unit-8"></a>

## Unit 8 — The Transport Layer Internals

Ports, sockets, UDP and TCP: turning packets into conversations between programs.

<a id="32-sockets"></a>

## 32. Ports, Sockets and the Socket API

IP delivers to a machine; the transport layer delivers to a *program*. The mechanism is a 16-bit port number at each end, and the abstraction your code sees is the **socket** — a file descriptor you can read and write.

> **Interactive animation:** `sockets` — rendered by the page script in the HTML version.

<a id="18-1-the-four-tuple"></a>

### 18.1 The four-tuple

The kernel demultiplexes arriving segments using `(source IP, source port, destination IP, destination port)`. Only one field must differ for two connections to be distinct, which leads to a result that surprises people: **a server is not limited to 65,535 connections on port 443**. Its limit is memory and file descriptors. The *client* is the constrained side, because for a fixed destination its only free field is the ephemeral source port — roughly 28,000 of them by default on Linux.

| Range | Name | Note |
| --- | --- | --- |
| 0–1023 | well known | Requires root (or `CAP_NET_BIND_SERVICE`) to bind on Unix |
| 1024–49151 | registered | 3306 MySQL, 5432 Postgres, 6379 Redis, 8080 HTTP alt |
| 32768–60999 | ephemeral (Linux default) | Chosen automatically for outbound connections |

<a id="18-2-the-two-queues"></a>

### 18.2 The two queues behind `listen()`

A listening socket has two kernel queues, and knowing the difference explains a whole family of production incidents. The **SYN queue** holds half-open connections whose handshake is incomplete. The **accept queue** holds fully established connections waiting for your application to call `accept()`.

If the accept queue fills — because your application is too slow to accept, not because the network is busy — new connections are dropped or reset. From the client this looks like a random timeout or a connection reset, with the server showing low CPU and healthy logs. `ss -lnt` shows the queue depths directly, and `nstat -az TcpExtListenOverflows` counts the drops.

**A correct TCP server, and the sockets it creates**

```python
import socket

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

# without SO_REUSEADDR a restart fails while old connections sit in TIME_WAIT
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)

# 0.0.0.0 = every interface. Bind to 127.0.0.1 and nothing outside the host
# can reach you - the single most common container networking mistake.
server.bind(("0.0.0.0", 9000))

# the backlog is the ACCEPT queue depth, not a connection limit
server.listen(512)

while True:
    conn, peer = server.accept()      # returns a NEW socket; `server` keeps listening
    with conn:
        print("connection from", peer, "->", conn.getsockname())
        conn.sendall(b"hello\n")
```

```bash
# Recv-Q on a LISTEN socket = connections waiting to be accepted
# Send-Q on a LISTEN socket = the configured backlog
ss -lnt
# State   Recv-Q  Send-Q  Local Address:Port
# LISTEN  0       512     0.0.0.0:9000        <- healthy
# LISTEN  512     512     0.0.0.0:9000        <- FULL: the app is not accepting

# were connections actually dropped because of it?
nstat -az | grep -E 'ListenOverflows|ListenDrops'

# the kernel ceiling that silently truncates your listen() backlog
sysctl net.core.somaxconn
```

<a id="33-udp"></a>

## 33. UDP

UDP adds exactly two things to IP: port numbers, and an optional checksum. Eight bytes of header, no state, no setup, no promises. Its value is not what it provides but **what it refuses to do** — it never delays your data to repair somebody else's.

> **Interactive animation:** `udp-vs-tcp` (option=udp) — rendered by the page script in the HTML version.

- **Message boundaries preserved** — One `sendto()` is one datagram is one `recvfrom()`. No framing code required — the opposite of TCP.
- **Zero setup latency** — The first packet carries data. For a single request/response like DNS this halves the total time.
- **One socket, many peers** — A single UDP socket can serve thousands of clients, which is why it suits game servers and multicast.
- **You inherit every hard problem** — Loss, ordering, duplication, congestion control, MTU. Skip congestion control and you are the reason a shared link collapses.

The right question is never "UDP or TCP?" but **"is late data still valuable?"**. In a voice call a packet 300 ms late is worthless — retransmitting it wastes bandwidth to deliver something that will be discarded. In a bank transfer late is infinitely better than lost. That single question decides it.

> **Tip**
>
> Keep UDP payloads under about **1200 bytes**. Larger datagrams get fragmented at the IP layer, and a single lost fragment destroys the whole message. This is exactly why DNS responses above 512 bytes historically fell back to TCP, and why EDNS0 negotiates a larger size explicitly rather than assuming one. QUIC follows the same rule.

**UDP: the whole API, and the reliability you must add**

```python
import socket, struct, time

sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
sock.settimeout(0.5)                       # there is NO retransmission - so time out yourself

def request(payload: bytes, addr, attempts: int = 3) -> bytes | None:
    """Minimum viable reliability over UDP: sequence number, timeout, backoff."""
    for attempt in range(attempts):
        seq = int(time.time() * 1000) & 0xFFFF
        sock.sendto(struct.pack("!H", seq) + payload, addr)
        try:
            data, _ = sock.recvfrom(1200)   # keep under the fragmentation threshold
            if struct.unpack("!H", data[:2])[0] == seq:
                return data[2:]             # matching sequence - a genuine reply
            # otherwise it is a late reply to an earlier attempt: ignore and keep waiting
        except socket.timeout:
            time.sleep(0.1 * 2 ** attempt)  # exponential backoff, as TCP would do
    return None
```

```javascript
const dgram = require("dgram");
const socket = dgram.createSocket("udp4");

// UDP gives you no timers, no retries and no ordering - all of it is yours
function request(payload, port, host, { attempts = 3, timeout = 500 } = {}) {
    return new Promise((resolve, reject) => {
        let tries = 0;
        const seq = Math.floor(Math.random() * 65536);
        const packet = Buffer.concat([Buffer.from([seq >> 8, seq & 255]), payload]);

        const send = () => {
            if (tries++ >= attempts) return reject(new Error("no reply after retries"));
            socket.send(packet, port, host);
            timer = setTimeout(send, timeout * 2 ** (tries - 1));   // backoff
        };

        let timer;
        socket.on("message", (msg) => {
            if (msg.readUInt16BE(0) !== seq) return;   // stale reply from an old attempt
            clearTimeout(timer);
            resolve(msg.subarray(2));
        });
        send();
    });
}
```

<a id="34-tcp-connections"></a>

## 34. TCP Connection Management

TCP turns an unreliable packet service into a reliable, ordered, full-duplex byte stream. Everything it does rests on one piece of shared fiction: **a connection, which exists only as matching state in two kernels**.

> **Interactive animation:** `tcp-handshake` — rendered by the page script in the HTML version.

<a id="20-1-the-handshake"></a>

### 20.1 Why three messages, not two

Each direction is an independent byte stream, and each needs its initial sequence number acknowledged. That is four messages in principle, but the server's ACK and its own SYN travel together, giving three.

The initial sequence number is **random**, not zero, and this is a security property rather than an aesthetic one: predictable sequence numbers let an off-path attacker inject data into a connection they cannot see. Randomising them makes blind injection impractical.

<a id="20-2-the-state-machine"></a>

### 20.2 The states you will actually see

| State | Meaning | Accumulating means |
| --- | --- | --- |
| `LISTEN` | waiting for connections | normal |
| `SYN_SENT` | SYN sent, nothing back | packets are being dropped — firewall or wrong address |
| `SYN_RECV` | half-open on the server | SYN flood, or clients disappearing mid-handshake |
| `ESTABLISHED` | data can flow | normal — but check idle ones against NAT timeouts |
| `CLOSE_WAIT` | peer closed, we have not | **a bug in your code**: `close()` is never called |
| `FIN_WAIT_2` | we closed, peer has not | the bug is on the other side |
| `TIME_WAIT` | waiting out stray duplicates | churning connections — pool them instead |

<a id="20-3-time-wait"></a>

### 20.3 TIME_WAIT, defended

The side that closes first waits roughly 60 seconds (2 × maximum segment lifetime) before releasing the four-tuple. Two reasons, both real. A delayed duplicate from the old connection could otherwise arrive inside a new connection reusing the same ports and corrupt its stream. And if the final ACK is lost, the peer will retransmit its FIN — someone must still be there to answer.

> **Warning**
>
> The tempting "fixes" are traps. `tcp_tw_recycle` was removed from Linux because it broke NATed clients outright. `tcp_tw_reuse` is safe only for outbound connections with timestamps enabled. **The real fix is to stop creating so many connections** — keep- alive and connection pooling remove the problem instead of hiding it. And if a server is accumulating TIME_WAIT, ask why the *server* is closing first; usually a missing keep-alive or an aggressively low `Connection: close` policy.

<a id="20-4-reset"></a>

### 20.4 RST — the abrupt close

A **RST** tears a connection down immediately with no four-way exchange. You get one when connecting to a port with nothing listening (that is "connection refused"), when sending on a connection the peer has already forgotten, or when a firewall rejects rather than drops. In application code it surfaces as `ECONNRESET` — "connection reset by peer" — which almost always means the other side crashed, timed out, or closed while data was still in flight.

<a id="35-tcp-reliability"></a>

## 35. TCP Reliability

Reliability is built from three ideas: number every byte, acknowledge cumulatively, and retransmit what is not acknowledged. The subtlety is entirely in *how fast loss is detected*.

> **Interactive animation:** `tcp-retransmission` (option=fast) — rendered by the page script in the HTML version.

<a id="21-1-sequence-numbers"></a>

### 21.1 Sequence numbers count bytes

A segment's sequence number is the position of its first byte in the stream, and an ACK number is the next byte expected. Counting bytes rather than packets is what allows a retransmission to be re-segmented differently from the original — the receiver reassembles by position, not by packet identity.

<a id="21-2-two-detection-mechanisms"></a>

### 21.2 Fast retransmit versus timeout

**Duplicate ACKs** are the fast path. When a segment is missing but later ones arrive, the receiver keeps repeating the same ACK number. Three duplicates are treated as evidence of loss — one or two are more likely to be reordering — and the sender retransmits immediately, costing about one round trip.

The **retransmission timeout** is the slow path, used when nothing else is in flight to generate duplicate ACKs. It is derived from measurement, not a constant:

```text
 SRTT = (1 - a) * SRTT + a * sample a = 1/8
                RTTVAR = (1 - b) * RTTVAR + b * |SRTT - sample| b = 1/4
                RTO = SRTT + 4 * RTTVAR (Linux floor: 200 ms)

                a stable path -> small RTTVAR -> tight RTO, fast recovery
                a jittery path -> large RTTVAR -> patient RTO, avoids spurious resends

```

When the timer fires the reaction is severe: retransmit, collapse the congestion window to one segment, and **double the timer** for the next attempt. Exponential backoff protects a network in trouble, but it is why a two-second glitch can leave a connection frozen for far longer.

> **Key idea**
>
> A p50 of 5 ms with a p99 of almost exactly **200 ms, 1 s or 3 s** is not slow code — it is the retransmission timer and its backoff. Confirm with `ss -ti` (per-connection `retrans` counters) or `nstat -az TcpRetransSegs`. On a wired path anything above roughly **0.5% retransmissions** means the network is dropping and no application change will help.

<a id="21-3-sack"></a>

### 21.3 SACK and delayed ACKs

A cumulative ACK cannot express "I have 5 and 7 but not 6". **Selective acknowledgement** adds a TCP option listing the blocks actually received, so only the true gap is resent instead of everything after it. It is enabled by default everywhere and matters enormously on high-BDP paths.

**Delayed ACK** waits up to 40 ms before acknowledging, hoping to piggyback the ACK on outgoing data. Combined with **Nagle's algorithm** — which withholds a small segment until the previous one is acknowledged — it produces a notorious 40 ms stall in request/response protocols that write a header and a body separately. The fix is `TCP_NODELAY`, or simply writing the whole message in one call.

<a id="36-tcp-flow-control"></a>

## 36. TCP Flow Control

Flow control protects the *receiver*. Every ACK carries a **receive window** saying how much buffer space is left, and the sender may never have more than that outstanding.

> **Interactive animation:** `tcp-window` — rendered by the page script in the HTML version.

When the application stops reading, the buffer fills and the advertised window shrinks to zero. The sender must stop — and because a window-opening ACK could itself be lost, it periodically sends a one-byte **window probe** to avoid deadlock. This is how backpressure propagates from a slow consumer all the way back to a producer's `send()` call.

> **Key idea**
>
> Two windows constrain every sender: **rwnd** (what the receiver can absorb) and **cwnd** (what the network can absorb). In-flight data is capped by `min(rwnd, cwnd)`. Diagnosing throughput starts with identifying which one is binding — `ss -ti` prints both.

The window field is only 16 bits, capping it at 65,535 bytes — hopeless on modern paths. **Window scaling** negotiates a shift factor during the handshake, allowing windows up to 1 GB. It is negotiated in the SYN *only*, so a middlebox that strips the option silently caps the connection at 64 KB for its whole life.

> **Tip**
>
> Reading `ss -tim`: a large `Send-Q` with a small `cwnd` means the *network* is the limit; a large `Send-Q` with a small advertised window means the *receiver* is the limit; a large `Recv-Q` on the receiving side means *your application* is too slow to read. Three different bugs, three different fixes, distinguished in one command.

<a id="37-tcp-congestion-control"></a>

## 37. TCP Congestion Control

Nothing tells a sender how fast the network can go. It must discover the limit by probing, and back off when it finds it — forever, because the answer changes constantly as other flows come and go.

> **Interactive animation:** `congestion-control` (option=reno) — rendered by the page script in the HTML version.

<a id="23-1-the-classic-algorithm"></a>

### 23.1 Slow start and congestion avoidance

**Slow start** is exponential despite the name: the congestion window doubles every round trip until loss occurs or a threshold is reached. It is how a new connection reaches full speed in a handful of round trips rather than hundreds.

After that, **congestion avoidance** adds roughly one segment per round trip and halves the window on loss — **additive increase, multiplicative decrease**. AIMD is the reason independent TCP flows converge on a fair share of a bottleneck without any coordination, and the reason a cwnd graph is a sawtooth.

| Algorithm | Signal | Best for | Weakness |
| --- | --- | --- | --- |
| Reno / NewReno | packet loss | historical baseline | recovers far too slowly on high-BDP paths |
| CUBIC (Linux default) | packet loss | general purpose, long fat pipes | still fills queues; still confuses loss with congestion |
| BBR | bandwidth + RTT model | lossy or bufferbloated paths, CDNs | can be unfair to loss-based flows sharing a link |
| DCTCP | ECN marks | data centres with ECN-capable switches | requires switch support end to end |

<a id="23-2-bbr-and-bufferbloat"></a>

### 23.2 Why BBR exists

Loss-based control rests on an assumption that is no longer safe: *loss means congestion*. On wireless links, loss is often interference — backing off makes things worse for no reason. And on links with oversized buffers, congestion arrives with *no loss at all*: the sender keeps filling the buffer, adding hundreds of milliseconds of queueing delay to every flow sharing the link. That is **bufferbloat**, and the classic symptom is a large download destroying video-call quality while packet loss stays at zero.

**BBR** instead models the path — measuring delivery rate and minimum RTT continuously — and paces at the estimated bottleneck bandwidth. It aims to keep the pipe full and the *queue empty*, periodically probing for more bandwidth and draining afterwards.

**Inspect and change congestion control**

```bash
sysctl net.ipv4.tcp_congestion_control          # cubic on most systems
sysctl net.ipv4.tcp_available_congestion_control

# switch system-wide (BBR pairs best with the fq queueing discipline)
sysctl -w net.core.default_qdisc=fq
sysctl -w net.ipv4.tcp_congestion_control=bbr

# watch cwnd, RTT and retransmissions on a live connection
watch -n1 "ss -ti state established '( dport = :443 )' | tail -4"

# measure honestly: run before and after, on the real path, several times
iperf3 -c far.example.com -t 30 -O 3            # -O skips slow start from the average
```

```python
import socket

s = socket.create_connection(("far.example.com", 443))

# per-socket congestion control - useful when you cannot change system defaults
try:
    s.setsockopt(socket.IPPROTO_TCP, socket.TCP_CONGESTION, b"bbr")
except OSError:
    pass                                        # module not loaded; keep the default

# TCP_INFO exposes cwnd, rtt, retransmissions - the same data ss prints
import struct
info = s.getsockopt(socket.IPPROTO_TCP, socket.TCP_INFO, 224)
fields = struct.unpack("BBBBBBBBIIIIIIIIIIIIIIIIIIIIIIII", info[:112])
print("rtt(us):", fields[23], "cwnd:", fields[26])
```

<a id="38-tcp-tuning"></a>

## 38. TCP Performance Tuning

Tuning follows one rule: **identify the binding constraint first**. Almost every TCP performance problem is one of five, and each has a distinct signature.

| Symptom | Cause | Fix |
| --- | --- | --- |
| Throughput plateaus far below the link | window < bandwidth-delay product | raise `tcp_rmem`/`tcp_wmem`; confirm window scaling |
| Sporadic multi-hundred-ms latency | retransmission timeouts | find the loss; enable SACK; consider BBR |
| Exactly ~40 ms stalls on small writes | Nagle + delayed ACK | `TCP_NODELAY`, or write the message in one call |
| High latency *and* zero loss | bufferbloat | fq_codel on the bottleneck; BBR on the sender |
| Connection setup dominates | too many short connections | keep-alive, pooling, HTTP/2, TLS resumption |

> **Warning**
>
> **Do not copy sysctl blogs.** Every one of these settings is a trade — bigger buffers cost memory per connection and can worsen bufferbloat; a wider ephemeral range delays rather than prevents exhaustion; disabling Nagle increases packet count. Measure the actual constraint, change one thing, measure again. The most valuable optimisation in this whole section is not a sysctl at all: it is **reusing connections**.

<a id="unit-9"></a>

## Unit 9 — Application Protocols & Network Code

DNS, HTTP in all three versions, TLS, and writing network code yourself.

<a id="39-dns"></a>

## 39. DNS in Depth

DNS is a distributed database with delegated authority and aggressive caching. Every connection begins with it, and a surprising share of "the network is down" incidents end here.

> **Interactive animation:** `dns-resolution` — rendered by the page script in the HTML version.

<a id="25-1-the-players"></a>

### 25.1 The four participants

- **Stub resolver** — In your OS or library. Asks one question of one server and expects a full answer. This is what `getaddrinfo()` uses — and it has its own cache you cannot see.
- **Recursive resolver** — Does the actual work: walks the delegation chain, caches everything, serves thousands of clients. Your ISP's, or 8.8.8.8, or 1.1.1.1.
- **Root and TLD servers** — Hold no answers, only referrals. Thirteen root *identities*, served by hundreds of anycast instances worldwide.
- **Authoritative server** — Actually holds the zone. Whoever controls it controls the name — which is why registrar and DNS account security is a top-tier concern.

<a id="25-2-record-types"></a>

### 25.2 Record types that matter

| Type | Maps to | Gotcha |
| --- | --- | --- |
| A / AAAA | IPv4 / IPv6 address | Multiple records = crude round robin with no health checking |
| CNAME | another name | Cannot coexist with any other record at the same name — so never at the zone apex |
| ALIAS / ANAME | another name, resolved server-side | Vendor-specific workaround for the apex problem |
| MX | mail servers, with priority | Must point at a name, never an IP address |
| TXT | arbitrary text | SPF, DKIM, DMARC, domain verification — deleting one breaks email |
| NS | delegation | Must match what the parent zone publishes, or resolution is erratic |
| SRV | service + port | Used by service discovery, SIP, Kubernetes headless services |
| PTR | reverse lookup | Lives in `in-addr.arpa`; controlled by whoever owns the address block |

<a id="25-3-caching-and-ttl"></a>

### 25.3 Caching, TTLs and the migration procedure

Caching happens at every level — authoritative TTL, recursive resolver, OS, library, browser, and application runtime. The consequence is absolute: **a record you have already served cannot be recalled**. "DNS propagation" is a misleading phrase; nothing propagates, entries simply expire at different times because each cache started its countdown at a different moment.

> **Key idea**
>
> The safe migration procedure: **(1)** lower the TTL to 60 s and wait at least the *old* TTL so every cache has picked up the short one; **(2)** make the change; **(3)** keep the old endpoint serving for hours — some clients ignore TTLs entirely; **(4)** raise the TTL again once traffic has moved. Skipping step 1 is the classic cause of a day-long partial outage.

> **Warning**
>
> Two client-side traps. Older JVMs cached successful lookups *forever* by default (`networkaddress.cache.ttl`) — always set it explicitly in long-lived services. And connection pools resolve once at creation: a pool holding connections to a decommissioned IP will keep using it long after DNS has changed, so pools need max-lifetime settings too.

<a id="25-4-modern-dns"></a>

### 25.4 DNSSEC, DoT and DoH

Plain DNS is unauthenticated and unencrypted — trivially observable and spoofable. **DNSSEC** signs records so a resolver can verify authenticity (but not privacy). **DoT** (DNS over TLS, port 853) and **DoH** (DNS over HTTPS, port 443) encrypt the query between stub and resolver. DoH is contentious precisely because it hides DNS inside normal web traffic — excellent for privacy, awkward for enterprises that relied on DNS visibility for filtering and monitoring.

<a id="40-http11"></a>

## 40. HTTP/1.1

HTTP is a request/response protocol in plain text: a request line, headers, a blank line, and an optional body. Its simplicity is why it took over everything — you can speak it by hand with `nc`.

> **Interactive animation:** `http-versions` (option=h1) — rendered by the page script in the HTML version.

```text
GET /index.html HTTP/1.1 HTTP/1.1 200 OK
                Host: example.com Content-Type: text/html
                User-Agent: curl/8.4.0 Content-Length: 1256
                Accept: */* Cache-Control: max-age=300
                Connection: keep-alive
                <!doctype html>...
                (blank line ends the headers) (body, exactly 1256 bytes)

```

Two design decisions define it. It is **stateless** — every request stands alone, which is what makes horizontal scaling and caching possible, and why cookies and tokens had to be invented to simulate sessions. And it carries **exactly one request per connection at a time**, which is its central performance flaw.

<a id="26-1-framing-and-keep-alive"></a>

### 26.1 Framing and keep-alive

Since TCP has no message boundaries, HTTP must declare where a body ends: either `Content-Length`, or `Transfer-Encoding: chunked` when the length is not known in advance. Ambiguity between the two is the basis of **request smuggling** attacks, where a proxy and a backend disagree about where one request ends and the next begins.

HTTP/1.1 made connections persistent by default. Pipelining — sending several requests without waiting — was specified but is effectively dead, because responses still had to return in order, so one slow response blocked the rest. Browsers instead open up to **six connections per host**, and every classic optimisation (domain sharding, sprites, bundling, inlining) exists to work around that limit.

<a id="26-2-methods-and-status"></a>

### 26.2 Methods, status codes and retry safety

- **Safe and idempotent**`GET`, `HEAD`, `OPTIONS` change nothing. `PUT` and `DELETE` change something but repeating them is harmless. All are safe to retry automatically.
- **Not idempotent**`POST` and `PATCH`. A retry may create a duplicate — and since the network retries whether you plan for it or not, use an **idempotency key** the server can deduplicate on.
- **Retry on 429, 502, 503, 504** — With exponential backoff *and jitter*. Honour `Retry-After` when present. Without jitter, all your clients retry in lockstep and create a thundering herd.
- **Never retry a 4xx** — The request itself is wrong; repeating it wastes capacity during an incident and hides the real error.

**Speak HTTP by hand, then look at the timings**

```bash
# HTTP/1.1 is simple enough to type. Host: is mandatory - it is how one IP
# serves many sites (and the plaintext ancestor of TLS SNI).
printf 'GET / HTTP/1.1\r\nHost: example.com\r\nConnection: close\r\n\r\n' \
  | nc example.com 80

# headers only, and the negotiated protocol version
curl -sSI --http1.1 https://example.com

# where did the time actually go?
curl -sS -o /dev/null -w \
 'dns %{time_namelookup}  tcp %{time_connect}  tls %{time_appconnect}
ttfb %{time_starttransfer}  total %{time_total}  proto %{http_version}\n' \
 https://example.com
```

```python
import random, time
import requests

session = requests.Session()          # reuse connections - the biggest single win

RETRYABLE = {429, 500, 502, 503, 504}

def get_with_backoff(url: str, attempts: int = 4):
    for attempt in range(attempts):
        response = session.get(url, timeout=(3, 10))   # (connect, read) - always both
        if response.status_code < 400 or response.status_code not in RETRYABLE:
            return response                            # 4xx: do NOT retry, it is our bug

        wait = float(response.headers.get("Retry-After", 0)) or 2 ** attempt
        time.sleep(wait + random.uniform(0, 0.5))      # jitter prevents a thundering herd
    response.raise_for_status()
```

<a id="41-http2"></a>

## 41. HTTP/2

HTTP/2 keeps every semantic of HTTP/1.1 — the same methods, status codes and headers — and replaces the wire format entirely. Text becomes binary frames, and each frame carries a **stream identifier**.

> **Interactive animation:** `http-versions` (option=h2) — rendered by the page script in the HTML version.

- **Multiplexing** — Many concurrent streams on one connection, responses interleaved in any order. One slow API call no longer blocks a small CSS file behind it.
- **HPACK header compression** — A shared dynamic table means repeated cookies and user-agent strings stop being resent — often 90% smaller headers on mobile.
- **Prioritisation and flow control** — Per-stream windows, so a large download cannot starve interactive requests on the same connection.
- **TCP head-of-line blocking** — All streams share one TCP connection, and TCP delivers in order — so one lost packet stalls *every* stream, including the ones whose data already arrived.

> **Warning**
>
> **HTTP/1.1 optimisations become anti-optimisations.** Domain sharding splits the single connection that multiplexing depends on. Giant bundles defeat granular caching. Inlining prevents caching entirely. If you moved to HTTP/2 and performance did not improve, the usual reason is that the old workarounds were left in place.

Server push — the ability to send resources the client had not requested — was the headline feature and has been removed from Chrome and largely abandoned: it usually pushed things the client already had. `103 Early Hints` with `preload` achieves the intent without the waste.

<a id="42-http3"></a>

## 42. HTTP/3 and QUIC

HTTP/3 fixes head-of-line blocking by abandoning TCP. It runs over **QUIC**: a reliable, encrypted, multiplexed transport implemented in *user space* on top of UDP.

> **Interactive animation:** `http-versions` (option=h3) — rendered by the page script in the HTML version.

Why UDP rather than a new protocol number? Because **middleboxes** — NATs, firewalls, load balancers — drop anything that is not TCP or UDP, and would take a decade to update. Building on UDP made QUIC deployable immediately. Putting it in user space means it can be updated with a browser release rather than a kernel release, which is why it has evolved faster in five years than TCP did in twenty.

- **Per-stream loss recovery** — A lost packet stalls only its own stream. This is the fix HTTP/2 could not make.
- **1-RTT handshake, 0-RTT resumption** — Transport and TLS 1.3 handshakes are merged. 0-RTT early data is replayable, so it must be restricted to idempotent requests.
- **Connection migration** — A connection is identified by a connection ID, not the four-tuple — so switching from Wi-Fi to mobile does not break the download.
- **Costs** — Higher per-packet CPU than kernel TCP, UDP sometimes throttled or blocked, and far less operator visibility since almost the entire header is encrypted.

> **Tip**
>
> Deployment is by negotiation, not switchover: a server advertises HTTP/3 with an `Alt-Svc` header (or an HTTPS DNS record), and clients that can use it will, falling back to HTTP/2 when UDP is blocked. Verify with `curl --http3 -sSI`, and confirm the protocol actually used rather than the one offered.

<a id="43-tls"></a>

## 43. TLS and the PKI

TLS provides confidentiality, integrity and **identity**. The third is the one that makes the other two meaningful, and the one most often discarded in a hurry to make an error go away.

> **Interactive animation:** `tls-handshake` — rendered by the page script in the HTML version.

<a id="29-1-what-the-handshake-establishes"></a>

### 29.1 What the handshake establishes

1. **A shared secret**, via ephemeral Diffie-Hellman. Both sides derive the same key without it ever crossing the wire, and it is discarded afterwards — that is **forward secrecy**: capturing today's traffic and stealing the key tomorrow yields nothing.
2. **The server's identity**, via a certificate chaining to a trusted root, plus a signature over the handshake proving possession of the private key.
3. **An agreed cipher suite**, chosen from what both support. TLS 1.3 pruned the list to a handful of modern AEAD ciphers, which removed an entire generation of downgrade attacks.
4. **Transcript integrity**, via the Finished message — tampering anywhere in the handshake causes both sides to compute different MACs and abort.

<a id="29-2-certificates"></a>

### 29.2 Certificates and chains

A certificate binds a public key to a set of names, signed by a certificate authority. Validation checks the name against the **SAN** list (the old Common Name field is ignored by modern clients), the validity dates, the signature chain up to a trusted root, and revocation status.

> **Key idea**
>
> The most common production TLS bug is a **missing intermediate**. Browsers hide it by fetching the missing certificate via the AIA extension; libraries do not, so the same site works in Chrome and fails in your service with "unable to get local issuer certificate". The fix is on the server: serve the leaf plus every intermediate (never the root).

| Error | Real cause | Correct fix |
| --- | --- | --- |
| unable to get local issuer certificate | server omits an intermediate | fix the server's chain file |
| hostname mismatch | name not in the SAN list | reissue with the right names, or connect by the right name |
| certificate has expired | expiry, or a wrong system clock | renew — and check NTP before assuming |
| self-signed certificate in chain | corporate TLS-inspecting proxy | add the corporate root to the trust store, not `verify=False` |
| handshake failure | no shared cipher or version | modernise the older side; do not re-enable TLS 1.0 |

<a id="29-3-mtls-and-termination"></a>

### 29.3 mTLS and termination

**Mutual TLS** makes the client present a certificate too, so both ends are authenticated cryptographically. It is the foundation of service-to-service authentication in a service mesh, where identity comes from a certificate rather than a shared secret in an environment variable.

**Termination** is where TLS ends. If it ends at the load balancer, everything behind is plaintext unless you re-encrypt. That may be an acceptable decision — but make it deliberately, and remember that the padlock in a browser says nothing whatsoever about your internal network.

<a id="44-network-code"></a>

## 44. Writing Network Code

Most networking bugs in application code come from four assumptions that are false on a real network and true on localhost — which is exactly why they survive testing.

- **"One send equals one receive"** — TCP is a byte stream. Always frame your messages with a length prefix or a delimiter, and always loop when reading.
- **"It will either work or fail"** — The third outcome is *hanging forever*. Every network call needs a timeout — connect *and* read, separately.
- **"A retry is harmless"** — Only for idempotent operations. Otherwise you need an idempotency key, because the network retries whether you designed for it or not.
- **"Resolve once at startup"** — Addresses change. Long-lived pools need a maximum connection lifetime so they pick up DNS changes.

> **Key idea**
>
> **Timeout budgets must shrink as you go deeper.** If the user-facing request has a 3 s budget, the service call inside it gets 2 s and the database call inside that gets 1 s. Equal timeouts at every layer guarantee that an outer call times out while inner work continues — burning capacity to produce a result nobody will read.

**A client that survives a real network**

```python
import random, socket, time
import requests
from requests.adapters import HTTPAdapter

def build_session() -> requests.Session:
    session = requests.Session()
    adapter = HTTPAdapter(pool_connections=20, pool_maxsize=100, max_retries=0)
    session.mount("https://", adapter)     # pooling removes handshakes AND TIME_WAIT
    return session

SESSION = build_session()
RETRYABLE = {429, 500, 502, 503, 504}

def call(url: str, *, budget_s: float = 2.0, attempts: int = 3):
    deadline = time.monotonic() + budget_s          # a budget, not a per-try timeout
    last = None
    for attempt in range(attempts):
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            break
        try:
            # (connect timeout, read timeout) - a connect hang and a slow server
            # are different failures and deserve different limits
            response = SESSION.get(url, timeout=(min(1.0, remaining), remaining))
            if response.status_code not in RETRYABLE:
                return response
            last = f"http {response.status_code}"
        except (requests.Timeout, requests.ConnectionError) as exc:
            last = repr(exc)
        time.sleep(min(0.05 * 2 ** attempt, 0.4) + random.uniform(0, 0.05))
    raise TimeoutError(f"budget exhausted: {last}")
```

```javascript
const https = require("https");

// One agent, reused: keeps connections alive so each call skips TCP + TLS setup
const agent = new https.Agent({
    keepAlive: true,
    maxSockets: 100,
    keepAliveMsecs: 30_000,     // must stay BELOW any NAT / load-balancer idle timeout
});

async function call(url, { budgetMs = 2000, attempts = 3 } = {}) {
    const deadline = Date.now() + budgetMs;
    let last;

    for (let attempt = 0; attempt < attempts; attempt++) {
        const remaining = deadline - Date.now();
        if (remaining <= 0) break;

        // AbortController is the only reliable way to bound a fetch in Node
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), remaining);
        try {
            const res = await fetch(url, { agent, signal: controller.signal });
            if (![429, 500, 502, 503, 504].includes(res.status)) return res;
            last = `http ${res.status}`;
        } catch (err) {
            last = err.message;                     // includes aborts and DNS failures
        } finally {
            clearTimeout(timer);
        }
        const backoff = Math.min(50 * 2 ** attempt, 400) + Math.random() * 50;
        await new Promise((r) => setTimeout(r, backoff));
    }
    throw new Error(`budget exhausted: ${last}`);
}
```

<a id="unit-10"></a>

## Unit 10 — Networks in Production & Playbooks

Proxies, CDNs, cloud networks, security and performance debugging, plus the revision material.

<a id="45-proxies"></a>

## 45. Proxies and Load Balancing

A **forward proxy** sits in front of clients (corporate egress filtering, caching). A **reverse proxy** sits in front of servers and is what almost everyone means: TLS termination, load balancing, routing, rate limiting, compression, and a single place to apply policy.

> **Interactive animation:** `load-balancing` (option=rr) — rendered by the page script in the HTML version.

<a id="31-1-l4-versus-l7"></a>

### 31.1 Layer 4 versus layer 7

|   | Layer 4 | Layer 7 |
| --- | --- | --- |
| Decides on | IP addresses and ports | path, headers, cookies, method |
| TLS | passes through untouched | must terminate it to read anything |
| Cost | very low; can be hardware or kernel-bypass | higher — parses every request |
| Can do | any TCP/UDP protocol | retries, rewriting, canaries, per-route limits |
| Typical | NLB, IPVS, HAProxy in TCP mode | ALB, nginx, Envoy, Traefik |

<a id="31-2-algorithms-and-health"></a>

### 31.2 Algorithms and health checking

Choose by **how variable request cost is**. Uniform work → round robin. Variable work → least connections, so slow backends stop attracting more. Cache locality or sticky sessions → consistent hashing, which moves only the affected keys when a backend leaves, instead of reshuffling everything as `hash % n` would.

But the feature that actually keeps you online is **health checking**. Two rules: check something meaningful (an endpoint that touches the dependencies you need, not just an open port), and **never let the health check cascade** — if the shared database hiccups and every backend fails its check simultaneously, the load balancer removes the entire fleet and turns a slow minute into a total outage.

> **Warning**
>
> Size for failure: **when one of three backends dies, the survivors each take 50% more load**. A pool running at 70% utilisation has no headroom for a single failure, so the removal of one node cascades into the removal of the rest. This is the single most common shape of a self-inflicted outage.

> **Tip**
>
> Behind any proxy your application sees the *proxy's* address. The client's real IP arrives in `X-Forwarded-For` or the `Forwarded` header — and you must only trust it when it comes from your own proxies, otherwise anyone can forge their apparent origin and bypass IP-based rate limits or allow-lists.

<a id="46-cdns"></a>

## 46. CDNs and Anycast

A CDN's real product is not bandwidth — it is the **elimination of distance**, and with it the round trips that dominate page load time.

> **Interactive animation:** `cdn` — rendered by the page script in the HTML version.

Users are steered to a nearby edge by **anycast** (the same IP address announced from many locations, with BGP delivering each user to the topologically nearest one) or by geo-aware DNS. Anycast is elegant for stateless UDP and short connections; for long TCP connections it depends on routing stability, since a mid-connection route change would land packets at a different machine.

- **Latency** — TCP and TLS handshakes complete metres away instead of continents away. This benefits even uncacheable, personalised responses.
- **Origin offload** — A 95% hit ratio means 20× fewer requests reach your servers — and absorbs traffic spikes you could never provision for.
- **Attack absorption** — A large distributed edge is the practical defence against volumetric DDoS.
- **Invalidation and correctness** — Purges take time to reach every edge; a wrong `Vary` header or a cached `Set-Cookie` can serve one user's data to another.

> **Key idea**
>
> **Content hashing beats invalidation.** Name assets `app.9f2a1c.js` and serve them with `Cache-Control: public, max-age=31536000, immutable`. A deploy is then a new URL, old objects can be cached forever, and no purge is ever required. Reserve short TTLs for the HTML that references them.

<a id="47-cloud-networking"></a>

## 47. Cloud Networking

Cloud networking is the same set of concepts with new names and one important difference: everything is an API call, and almost everything is **deny by default**.

| Cloud concept | Is really | Watch out for |
| --- | --- | --- |
| VPC | a private address space you own | CIDR cannot be shrunk; overlapping ranges block peering forever |
| Subnet | a per-AZ slice of the VPC | Cannot be resized; the provider reserves ~5 addresses in each |
| Route table | a routing table | "Public subnet" simply means it has a route to the internet gateway |
| Security group | a stateful per-instance firewall | Stateful: allow inbound and the reply is automatically permitted |
| Network ACL | a stateless per-subnet filter | **Stateless**: you must also allow the ephemeral return ports |
| NAT gateway | source NAT for private subnets | Per-destination port limits; and you pay per GB processed |
| VPC endpoint / PrivateLink | a private path to a managed service | Bypasses NAT entirely — cheaper and removes a shared bottleneck |
| Peering / Transit Gateway | routing between VPCs | Peering is not transitive; overlapping CIDRs cannot be peered |

> **Key idea**
>
> The stateful/stateless distinction causes more cloud debugging time than anything else. **Security groups are stateful** — allow inbound 443 and responses flow back automatically. **Network ACLs are stateless** — allow inbound 443 and the reply from an ephemeral port is still blocked unless you allow 1024–65535 outbound. A connection that establishes but returns nothing is very often exactly this.

> **Tip**
>
> Cloud connectivity debugging ladder: is there a **route** to the destination? Does the **security group** allow it in *and* the source group allow it out? Does the **NACL** allow both directions including return ports? Is the instance in a subnet with an internet or NAT route at all? Managed tools (VPC Reachability Analyzer, flow logs) answer all four faster than any packet capture.

Container networking adds one more layer: each pod gets its own address, a `Service` is a virtual IP implemented with iptables or IPVS rules (this is destination NAT), and cluster DNS resolves service names. When a pod cannot reach a service, the ladder is the same one — DNS, then routing, then the network policy that is quietly denying the traffic.

<a id="48-security"></a>

## 48. Network Security

Every protocol so far was designed for a network of trusted academics. Security has been retrofitted, which is why the assumption to work from is: **the network is hostile, so authenticate and encrypt at the application layer**.

| Attack | Exploits | Defence |
| --- | --- | --- |
| ARP spoofing | ARP has no authentication | Dynamic ARP inspection; TLS everywhere |
| DNS cache poisoning | UDP is trivially forged | Source-port randomisation, DNSSEC, DoT/DoH |
| SYN flood | half-open connections consume state | SYN cookies (state-free handshakes) |
| Amplification DDoS | UDP services reply larger than the query | Ingress filtering (BCP 38); do not expose open resolvers |
| BGP hijack | announcements are believed | RPKI origin validation, prefix filters |
| TLS stripping | the first request is plaintext | HSTS, and preload lists |
| Request smuggling | proxy and backend disagree on framing | Reject ambiguous length/chunked combinations |
| SSRF | the server will fetch any URL you give it | Allow-list destinations; block link-local metadata addresses |

> **Warning**
>
> **Firewalls: drop versus reject.** A rejected packet produces an immediate "connection refused"; a dropped packet produces a timeout. Dropping hides the service from scanners but makes every client wait out its full timeout — including your own health checks. Choose deliberately, and remember the diagnostic value: *refused means something answered, timeout means silence*.

The direction of travel is **zero trust**: stop treating "inside the network" as an authorisation decision. Authenticate every request with mTLS or a signed token, authorise per identity rather than per subnet, and encrypt internal traffic. Network position becomes one signal among several rather than the whole security model.

<a id="49-performance-debugging"></a>

## 49. Performance Debugging Playbook

Start by locating the time. Every request is DNS + connect + TLS + server + transfer, and the answer is usually obvious once those five numbers are separated.

> **Interactive animation:** `packet-journey` — rendered by the page script in the HTML version.

**The ladder, in order**

```bash
# 1. split the request into phases - do this FIRST, it usually ends the search
curl -sS -o /dev/null -w \
 'dns %{time_namelookup}  tcp %{time_connect}  tls %{time_appconnect}
ttfb %{time_starttransfer}  total %{time_total}\n' https://api.example.com/health

# 2. is the path lossy? only loss that persists to the FINAL hop counts
mtr -rwc 100 api.example.com

# 3. is TCP struggling? retransmissions, rtt variance, cwnd
ss -ti state established '( dport = :443 )'
nstat -az | grep -E 'TcpRetransSegs|TcpExtTCPLostRetransmit|ListenOverflows'

# 4. is the server even accepting? Recv-Q on a LISTEN socket = unaccepted backlog
ss -lnt

# 5. interface-level errors: drops and overruns mean the NIC or queue is the problem
ip -s link show eth0

# 6. when nothing else agrees, look at the wire
sudo tcpdump -ni any -c 200 'host api.example.com and port 443'
```

```python
import socket, ssl, statistics, time

def phase_timings(host: str, port: int = 443, samples: int = 5) -> dict:
    """Measure each phase separately - an average hides the phase that matters."""
    results = {"dns": [], "tcp": [], "tls": [], "ttfb": []}

    for _ in range(samples):
        t0 = time.perf_counter()
        addr = socket.getaddrinfo(host, port, proto=socket.IPPROTO_TCP)[0][4]
        t1 = time.perf_counter()

        sock = socket.create_connection(addr, timeout=5)
        t2 = time.perf_counter()

        tls = ssl.create_default_context().wrap_socket(sock, server_hostname=host)
        t3 = time.perf_counter()

        tls.sendall(f"GET / HTTP/1.1\r\nHost: {host}\r\nConnection: close\r\n\r\n".encode())
        tls.recv(1)
        t4 = time.perf_counter()
        tls.close()

        for key, value in zip(results, (t1 - t0, t2 - t1, t3 - t2, t4 - t3)):
            results[key].append(value * 1000)

    return {k: round(statistics.median(v), 1) for k, v in results.items()}

print(phase_timings("example.com"))   # {'dns': 21.4, 'tcp': 84.2, 'tls': 91.7, 'ttfb': 88.9}
# tcp ~= tls ~= ttfb ~= one RTT each -> this is a DISTANCE problem, not a server problem
```

> **Key idea**
>
> Read the phase numbers as a shape, not as values. **DNS large** → resolver, not your service. **TCP ≈ TLS ≈ TTFB ≈ one RTT each** → you are paying for distance; add a CDN or reuse connections. **TTFB large, everything else small** → it really is your application. **Total large but TTFB small** → transfer, so look at response size, slow start and window.

<a id="50-cheat-sheet"></a>

## 50. Cheat Sheet

| Number | Value | Why it matters |
| --- | --- | --- |
| Speed in fibre | ~200 km/ms | The floor on any latency budget |
| Ethernet MTU | 1500 B (TCP MSS 1460) | Tunnels reduce it; ICMP must not be blocked |
| Header overhead | 54 B (Eth+IP+TCP) | Why small packets are inefficient |
| Initial cwnd | 10 segments ≈ 14 KB | First response under 14 KB arrives in one RTT |
| Ephemeral ports | ~28,000 | Client-side connection limit per destination |
| TIME_WAIT | ~60 s | Held by whoever closes first |
| Minimum RTO | 200 ms (Linux) | The p99 spike you keep seeing |
| Delayed ACK | up to 40 ms | The Nagle interaction stall |
| Cloud NAT idle timeout | ~350 s | Set keep-alives below it |
| TLS 1.3 handshake | 1 RTT (0 resumed) | TLS 1.2 costs 2 |

**Commands worth memorising**

```bash
ip -brief addr ; ip route ; ip neigh          # my address, my routes, my neighbours
ip route get 1.1.1.1                          # which route actually wins?
ss -tulpn                                     # what is listening, and as which process
ss -ti state established                      # per-connection rtt, cwnd, retransmits
dig +short example.com ; dig +trace example.com
curl -sS -o /dev/null -w '%{time_connect} %{time_appconnect} %{time_total}\n' URL
nc -vz host 443                               # refused (RST) vs timeout (dropped)
mtr -rwc 50 host                              # sustained loss to the FINAL hop only
ping -M do -s 1472 host                       # path MTU probe
sudo tcpdump -ni any 'host X and port 443'    # the ground truth
openssl s_client -connect host:443 -servername host   # certificate chain as served
```

<a id="51-pattern-playbook"></a>

## 51. Pattern-Recognition Playbook

| Symptom | Almost always | Confirm with |
| --- | --- | --- |
| Connection refused, instantly | Nothing listening, or bound to 127.0.0.1 | `ss -tulpn` on the target |
| Connection timed out | Packets dropped — firewall, security group, wrong route | `tcpdump` at both ends: did it arrive? |
| Works by IP, fails by name | DNS only | `dig` authoritative vs resolver |
| Handshake fine, big responses hang | MTU black hole (tunnel + ICMP blocked) | `ping -M do -s ...` |
| p99 = 200 ms / 1 s / 3 s exactly | TCP retransmission timeout and backoff | `ss -ti` retrans counters |
| Exactly 40 ms stalls | Nagle + delayed ACK | Two writes per message in the code |
| Throughput capped, link idle | Window < bandwidth-delay product | Compute BDP; check window scaling |
| Idle connections die overnight | NAT or load-balancer idle timeout | Enable keep-alives below the timeout |
| "Cannot assign requested address" | Ephemeral port exhaustion from churn | `ss -tan \| grep -c TIME-WAIT` |
| Random resets under load | Accept queue overflow | `ss -lnt`, `ListenOverflows` |
| Cert works in browser, fails in code | Missing intermediate in the served chain | `openssl s_client -showcerts` |
| Establishes but no data returns | Stateless NACL blocking the return ports | Check ephemeral range outbound |
| Fast download destroys call quality | Bufferbloat on the uplink | Latency under load; fq_codel |
| Slow only for one region | Distance / no local edge | Phase timings from that region |

<a id="52-where-to-go-next"></a>

## 52. Where to Go Next

Reading about networks does not build the intuition; watching your own packets does. In rough order of value:

1. **Capture a page load.** Run Wireshark, load a site, and find the DNS query, the TCP handshake, the TLS handshake and the first HTTP request. Twenty minutes here is worth a chapter.
2. **Break something on purpose.** Use `tc netem` to add 100 ms of delay and 1% loss to your loopback, then watch how your application behaves. Almost every timeout bug you will ever hit is reproducible this way.
3. **Subnet on paper.** Plan a three-AZ VPC without a calculator, then check it with the `ipaddress` module. Do it until the /24-to-/30 ladder is automatic.
4. **Write a length-prefixed protocol** over raw TCP, and make it survive partial reads, a peer that disappears, and a message that arrives in three chunks.
5. **Measure the bandwidth-delay product** of a real path with `iperf3`, then change the window and predict the result before you measure it.
6. **Read one production incident report** that involved DNS, BGP or MTU. The public post-mortems from large providers are the best networking case studies available.

> **Interview**
>
> **If you remember five things:** layering means the outermost header is local and the innermost is end to end; longest prefix match decides every route; a connection is state in two kernels identified by a four-tuple; throughput is window ÷ RTT while latency is round trips × distance; and when it breaks, debug bottom up — refused and timed out are different bugs.

### Further reading and resources

1. [Networking Courses Catalog](networking-courses.html) — return to the Networking topic hub.
2. [Operating Systems Course](../os/os-course.html) — sockets, interrupts, epoll and the kernel side of everything on this page.
3. *Beej's Guide to Network Programming* — still the clearest free introduction to BSD sockets ever written.
4. *High Performance Browser Networking* by Ilya Grigorik — free online, and the best single explanation of why latency beats bandwidth.
5. Wireshark & the IETF RFCs (RFC 9293 for TCP, RFC 9110/9113/9114 for HTTP, RFC 8446 for TLS 1.3) — the ground truth when documentation disagrees.

---

TechToday Study Library — Computer Networking
