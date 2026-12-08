<!--
Source: aws-course.html
Title: AWS Course | TechToday
Description: A complete visual course in Amazon Web Services from Basic foundations (Regions, IAM, CLI/SDKs, VPC, S3, Compute, Databases, Messaging, Observability, IaC) to Advanced internals (Organizations & RCPs, IAM evaluation, networking, Aurora, DynamoDB, Lambda, ECS/EKS, Amazon Bedrock GenAI, Multi-Region DR, and FinOps).
Theme-color: #0b0d10
Stylesheets: aws-study.css, ../../site-header.css
Scripts: aws-study.js
-->

Navigation: [TechToday](../../index.html) · [← AWS Courses](aws-courses.html)

<a id="aws-course"></a>

# Amazon Web Services

Start with **Basic** to master the fifteen everyday building blocks that carry 90% of real AWS work, then move into **Advanced** for internals, edge cases, multi-account governance, networking, databases, serverless, generative AI on Bedrock, and multi-Region disaster recovery. Every non-obvious mechanism is an interactive animation — press **Play** and step through it at your own pace.

> **Key idea**
>
> Four ideas carry almost all of AWS. **Everything is an API call** — the console is just a client, and so is Terraform. **Every API call is authorised the same way**, by the IAM evaluation engine. **Everything fails**, so capacity is spread across Availability Zones (and Regions when RPO/RTO demand it). And **you pay for what is running, not what is used** — which is why an idle NAT Gateway costs more than a busy Lambda function.

<a id="table-of-contents"></a>

## Table of Contents

**Basic**

1. [Regions, Availability Zones & the Shape of AWS](#1-regions-and-azs)
2. [IAM — Who Can Do What](#2-iam)
3. [Talking to AWS — CLI, SDKs & Credentials](#3-clients-and-credentials)
4. [The VPC — Where Your Resources Live](#4-vpc)
5. [What You Are Actually Paying For](#5-cost)
6. [S3 — The Default Place to Put Things](#6-s3)
7. [Compute — Lambda, Containers & EC2](#7-compute)
8. [Databases — Choosing and Not Regretting It](#8-databases)
9. [Getting Traffic In — ALB, Route 53 & CloudFront](#9-traffic)
10. [Decoupling — SQS, SNS & EventBridge](#10-messaging)
11. [Observability — Knowing Before Your Users Do](#11-observability)
12. [Security Beyond IAM — KMS, Secrets & Blast Radius](#12-security)
13. [Infrastructure as Code & Deployment](#13-iac)
14. [Building Things That Survive](#14-resilience)
15. [Basic Recap — The Whole Thing on One Page](#15-basic-recap)

**Advanced**

16. [Global Infrastructure in Depth — Edge, Local Zones & Outposts](#16-global-infrastructure)
17. [Accounts, Organizations & Landing Zones](#17-accounts-and-organizations)
18. [IAM Policies & the Evaluation Engine](#18-iam-policies)
19. [IAM Roles, Federation & Identity Center](#19-iam-roles)
20. [VPC Fundamentals — CIDR, Subnets & Route Tables](#20-vpc-fundamentals)
21. [VPC Connectivity — Gateways, NAT & PrivateLink](#21-vpc-connectivity)
22. [Firewalls — Security Groups & Network ACLs](#22-firewalls)
23. [Connecting Networks — Peering, Transit Gateway, VPN & Direct Connect](#23-connecting-networks)
24. [EC2 — Instances, EBS, Instance Store & Purchase Options](#24-ec2)
25. [Auto Scaling & Launch Templates](#25-auto-scaling)
26. [Elastic Load Balancing — ALB, NLB & GWLB](#26-load-balancing)
27. [Amazon S3 in Depth — Consistency, Multipart & Performance](#27-s3-in-depth)
28. [S3 Security, Versioning, Lifecycle & Replication](#28-s3-data-management)
29. [File Storage — EFS, FSx & Storage Gateway](#29-file-storage)
30. [RDS & Aurora Internals](#30-rds-aurora)
31. [DynamoDB — Single-Table Modelling, Capacity & Indexes](#31-dynamodb)
32. [Caching — ElastiCache & DAX](#32-caching)
33. [Lambda in Depth — Execution Model, Concurrency & SnapStart](#33-lambda)
34. [API Gateway — REST vs HTTP APIs, Auth & Throttling](#34-api-gateway)
35. [Containers — ECR, ECS, Fargate & EKS](#35-containers)
36. [Step Functions & Workflow Orchestration](#36-step-functions)
37. [Messaging Internals — SQS, SNS & EventBridge](#37-messaging)
38. [Streaming — Kinesis, Firehose & MSK](#38-streaming)
39. [Analytics — Athena, Glue, Redshift & OpenSearch](#39-analytics)
40. [Generative AI on AWS — Amazon Bedrock & SageMaker](#40-bedrock-genai)
41. [Route 53 & DNS Routing](#41-route53)
42. [CloudFront & Edge Compute](#42-cloudfront)
43. [Multi-Region Architectures & Disaster Recovery](#43-multi-region-dr)
44. [Observability at Scale — CloudWatch, X-Ray & CloudTrail](#44-observability)
45. [Security Services — KMS, Secrets Manager, GuardDuty & WAF](#45-security-services)
46. [Infrastructure as Code — CloudFormation, CDK & Terraform](#46-iac)
47. [CI/CD on AWS — CodePipeline, CodeBuild & Deployment Safety](#47-cicd)
48. [Cost Management & FinOps Optimisation](#48-cost)
49. [The Well-Architected Framework](#49-well-architected)
50. [Cheat Sheet](#50-cheat-sheet)
51. [Pattern-Recognition Playbook](#51-playbook)
52. [Where to Go Next](#52-where-to-go-next)

---

<a id="basic"></a>

## Basic

The fundamentals and everyday AWS building blocks — what a practitioner touches every week. A reader who stops after Basic can design, deploy, secure, and debug real production workloads on AWS.

<a id="unit-1"></a>

## Unit 1 — Foundations

The ground rules every AWS resource lives under: where it runs, who can touch it, how you talk to it, how it is networked, and what it costs.

<a id="1-regions-and-azs"></a>

## 1. Regions, Availability Zones & the Shape of AWS

> **In plain words**
>
> **In plain English**
>
> AWS is data centres all over the world, rented by the hour. A **Region** is the city you choose to run in (Mumbai, Virginia, Frankfurt). An **Availability Zone** is one of several separate buildings inside that city, each with its own power and network. Running in one building is risky; running in two or three is the normal way to stay up when one has a bad day.

- **Regions** `36+`
- **AZs per Region** `3+`
- **Inter-AZ latency** `< 2 ms`
- **Cross-AZ data** `$0.01/GB each way`

AWS is not one computer somewhere. It is a hierarchy: **Regions** are geographic areas (`us-east-1`, `eu-west-1`, `ap-south-1`), each containing several **Availability Zones**, each of which is one or more physically separate datacentres. Regions are isolated from each other by design — separate API endpoints, separate control planes, separate copies of your data. Nothing replicates across a Region boundary unless you deliberately set it up, and that isolation is a feature: it is what stops a bad day in Virginia from being a bad day everywhere.

> **Analogy** 🏢
>
> **Picture it — a company with offices in several cities**
>
> A **Region** is a city. Each city has several **office buildings** a few kilometres apart — those are the Availability Zones. The buildings have separate power supplies and separate flood risk, but a dedicated fibre link between them, so staff in different buildings can work on the same document in real time. If a building loses power, work continues in the other two. If the whole city floods, that is a different kind of event and you need an office in another city — which costs a great deal more to keep staffed, which is exactly why multi-Region is a decision and multi-AZ is a default.

> **Interactive animation:** `regions-az` — rendered by the page script in the HTML version.

- **Strength — independent failure is engineered, not hoped for** AZs are far enough apart to fail separately and close enough to replicate synchronously. That combination is difficult and expensive to build yourself, and it is why "spread across three AZs" is a checkbox on AWS and a project on-premises.
- **Weakness — the boundaries are invisible until they bill you** Traffic between AZs costs a cent per gigabyte in each direction. A chatty microservice mesh spread evenly across three AZs can spend more on cross-AZ transfer than on the instances doing the work, and nothing in the console warns you.

**Interview question**

*Your application runs on three EC2 instances behind a load balancer, all in `us-east-1a`. Someone asks you to "make it highly available". What do you change, and what does it cost?*

The instructive part of this question is that the answer is not "add more instances" — you already have three. The answer is that all three share a single failure domain, so three instances give you exactly the availability of one datacentre. You move them to `1a`, `1b` and `1c`, enable the load balancer in all three subnets, and make sure the Auto Scaling group is set to balance across them. The cost is cross-AZ traffic between the load balancer and the targets, plus any chatter between your own instances — usually small, but worth measuring before you spread a database tier the same way.

**Where am I running? — list your AZs and check the spread**

```bash
# which AZs exist in this Region, and are any constrained?
aws ec2 describe-availability-zones \
  --query 'AvailabilityZones[].{AZ:ZoneName,State:State,ID:ZoneId}' \
  --output table
# ------------------------------------------------
# |           DescribeAvailabilityZones          |
# +------------+-----------+---------------------+
# |     AZ     |    ID     |        State        |
# +------------+-----------+---------------------+
# | us-east-1a | use1-az4  | available           |
# | us-east-1b | use1-az6  | available           |
# | us-east-1c | use1-az1  | available           |
# +------------+-----------+---------------------+

# how are my running instances actually spread?
aws ec2 describe-instances \
  --filters Name=instance-state-name,Values=running \
  --query 'Reservations[].Instances[].Placement.AvailabilityZone' \
  --output text | tr '\t' '\n' | sort | uniq -c
#    3 us-east-1a
```

```python
import boto3
from collections import Counter

ec2 = boto3.client("ec2", region_name="us-east-1")

# AZ names are per-account aliases; ZoneId is the stable physical identifier.
# Two accounts' "us-east-1a" are usually different datacentres.
for az in ec2.describe_availability_zones()["AvailabilityZones"]:
    print(az["ZoneName"], az["ZoneId"], az["State"])
# us-east-1a use1-az4 available
# us-east-1b use1-az6 available
# us-east-1c use1-az1 available

spread = Counter()
for page in ec2.get_paginator("describe_instances").paginate(
    Filters=[{"Name": "instance-state-name", "Values": ["running"]}]
):
    for res in page["Reservations"]:
        for inst in res["Instances"]:
            spread[inst["Placement"]["AvailabilityZone"]] += 1

print(spread)          # Counter({'us-east-1a': 3}) is the finding
```

> **Warning**
>
> **The AZ name is a lie, and knowing that will save you an argument.** `us-east-1a` in your account and `us-east-1a` in a colleague's account are almost certainly different physical datacentres — AWS randomises the mapping per account so that everyone does not pile into "the first one". The stable identifier is the **AZ ID** (`use1-az4`). If you are coordinating placement across accounts — for a shared VPC, or to keep a workload in the same physical AZ as its data — use the AZ ID, never the name.

> **Tip**
>
> Three edge concepts sit outside this hierarchy and are worth recognising by name. **Local Zones** put compute in a metro area far from the parent Region for single-digit latency. **Wavelength Zones** do the same inside telco 5G networks. **Edge locations** (600+ of them) are not for your code at all — they run CloudFront and Route 53. If a question mentions "closer to the user", the answer is usually an edge location, not a new Region.

<a id="2-iam"></a>

## 2. IAM — Who Can Do What

> **In plain words**
>
> **In plain English**
>
> IAM is the doorkeeper for everything on AWS. Every click, script, and service-to-service call is checked against written rules before it is allowed. Nothing is permitted until a rule says it is, and a single "no" beats every "yes". Most AWS problems that look mysterious are really an IAM rule you have not read yet.

- **Default** `deny`
- **Explicit deny** `always wins`
- **Role session** `15 min – 12 h`
- **Cost** `free`

Every single thing that happens on AWS is an API call, and every API call passes through IAM. That is worth sitting with for a moment: clicking a button in the console, running `terraform apply`, a Lambda function reading from DynamoDB, one service calling another — all of them are signed requests evaluated by the same engine against the same rules. There is no side door. Which means that once you understand how IAM reaches a decision, you can debug *any* permission problem on AWS with the same procedure.

> **Analogy** 🛂
>
> **Picture it — a building with several security desks in a row**
>
> You walk toward a meeting room. At the first desk they check who you are. At the second, a supervisor checks a list of people banned from the building today — and if you are on it, nothing else matters, you are out, even if you are the CEO. At the third desk they check whether your *company* is permitted in this building at all. At the fourth, whether the room's own booking sheet lists you. At the fifth, whether your badge grants that floor. At the sixth, whether your contract caps what your badge may ever open. Only after all six do you get in — and if *nobody* ever put you on a list, you are turned away by default, politely, with no explanation. That is IAM, exactly, in that order.

> **Interactive animation:** `iam-evaluation` — rendered by the page script in the HTML version.

A policy is JSON, and it has four parts worth knowing by sight: the `Effect` (`Allow` or `Deny`), the `Action` (which API calls), the `Resource` (which ARNs), and an optional `Condition` (under what circumstances). The `Condition` block is where policies stop being crude on/off switches and start being useful — require MFA, require a specific VPC endpoint, require the request to come from a particular Region.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadTheReportsPrefixOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::acme-reports/2026/*",
      "Condition": {
        "Bool": { "aws:SecureTransport": "true" },
        "StringEquals": { "aws:PrincipalTag/team": "analytics" }
      }
    },
    {
      "Sid": "ListingNeedsTheBucketArnNotTheObjectArn",
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": "arn:aws:s3:::acme-reports",
      "Condition": { "StringLike": { "s3:prefix": "2026/*" } }
    }
  ]
}
```

The second half of IAM is **roles**, and roles are the part that separates people who are comfortable on AWS from people who are not. A role is a set of permissions with no permanent credentials attached. You do not log in as a role; you *assume* it, and STS hands you credentials that expire. Every runtime on AWS has a way to receive a role automatically, which means that in a well-built account there is no long-lived access key anywhere at all.

> **Interactive animation:** `assume-role` — rendered by the page script in the HTML version.

- **Strength — temporary by construction** A leaked role session is worth an hour. A leaked IAM user access key is worth however long it takes someone to notice, which historically is measured in months. Roles turn the worst-case credential leak from a catastrophe into an incident.
- **Weakness — the error messages are deliberately vague** `AccessDenied` rarely tells you which of the six gates rejected you, because saying so would leak information to an attacker. You need the procedure below rather than intuition.

**Interview question**

*A Lambda function gets `AccessDenied` writing to an S3 bucket. You attach `AdministratorAccess` to its execution role and it *still* fails. What is going on, and how do you find out?*

This is the one scenario that tells you an explicit `Deny` is involved, because adding permissions cannot defeat a Deny — the deny sweep happens before any Allow is read. There are only four places it can come from: a service control policy on the account's OU, the bucket's own resource policy, a permissions boundary on the role, or a VPC endpoint policy if the traffic goes through one. Check them in that order. In practice the two most common culprits are an SCP restricting Regions or unencrypted writes, and a bucket policy that denies anything not arriving through a specific VPC endpoint. The fastest tool is the IAM policy simulator, which will name the statement that produced the decision.

**Debugging a denial — simulate, then read the actual identity**

```bash
# 1. who does AWS think I am right now?
aws sts get-caller-identity

# 2. simulate the exact call - this names the deciding statement
aws iam simulate-principal-policy \
  --policy-source-arn arn:aws:iam::123456789012:role/report-writer \
  --action-names s3:PutObject \
  --resource-arns 'arn:aws:s3:::acme-reports/2026/q1.csv'

# 3. if that says allowed but reality says denied, look outward
aws s3api get-bucket-policy --bucket acme-reports
aws organizations list-policies-for-target --target-id ou-ab12-cdef3456 \
  --filter SERVICE_CONTROL_POLICY
```

```python
import boto3

sts = boto3.client("sts")
print(sts.get_caller_identity())     # Arn tells you the assumed-role session

iam = boto3.client("iam")
result = iam.simulate_principal_policy(
    PolicySourceArn="arn:aws:iam::123456789012:role/report-writer",
    ActionNames=["s3:PutObject"],
    ResourceArns=["arn:aws:s3:::acme-reports/2026/q1.csv"],
)
for r in result["EvaluationResults"]:
    print(r["EvalActionName"], r["EvalDecision"])
    # "explicitDeny" here means stop looking at identity policies
    for stmt in r.get("MatchedStatements", []):
        print("   matched:", stmt["SourcePolicyId"], stmt["SourcePolicyType"])
# s3:GetObject -> explicitDeny
#    matched: deny-unencrypted-bucket resource
```

> **Key idea**
>
> **The rules, compressed.** Deny by default. One explicit `Deny` anywhere beats every `Allow`. Identity policies say what a principal may do; resource policies say who may touch a resource, and are the only way to grant cross-account access directly. SCPs and permissions boundaries only ever *subtract*. And the effective permission is the intersection of all of them — never the union.

> **Warning**
>
> **The habits that matter more than the theory.** Never create an IAM user with an access key unless you have exhausted every alternative — use IAM Identity Center for humans, instance profiles and execution roles for workloads, and OIDC federation for CI. Turn on MFA for the root user, put its credentials in a safe, and never use it again. And grant permissions with `Resource` ARNs rather than `"*"`: the difference between `s3:GetObject` on one prefix and `s3:*` on everything is the difference between an incident and a breach.

<a id="3-clients-and-credentials"></a>

## 3. Talking to AWS — CLI, SDKs & Credentials

> **In plain words**
>
> **In plain English**
>
> When you run an AWS command, something has to decide *which* credentials to use. Every SDK looks in the same places in the same fixed order: environment variables first, then your config file, then the role attached to the machine. This one list explains nearly every "it works on my laptop but not on the server" mystery.

Every SDK resolves credentials through the same ordered **default credential provider chain**. Knowing the order explains most "it works on my machine" problems, because the first source that yields credentials wins and the later ones are never consulted.

1. Explicit parameters passed to the client constructor in code
2. Environment variables — `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_SESSION_TOKEN`
3. The shared config and credentials files (`~/.aws/config`, `~/.aws/credentials`), selected by `AWS_PROFILE`
4. SSO cached credentials, or a `credential_process` command
5. Web identity token (`AWS_WEB_IDENTITY_TOKEN_FILE`) — this is how EKS IRSA and GitHub Actions work
6. ECS or EKS container credentials, via `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI`
7. EC2 instance metadata (IMDSv2)

> **Warning**
>
> **A stale `AWS_ACCESS_KEY_ID` in your shell profile beats everything below it.** That is the whole explanation for "my SSO login succeeded but the CLI still uses the old account". `aws sts get-caller-identity` is the first command to run for any unexplained permission behaviour, and `env | grep AWS_` is the second.

<a id="3-1-sdk-behaviour"></a>

### 3.1 SDK behaviour worth configuring

**Clients are expensive to build and cheap to reuse**

```python
import boto3
from botocore.config import Config

# One client, module scope, reused for the process lifetime.
# Creating a client per request is the most common boto3 performance bug:
# it re-resolves credentials and re-parses the service model each time.
cfg = Config(
    region_name="eu-west-1",
    retries={"max_attempts": 5, "mode": "adaptive"},  # backoff + client-side rate limiting
    connect_timeout=3,
    read_timeout=10,
    max_pool_connections=50,      # raise for concurrent workloads
    user_agent_extra="acme-api/1.4.2",
)
s3 = boto3.client("s3", config=cfg)

# Paginators, not manual NextToken loops. Every List* API is paginated,
# and code that ignores that silently processes only the first page.
for page in s3.get_paginator("list_objects_v2").paginate(
    Bucket="acme-reports", Prefix="2026/"
):
    for obj in page.get("Contents", []):
        print(obj["Key"], obj["Size"])
# 2026/q1.csv 48291
# 2026/q2.csv 51044

# Waiters, not sleep loops
s3.get_waiter("object_exists").wait(Bucket="acme-reports", Key="2026/q1.csv")
```

```javascript
import { S3Client, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { paginateListObjectsV2 } from "@aws-sdk/client-s3";

// v3 is modular: import only the commands you use, so the bundle stays small.
const s3 = new S3Client({
  region: "eu-west-1",
  maxAttempts: 5,
  requestHandler: { connectionTimeout: 3000, requestTimeout: 10000 },
});

for await (const page of paginateListObjectsV2(
  { client: s3 },
  { Bucket: "acme-reports", Prefix: "2026/" }
)) {
  for (const obj of page.Contents ?? []) console.log(obj.Key, obj.Size);
  // 2026/q1.csv 48291
  // 2026/q2.csv 51044
}
```

```bash
# --query is JMESPath and runs client-side; --filters runs server-side.
# For large result sets, filter on the server or you pay to transfer it all.
aws ec2 describe-instances \
  --filters Name=tag:env,Values=prod Name=instance-state-name,Values=running \
  --query 'Reservations[].Instances[].{Id:InstanceId,Type:InstanceType,AZ:Placement.AvailabilityZone}' \
  --output table

# assume a role for a single command without touching your profile
eval $(aws sts assume-role --role-arn arn:aws:iam::123456789012:role/read-only \
  --role-session-name debug --query 'Credentials' --output json | \
  jq -r '"export AWS_ACCESS_KEY_ID=\(.AccessKeyId)
          export AWS_SECRET_ACCESS_KEY=\(.SecretAccessKey)
          export AWS_SESSION_TOKEN=\(.SessionToken)"')

# or, far better, define it once in ~/.aws/config and let the CLI do it:
# [profile prod-ro]
# role_arn = arn:aws:iam::123456789012:role/read-only
# source_profile = default
# duration_seconds = 3600
```

> **Tip**
>
> Three CLI habits worth forming. Use `--dry-run` on EC2 mutations to check permissions without acting. Use `--no-cli-pager` (or set `AWS_PAGER=""`) so output pipes cleanly in scripts. And prefer `--filters` over `--query` when both can express what you want, because filters are applied by the service and queries are applied after everything has been transferred to you.

<a id="3-2-retries"></a>

### 3.2 Retries, and the storm they can cause

Every SDK retries automatically, and the algorithm it uses is worth understanding because you will need to reimplement it for calls between *your own* services, where nobody has configured it for you. Run all three variants below.

> **Interactive animation:** `retry-backoff` — rendered by the page script in the HTML version.

boto3 offers three retry modes. `legacy` is the old default with few attempts; `standard` uses exponential backoff with full jitter and a consistent set of retryable error codes across services; `adaptive` adds a client-side rate limiter that slows the whole client down when it observes throttling, which is the right choice for bulk workloads that would otherwise keep a service saturated. The JavaScript SDK v3 uses the standard strategy by default and exposes `maxAttempts` and a `retryStrategy`.

Two rules cover the rest. **Classify before retrying:** throttling, 5xx, connection resets and timeouts are retryable; `AccessDenied`, `ValidationException`, `404` and conditional-check failures never are, and retrying them just burns your budget. **Retry at one layer only**, with a total time budget — three retries at each of five layers is 243 requests arriving at the service that is already struggling.

<a id="4-vpc"></a>

## 4. The VPC — Where Your Resources Live

> **In plain words**
>
> **In plain English**
>
> A VPC is your own private network inside AWS — a fenced plot of land that nobody else shares. Inside it you create **subnets** (rooms): public ones that can reach the internet, private ones that cannot. **Security groups** are the guards on each door, deciding which traffic gets in. If two things cannot talk to each other on AWS, the answer is almost always in here.

- **Typical CIDR** `10.0.0.0/16`
- **Subnet** `1 AZ, always`
- **Reserved per subnet** `5 IPs`
- **NAT Gateway** `~$32/mo + data`

A **VPC** is a logically isolated network inside AWS with an IP range you choose. Almost everything with an IP address lives in one: EC2 instances, RDS databases, Fargate tasks, Lambda functions attached to a VPC, load balancers. The three things you configure are the **address space** (the CIDR and its subnets), the **routes** (where packets go), and the **filters** (security groups and network ACLs). Almost every "it cannot connect" problem on AWS is one of those three, and the animation below shows how they compose.

> **Analogy** 🏘️
>
> **Picture it — a gated housing estate**
>
> The **VPC** is the estate wall and its range of house numbers. **Subnets** are the streets, and each street is entirely within one part of town (one AZ). The **route table** is the signpost at the end of each street: streets with a sign pointing to the main gate are "public"; streets without one are private, and residents there simply have no way out. The **NAT Gateway** is a courier who lives on a public street and will fetch parcels for private residents — but will not let strangers in. The **security group** is the lock on each individual front door, and the **network ACL** is a guard at the entrance to the street who checks everyone, in both directions, with no memory of who they let through a minute ago.

> **Interactive animation:** `vpc-anatomy` — rendered by the page script in the HTML version.

Now the filters. AWS gives you two and they behave completely differently — one has memory and one does not. Ninety-five percent of your work happens in security groups; NACLs exist for the blunt, subnet-wide cases. Run both variants of the animation and watch what happens to the *response* packet.

> **Interactive animation:** `sg-vs-nacl` — rendered by the page script in the HTML version.

- **Strength — security groups reference each other** Writing `allow 5432 from sg-app` instead of `allow 5432 from 10.0.11.0/24` means the rule keeps working as instances scale, get replaced and change IP. It also documents your architecture: reading the security groups tells you which tier talks to which.
- **Weakness — a private subnet is not free** The moment private resources need to reach the internet you are paying for NAT Gateways, one per AZ for real availability, plus a per-gigabyte processing charge. This is the most common six-figure surprise in a growing AWS bill, and VPC endpoints remove most of it.

**Interview question**

*An EC2 instance in a private subnet cannot reach the internet. Walk through your diagnosis.*

Work outward from the instance, because that is the order the packet experiences things and each step rules out a whole class of cause. First, the **route table** associated with that subnet — is there a `0.0.0.0/0` route, and does it point at a NAT Gateway rather than an Internet Gateway? A private subnet routed to an IGW cannot work, because the instance has no public IP for return traffic. Second, the **NAT Gateway itself** — is it in a *public* subnet, and does *that* subnet route to the IGW? A NAT Gateway placed in a private subnet is a common and silent mistake. Third, the **security group** — outbound rules are usually wide open by default, but a hardened one may not allow 443. Fourth, the **NACL** — check both directions, including the ephemeral port range for return traffic. Finally DNS: `enableDnsSupport` and `enableDnsHostnames` on the VPC. VPC Reachability Analyzer will do this whole walk for you and name the blocking component.

**Let AWS trace the path instead of guessing**

```bash
# ask AWS to prove whether a path exists, and where it breaks
aws ec2 create-network-insights-path \
  --source i-0abc123 --destination-port 443 \
  --destination igw-0def456 --protocol tcp

aws ec2 start-network-insights-analysis \
  --network-insights-path-id nip-0123456789

aws ec2 describe-network-insights-analyses \
  --network-insights-analysis-ids nia-0123456789 \
  --query 'NetworkInsightsAnalyses[0].{Reachable:NetworkPathFound,Blocked:Explanations[0]}'

# the manual version: what does this subnet's route table say?
aws ec2 describe-route-tables \
  --filters Name=association.subnet-id,Values=subnet-0abc123 \
  --query 'RouteTables[].Routes'
```

```yaml
# The shape you want: public subnet routes to the IGW,
# private subnet routes to a NAT that lives in the public subnet.
PublicRoute:
  Type: AWS::EC2::Route
  Properties:
    RouteTableId: !Ref PublicRouteTable
    DestinationCidrBlock: 0.0.0.0/0
    GatewayId: !Ref InternetGateway

NatGateway:
  Type: AWS::EC2::NatGateway
  Properties:
    SubnetId: !Ref PublicSubnetA        # public, or nothing works
    AllocationId: !GetAtt NatEip.AllocationId

PrivateRoute:
  Type: AWS::EC2::Route
  Properties:
    RouteTableId: !Ref PrivateRouteTable
    DestinationCidrBlock: 0.0.0.0/0
    NatGatewayId: !Ref NatGateway

# and the line that deletes most of your NAT bill:
S3Endpoint:
  Type: AWS::EC2::VPCEndpoint
  Properties:
    VpcId: !Ref Vpc
    ServiceName: !Sub com.amazonaws.${AWS::Region}.s3
    VpcEndpointType: Gateway
    RouteTableIds: [!Ref PrivateRouteTable]
```

> **Warning**
>
> **Choose the CIDR as if you will never change it, because you effectively cannot.** You can add secondary ranges to a VPC but you cannot shrink or renumber the primary one, and subnets are immutable. Two VPCs with overlapping ranges cannot be peered, ever — which turns a thoughtless `10.0.0.0/16` in every account into a migration project the day someone wants a Transit Gateway. Allocate ranges centrally, leave gaps, and use a `/16` per VPC with `/20` subnets unless you have a reason not to.

> **Tip**
>
> Two VPC features punch far above their weight. **VPC endpoints** let private resources reach AWS services without a NAT Gateway — gateway endpoints for S3 and DynamoDB are free and should be in every VPC you build. **VPC Flow Logs** record accepted and rejected connections and are the only way to answer "did the packet arrive and get rejected, or never arrive at all?" — a distinction that turns an afternoon of guessing into a two-minute query.

<a id="5-cost"></a>

## 5. What You Are Actually Paying For

> **In plain words**
>
> **In plain English**
>
> AWS is a metered utility: you pay for what is *switched on*, not for what you actually use. A server nobody visits still bills by the hour, a disk still bills whether it is full or empty, and moving data *out* of AWS costs money while moving it in is free. Surprise bills are nearly always idle resources and data transfer, not the thing you were focused on.

- **Savings Plan** `up to 66% off`
- **Spot** `up to 90% off`
- **Data in** `free`
- **Data out** `~$0.09/GB`

Cost is not a finance topic on AWS, it is an architecture topic — because the pricing model is what makes one design better than another. Serverless is attractive partly because it charges nothing when idle. Multi-AZ costs money in cross-zone transfer. A queue is cheaper than the extra instances you would need to absorb the same spike. You cannot design well on AWS while treating the bill as somebody else's problem, and the good news is that the model is simple: you pay for **resources that exist**, **requests that are made**, and **bytes that move**.

> **Analogy** 🚕
>
> **Picture it — a taxi meter that runs while parked**
>
> On-Demand is hailing a taxi: no commitment, highest rate, and the meter runs whether or not you are moving. A **Savings Plan** is a monthly travel pass — you promise to spend a certain amount and get a discount on everything, whichever taxi you take. **Spot** is riding with a driver heading that way anyway: ninety percent off, and they can drop you at the next corner with two minutes' notice. And the thing that catches everyone: an **idle** resource still runs the meter. A stopped EC2 instance still bills for its EBS volume; an unattached Elastic IP bills precisely *because* nothing is using it.

> **Interactive animation:** `pricing-models` — rendered by the page script in the HTML version.

- **Strength — the discount for commitment is enormous and easy** A Compute Savings Plan is one purchase, applies automatically across EC2, Fargate and Lambda in any Region and family, and needs no changes to your infrastructure. For any workload with a stable baseline it is close to free money, and the analysis takes twenty minutes in Cost Explorer.
- **Weakness — the bill hides its own causes** The line items are usage types, not applications. Without a consistent tagging policy applied from day one, "which team spent this?" is unanswerable, and cost allocation tags cannot be applied retroactively to data you have already been billed for.

**Interview question**

*Your bill jumped 40% this month with no traffic increase and no deployments. Where do you look first?*

Not at instance sizes. Open Cost Explorer, set the granularity to daily, and group by **usage type** rather than by service — grouping by service tells you "EC2 went up", which you already knew, while usage type tells you *which meter* moved. In practice the step-change causes cluster into a short list: `NatGateway-Bytes` (someone routed a large data flow through NAT instead of a VPC endpoint), `DataTransfer-Regional-Bytes` (a service moved and is now chatting across AZs), CloudWatch Logs ingestion (debug logging left on after an incident), unattached EBS volumes and snapshots accumulating from an autoscaling group that replaces instances, or a Savings Plan that quietly expired. AWS Cost Anomaly Detection will find most of these before you do, if you turn it on.

**Find the meter that moved**

```python
import boto3

ce = boto3.client("ce", region_name="us-east-1")   # Cost Explorer is global-ish

resp = ce.get_cost_and_usage(
    TimePeriod={"Start": "2026-02-01", "End": "2026-03-01"},
    Granularity="DAILY",
    Metrics=["UnblendedCost"],
    # USAGE_TYPE is the useful dimension: it names the meter, not the product
    GroupBy=[{"Type": "DIMENSION", "Key": "USAGE_TYPE"}],
)

for day in resp["ResultsByTime"]:
    rows = sorted(
        day["Groups"],
        key=lambda g: float(g["Metrics"]["UnblendedCost"]["Amount"]),
        reverse=True,
    )[:3]
    top = ", ".join(f"{r['Keys'][0]} ${float(r['Metrics']['UnblendedCost']['Amount']):.2f}"
                    for r in rows)
    print(day["TimePeriod"]["Start"], top)
# 2026-12-01 [('NatGateway-Bytes', 142.8), ('BoxUsage:m6i.large', 96.4), ('TimedStorage-ByteHrs', 18.2)]
```

```bash
# the five things worth checking on any account, right now

# 1. unattached EBS volumes - billed at full price for nothing
aws ec2 describe-volumes --filters Name=status,Values=available \
  --query 'Volumes[].{Id:VolumeId,GB:Size,Created:CreateTime}' --output table

# 2. unassociated Elastic IPs - charged precisely because they are idle
aws ec2 describe-addresses \
  --query 'Addresses[?AssociationId==`null`].PublicIp'

# 3. log groups with no retention set - they keep data forever
aws logs describe-log-groups \
  --query 'logGroups[?retentionInDays==`null`].logGroupName'

# 4. how much NAT is actually costing
aws ce get-cost-and-usage --time-period Start=2026-02-01,End=2026-03-01 \
  --granularity MONTHLY --metrics UnblendedCost \
  --filter '{"Dimensions":{"Key":"USAGE_TYPE","Values":["NatGateway-Bytes"]}}'

# 5. old snapshots nobody owns
aws ec2 describe-snapshots --owner-ids self \
  --query 'length(Snapshots)'
```

> **Tip**
>
> **The five-minute setup every account should have.** A budget with an email alert at 80% of expected spend. Cost Anomaly Detection enabled. Log group retention set to something finite — the default is "forever", and CloudWatch Logs storage quietly becomes a top-five line item. A tagging policy with at least `owner`, `env` and `service`, activated as cost allocation tags. And S3 lifecycle rules that abort incomplete multipart uploads after seven days.

<a id="unit-2"></a>

## Unit 2 — Core Building Blocks

The five workhorse categories you combine into almost every AWS architecture: object storage, compute, databases, edge traffic, and asynchronous messaging.

<a id="6-s3"></a>

## 6. S3 — The Default Place to Put Things

> **In plain words**
>
> **In plain English**
>
> S3 is unlimited file storage on the internet. You put a file into a **bucket**, it gets an address, and AWS quietly keeps several copies across different buildings so it does not get lost. It is cheap, it never fills up, and it is where uploads, backups, images, videos, logs and analytics data all end up. It is *not* a disk and not a database — you read and write whole objects, not parts of them.

- **Durability** `11 nines`
- **Max object** `5 TB`
- **Standard** `$0.023/GB-mo`
- **Deep Archive** `$0.00099/GB-mo`

S3 is object storage: a flat namespace of keys mapped to blobs, reachable over HTTP, with no filesystem semantics underneath. There are no directories — `reports/2026/q1.csv` is a single key that happens to contain slashes, and the console's folder view is a convenience built from key prefixes. There is no partial write and no append; you replace the whole object or you do not. Accepting that S3 is not a disk is the difference between using it well and fighting it.

> **Analogy** 🏛️
>
> **Picture it — a coat check, not a wardrobe**
>
> You hand over a coat and get a ticket. You cannot reach into the back and adjust a sleeve; you can only hand in a whole coat and get a whole coat back. The attendant will keep it essentially forever, will copy it into three separate buildings so a fire cannot destroy it, and will charge you almost nothing per day. But if you want to change a button, you take the whole coat out, change it, and hand the whole thing back — which is exactly why S3 is a superb place for logs, images, backups and data lakes, and a poor place for anything you want to edit in place.

> **Interactive animation:** `s3-durability` — rendered by the page script in the HTML version.

The second half of S3 is cost management, and it is almost entirely automatic once configured. An object's access pattern nearly always decays over time, and **lifecycle rules** move it down the storage-class ladder as it does — each step cheaper to store and slower or dearer to retrieve.

> **Interactive animation:** `s3-lifecycle` — rendered by the page script in the HTML version.

- **Strength — it scales without you thinking about it** There is no capacity to provision, no filesystem to grow, no sharding to plan. A bucket holding four objects and a bucket holding four billion are operated identically, and S3 will happily serve tens of thousands of requests per second per prefix.
- **Weakness — every request is a network round trip** Listing a million keys means a thousand paginated API calls. Reading ten thousand small files is ten thousand round trips, which is why analytics on S3 uses columnar formats and large files — and why "just put the small files in S3" is a performance trap.

**Interview question**

*How do you let a browser upload a 2 GB video directly to S3 without the file passing through your server, and without making the bucket public?*

A **presigned URL**. Your backend, which holds credentials, generates a URL that embeds a signature and an expiry; the browser `PUT`s straight to S3 using it. Your server never handles the bytes, so it needs no bandwidth and no large request limits, and the bucket stays private because the signature carries the authorisation. For a file this size you would use a **multipart upload** — presign each part, upload them in parallel with retries per part, then complete. The subtleties worth mentioning: the URL inherits the permissions of whoever signed it, so sign with a narrowly scoped role; set a short expiry; and pin the content type and a maximum size in the signed conditions so nobody uploads a 40 GB file to the key you offered.

**Presigned upload — generate on the server, use in the browser**

```python
import boto3

s3 = boto3.client("s3")

# Simple case: one PUT, expires in 15 minutes.
url = s3.generate_presigned_url(
    "put_object",
    Params={
        "Bucket": "acme-uploads",
        "Key": "raw/user-42/clip.mp4",
        "ContentType": "video/mp4",
        # forces server-side encryption; the client must send the header too
        "ServerSideEncryption": "aws:kms",
    },
    ExpiresIn=900,
)

# Better for browsers: a POST policy can cap the size, which a PUT URL cannot.
post = s3.generate_presigned_post(
    Bucket="acme-uploads",
    Key="raw/user-42/${filename}",
    Fields={"Content-Type": "video/mp4"},
    Conditions=[
        {"Content-Type": "video/mp4"},
        ["content-length-range", 1, 2_147_483_648],   # 1 byte .. 2 GB
    ],
    ExpiresIn=900,
)
print(post["url"], post["fields"])
# https://acme-uploads.s3.amazonaws.com/ {'key': 'uploads/u_42/avatar.png', 'policy': 'eyJ...', 'x-amz-signature': '9f4c...'}
```

```javascript
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({ region: "us-east-1" });

// server side
const url = await getSignedUrl(
  s3,
  new PutObjectCommand({
    Bucket: "acme-uploads",
    Key: "raw/user-42/clip.mp4",
    ContentType: "video/mp4",
  }),
  { expiresIn: 900 }
);

// browser side - no credentials involved, the signature is the authorisation
await fetch(url, {
  method: "PUT",
  headers: { "Content-Type": "video/mp4" },  // must match exactly, or 403
  body: file,
});
```

> **Warning**
>
> **The four settings that prevent the headline.** Leave **Block Public Access** on at the account level — every "company leaks data in S3 bucket" story is this setting turned off. Turn on **versioning**, because it is the only thing that survives an overwrite or a delete. Turn on **default encryption** (it is on by default for new buckets now, but verify). And serve public content through **CloudFront with an Origin Access Control** rather than by making the bucket readable — you get caching, a WAF, and logs, and the bucket stays private.

> **Tip**
>
> Three S3 features that solve problems people usually solve with code. **S3 Select** and **Athena** run SQL against objects in place, so you do not download a 5 GB CSV to count rows. **Event notifications** fire a Lambda, SQS or EventBridge event on upload, which is the backbone of most ingestion pipelines. And **Storage Lens** tells you, for free, which prefixes are large, cold and costing you money.

<a id="7-compute"></a>

## 7. Compute — Lambda, Containers & EC2

> **In plain words**
>
> **In plain English**
>
> Compute is simply "where your code runs", and AWS gives you three sizes of it. **Lambda** runs one function when something triggers it and charges only for those milliseconds. **Containers** (ECS/Fargate) run your packaged app continuously without you touching servers. **EC2** hands you a plain virtual machine and everything on it is yours to look after. The real choice is how much maintenance you want to own.

- **Lambda max** `15 min, 10 GB`
- **Fargate start** `~30–60 s`
- **Graviton** `~20% cheaper`
- **Spot** `up to 90% off`

AWS gives you a ladder of compute options that trade operational burden against control. At the top you write a function and AWS does everything else; at the bottom you get a virtual machine and a bill. The mistake is to pick by familiarity rather than by constraint — teams reach for Kubernetes because it is what they know, and inherit a platform to operate that their workload never required. The useful method is elimination, not comparison.

> **Interactive animation:** `compute-choice` — rendered by the page script in the HTML version.

> **Analogy** 🍽️
>
> **Picture it — catering**
>
> **Lambda** is a vending machine: you press a button, food appears, you pay per item, and there is nothing to clean. **Fargate** is a food truck that you stock — you decide the menu and the recipes, someone else owns and maintains the truck. **EC2** is a kitchen you rent: total control over the ovens, and every gas inspection, cleaning rota and broken extractor fan is yours. All three feed people. The question is never which is best, it is how much kitchen your meal actually needs.

Lambda deserves its own mental model, because its performance characteristics are unlike a server's. The unit is not a machine but a **sandbox**, one request at a time, created on demand and reused while traffic continues. Everything people find surprising about Lambda — cold starts, why globals are shared, why concurrency limits matter more than CPU — falls out of that one fact.

> **Interactive animation:** `lambda-lifecycle` — rendered by the page script in the HTML version.

At the other end of the ladder, EC2's answer to variable load is the **Auto Scaling group**: a launch template, a minimum, a maximum, and a policy that adds and removes instances to hold a metric at a target. It is a control loop, and like any control loop it is only as good as its feedback and its response time.

> **Interactive animation:** `autoscaling` — rendered by the page script in the HTML version.

- **Strength — serverless removes an entire job** No patching, no capacity planning, no scaling policy, no bill when idle. For event-driven and spiky workloads the operational saving dwarfs any compute-price comparison, and it is available to a team of one.
- **Weakness — the limits are hard, not soft** Fifteen minutes is fifteen minutes. No GPU is no GPU. A 250 MB unzipped package is a real ceiling. And a Lambda in a VPC talking to an RDS instance will exhaust the connection pool long before it exhausts the database — which is what RDS Proxy exists to fix.

**Interview question**

*A Lambda function processes S3 uploads. It works fine normally, but during a nightly batch of 5,000 files it starts timing out and the downstream API returns `ThrottlingException`. What is happening and how do you fix it?*

Two separate problems that look like one. First, 5,000 near-simultaneous S3 events mean Lambda creates thousands of concurrent sandboxes — most of them cold, all of them hammering the downstream API at once. Lambda scales *faster* than your dependencies, which is a liability as often as it is a feature. The fix is a buffer and a brake: put an SQS queue between S3 and the function so events are absorbed rather than amplified, then set the event source mapping's batch size and, critically, set **reserved concurrency** on the function to a number the downstream API can survive. Second, the timeouts: check whether the function is retrying internally without a total time budget, and whether the visibility timeout on the queue is at least six times the function timeout — if it is not, you are also doing duplicate work.

**Buffer the spike, then cap the concurrency**

```yaml
Resources:
  # S3 -> SQS -> Lambda, so a burst becomes a backlog instead of a stampede
  UploadQueue:
    Type: AWS::SQS::Queue
    Properties:
      VisibilityTimeout: 180              # >= 6x the function timeout
      RedrivePolicy:
        deadLetterTargetArn: !GetAtt UploadDlq.Arn
        maxReceiveCount: 3

  UploadDlq:
    Type: AWS::SQS::Queue
    Properties:
      MessageRetentionPeriod: 1209600     # 14 days to investigate

  Processor:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: python3.12
      Handler: app.handler
      Timeout: 30
      MemorySize: 1024                    # more memory = more CPU = shorter run
      Architectures: [arm64]              # Graviton: ~20% cheaper
      ReservedConcurrentExecutions: 20    # the brake on the downstream API
      Events:
        Batch:
          Type: SQS
          Properties:
            Queue: !GetAtt UploadQueue.Arn
            BatchSize: 10
            FunctionResponseTypes: [ReportBatchItemFailures]
```

```python
import json
import os
import boto3

# Module scope: created once per sandbox, reused by every later invocation.
# Putting this inside the handler is the most common Lambda performance bug.
ddb = boto3.resource("dynamodb")
table = ddb.Table(os.environ["TABLE"])

def handler(event, context):
    failures = []
    for record in event["Records"]:
        try:
            body = json.loads(record["body"])
            # Conditional write makes a redelivery harmless - SQS is
            # at-least-once, so this WILL be called twice eventually.
            table.put_item(
                Item={"pk": body["key"], "size": body["size"]},
                ConditionExpression="attribute_not_exists(pk)",
            )
        except table.meta.client.exceptions.ConditionalCheckFailedException:
            pass                                  # already processed, fine
        except Exception:
            # Report only the failed messages; the rest are deleted.
            failures.append({"itemIdentifier": record["messageId"]})

    return {"batchItemFailures": failures}
```

> **Key idea**
>
> **The lever nobody expects on Lambda is memory.** CPU is allocated in proportion to memory, so going from 512 MB to 1,024 MB often halves the duration — and since you are billed in GB-seconds, the cost stays flat while latency improves. The smallest memory setting is almost never the cheapest. Measure with AWS Lambda Power Tuning before you assume.

> **Warning**
>
> **Two things that silently break autoscaling.** A health check that hits `/` instead of a real readiness endpoint will keep a broken instance in service forever. And any state on local disk — sessions, uploaded files, a SQLite database — means scaling in destroys user data. Autoscaling assumes instances are interchangeable and disposable; if yours are not, the group will still add capacity, it will just also lose things.

<a id="8-databases"></a>

## 8. Databases — Choosing and Not Regretting It

> **In plain words**
>
> **In plain English**
>
> This is where your structured data lives, and there are two families. **RDS and Aurora** are ordinary SQL databases (PostgreSQL, MySQL) that AWS patches, backs up and fails over for you — you can ask them any question later. **DynamoDB** is a key-value store that stays fast at any size but only answers the questions you designed for up front. Choose by the queries you will need, because changing your mind later is expensive.

- **RDS failover** `60–120 s`
- **Aurora replicas** `up to 15`
- **DynamoDB latency** `single-digit ms`
- **Partition ceiling** `3k RCU / 1k WCU`

The database decision is the hardest one to reverse, so it deserves more thought than the compute decision that usually gets it. The honest default is **a relational database** — RDS or Aurora running PostgreSQL — because SQL, joins, transactions and ad-hoc queries are worth a great deal and you rarely know your access patterns on day one. Choose DynamoDB when you *do* know them, when they are simple and stable, and when you need scale or latency that a single writer cannot give you.

> **Analogy** 📚
>
> **Picture it — a library versus a left-luggage locker room**
>
> A **relational database** is a library with a catalogue. You can ask questions nobody anticipated — every book by this author published before 1990, cross-referenced with loans — and the librarian will work it out, slowly if necessary. A **key-value store** is a room of numbered lockers. Give the number, get the contents, instantly, for any number of lockers and any number of people. Ask "which lockers contain something red?" and there is no answer except opening all of them. DynamoDB is spectacular when you always know the locker number and a liability when you do not.

> **Interactive animation:** `rds-failover` — rendered by the page script in the HTML version.

If you do choose DynamoDB, everything depends on the **partition key**. It is not an index you can add later — it determines the physical placement of every item, and a key with poor cardinality produces a table that throttles at a fraction of its provisioned capacity.

> **Interactive animation:** `dynamodb-partition` — rendered by the page script in the HTML version.

- **Strength — Aurora gives you relational without the operational cliff** A storage layer spread across three AZs, up to fifteen read replicas sharing it, failover in seconds rather than minutes, and backups that do not touch performance. It is PostgreSQL or MySQL compatible, so the migration is usually a connection string.
- **Weakness — DynamoDB punishes late requirements** A new access pattern means a new global secondary index, a backfill, and often a rethink of the key design. In SQL the same request is `CREATE INDEX` and an afternoon. The scale is real, but you buy it with flexibility.

**Interview question**

*Your PostgreSQL database on RDS is at 90% CPU. Reads are slow, writes are fine. List your options in order.*

Cheapest and most reversible first. **Find the query** — turn on Performance Insights, look at the top statements by total time, and check for a missing index or an accidental sequential scan; a single index has resolved more of these than every other option combined. **Add a cache** — if the same rows are read repeatedly, ElastiCache in front of the database removes the load entirely rather than absorbing it. **Add a read replica** and point reporting and analytics traffic at it, accepting that replica lag means it is eventually consistent. **Scale up** the instance class, which is a ten-minute failover and buys time but not a solution. And only then consider **sharding or moving to Aurora**, which are projects. Notice that "the database is too small" is the last hypothesis, not the first — it usually is not.

**Read the pressure before you spend money on it**

```bash
# what is the database actually spending its time on?
aws pi get-resource-metrics \
  --service-type RDS \
  --identifier db-ABCDEFGHIJKLMNOP \
  --metric-queries '[{"Metric":"db.load.avg","GroupBy":{"Group":"db.sql_tokenized"}}]' \
  --start-time 2026-02-10T00:00:00Z --end-time 2026-02-10T06:00:00Z \
  --period-in-seconds 300

# connections, not CPU, is often the real ceiling
aws cloudwatch get-metric-statistics \
  --namespace AWS/RDS --metric-name DatabaseConnections \
  --dimensions Name=DBInstanceIdentifier,Value=prod-pg \
  --start-time 2026-02-10T00:00:00Z --end-time 2026-02-10T06:00:00Z \
  --period 300 --statistics Maximum
```

```python
import boto3

# DynamoDB's equivalent question: is one partition hot?
# Enable CloudWatch Contributor Insights on the table, then read the top keys.
ddb = boto3.client("dynamodb")
ddb.update_contributor_insights(
    TableName="orders",
    ContributorInsightsAction="ENABLE",
)

# And the query shape that matters: Query, never Scan.
res = boto3.resource("dynamodb").Table("orders").query(
    KeyConditionExpression=(
        boto3.dynamodb.conditions.Key("pk").eq("USER#42")
        & boto3.dynamodb.conditions.Key("sk").begins_with("ORDER#2026-02")
    ),
    # ask for what you need; RCUs are charged on bytes read, not returned
    ProjectionExpression="sk, #t, #s",
    ExpressionAttributeNames={"#t": "total", "#s": "status"},
)
print(res["Count"], res["ConsumedCapacity"] if "ConsumedCapacity" in res else "")
# 12 {'TableName': 'Orders', 'CapacityUnits': 1.5}
```

> **Tip**
>
> **A rough map of the rest.** `ElastiCache` (Redis or Valkey) for caching and sessions. `DocumentDB` for MongoDB workloads you are migrating. `Neptune` for graphs. `Timestream` for time series. `OpenSearch` for full-text search and log analytics. `Redshift` for a warehouse; `Athena` when the data is already in S3 and you want SQL without a cluster. Most applications need exactly one of these alongside a relational database, and adding a second is a decision worth defending.

> **Warning**
>
> **Multi-AZ is not a backup and a read replica is not a backup.** Both replicate your mistakes perfectly and immediately. Automated backups with a retention period, plus point-in-time recovery, plus an occasional restore test, are the backup. The restore test is the part that gets skipped and the part that matters — an untested backup is a hypothesis.

<a id="9-traffic"></a>

## 9. Getting Traffic In — ALB, Route 53 & CloudFront

> **In plain words**
>
> **In plain English**
>
> Three services get a user's browser to your code. **Route 53** is the phone book: it turns your domain name into an address. **CloudFront** is a network of local branches that keeps copies of your pages, images and videos close to the user so they load fast. The **load balancer** is the receptionist at your door, sending each request to a server that is currently healthy and quietly skipping the ones that are not.

- **ALB** `layer 7`
- **NLB** `layer 4, µs`
- **Edge locations** `600+`
- **DNS failover** `90–150 s`

Three services sit between a user and your code, and they operate at different layers of the stack: **Route 53** answers the DNS question, **CloudFront** terminates the connection near the user and may answer from cache, and a **load balancer** distributes what is left across your targets. Understanding which one to reach for is mostly a matter of knowing where in the request each one gets involved.

> **Analogy** 🗺️
>
> **Picture it — finding a shop**
>
> **Route 53** is directory enquiries: you ask for the address and get one back — and a clever operator gives you the *nearest branch*, or skips the one that is closed today. **CloudFront** is the local pickup point that already has the popular items in stock, so most people never travel to the warehouse at all. The **load balancer** is the person at the warehouse door directing each visitor to whichever counter is free, and quietly closing the queue at a counter whose till has crashed. Three different decisions, made at three different moments, by three different systems.

> **Interactive animation:** `alb-routing` — rendered by the page script in the HTML version.

DNS is the earliest decision point and the coarsest. Route 53's **routing policies** turn a name lookup into a decision — nearest Region, healthy endpoint, weighted split, or a fixed answer per country.

> **Interactive animation:** `route53-routing` — rendered by the page script in the HTML version.

And CloudFront changes the economics of the whole thing, because the cheapest request is the one your origin never sees.

> **Interactive animation:** `cloudfront-cache` — rendered by the page script in the HTML version.

- **Strength — CloudFront helps even when nothing is cacheable** Terminating TLS at an edge a few milliseconds away and carrying the request over AWS's backbone removes several long round trips. Dynamic APIs routinely get 20–40% faster with a zero-percent hit ratio.
- **Weakness — DNS decisions are cached beyond your control** A resolver that cached your record for an hour will keep sending users to a dead endpoint for an hour, whatever Route 53 now says. Lower TTLs before a planned change, and never rely on DNS for a failover with a tight recovery objective.

**Interview question**

*Design the traffic path for a global web application with an API and a single-page front end. Where does each piece go?*

Put the front-end build in **S3** and serve it through **CloudFront** with an Origin Access Control, so the bucket stays private. Give static assets content-hashed filenames and a one-year `max-age`, and give `index.html` a short TTL — that combination makes deploys atomic and invalidations unnecessary. Put the API behind the *same* CloudFront distribution on a `/api/*` behaviour pointing at an **ALB**: one domain, no CORS preflight, and a single place to attach **WAF**. Terminate TLS with an **ACM** certificate (in `us-east-1` for CloudFront, which catches everyone once). Use **Route 53** with an alias record to the distribution — alias records are free to query and can point at an apex domain, which a CNAME cannot. If the API is multi-Region, add latency-based routing with health checks, and be honest in the interview that failover then takes a couple of minutes.

**One distribution, two origins, one domain**

```yaml
Distribution:
  Type: AWS::CloudFront::Distribution
  Properties:
    DistributionConfig:
      Enabled: true
      Aliases: [app.example.com]
      ViewerCertificate:
        AcmCertificateArn: !Ref Cert     # MUST be issued in us-east-1
        SslSupportMethod: sni-only
        MinimumProtocolVersion: TLSv1.2_2021
      Origins:
        - Id: spa
          DomainName: !GetAtt SiteBucket.RegionalDomainName
          S3OriginConfig: {}
          OriginAccessControlId: !Ref Oac
        - Id: api
          DomainName: !GetAtt Alb.DNSName
          CustomOriginConfig:
            OriginProtocolPolicy: https-only
      DefaultCacheBehavior:
        TargetOriginId: spa
        ViewerProtocolPolicy: redirect-to-https
        Compress: true
        CachePolicyId: 658327ea-f89d-4fab-a63d-7e88639e58f6   # CachingOptimized
      CacheBehaviors:
        - PathPattern: /api/*
          TargetOriginId: api
          ViewerProtocolPolicy: https-only
          AllowedMethods: [GET, HEAD, OPTIONS, PUT, POST, PATCH, DELETE]
          CachePolicyId: 4135ea2d-6df8-44a3-9df3-4b5a84be39ad # CachingDisabled
          OriginRequestPolicyId: 216adef6-5c7f-47e4-b989-5492eafa07d3  # AllViewer
      CustomErrorResponses:
        - ErrorCode: 403          # SPA deep links: let the router handle it
          ResponseCode: 200
          ResponsePagePath: /index.html
```

```bash
# deploy the SPA: long cache for hashed assets, no cache for the entry point
aws s3 sync ./dist s3://acme-site --delete \
  --exclude index.html \
  --cache-control 'public,max-age=31536000,immutable'

aws s3 cp ./dist/index.html s3://acme-site/index.html \
  --cache-control 'public,max-age=0,must-revalidate'

# with hashed filenames this is the only path you ever need to invalidate
aws cloudfront create-invalidation \
  --distribution-id E1234567890ABC --paths '/index.html'
```

> **Warning**
>
> **Two certificate rules that waste an afternoon each.** A certificate used by CloudFront must be issued in `us-east-1`, regardless of where anything else lives — CloudFront's control plane is global and lives there. A certificate used by an ALB must be in the ALB's own Region. They are not interchangeable, and the console will not warn you until the certificate fails to appear in the dropdown.

> **Tip**
>
> **Always use an alias record, not a CNAME**, when pointing at an AWS endpoint. Alias records are resolved inside Route 53, cost nothing to query, update automatically when the target's addresses change, and — uniquely — can be created at the zone apex, where the DNS standard forbids a CNAME. There is no case where a CNAME to an ALB or CloudFront distribution is the better choice.

<a id="10-messaging"></a>

## 10. Decoupling — SQS, SNS & EventBridge

> **In plain words**
>
> **In plain English**
>
> If service A calls service B directly, A breaks whenever B is down or slow. Instead, A leaves a message and walks away. **SQS** is a to-do list — one worker picks up each job when it is ready. **SNS** is a megaphone — one announcement, everyone subscribed hears it. **EventBridge** is a smart sorting office — it reads each event and delivers it only to the services that asked for that kind.

- **SQS retention** `up to 14 days`
- **SQS delivery** `at-least-once`
- **SNS fan-out** `12.5M subs`
- **EventBridge latency** `~0.5 s`

Direct calls between services create a chain where every link is a shared failure. If the order service calls the email service synchronously, an email outage becomes an ordering outage, and a slow email service becomes a slow checkout. Messaging breaks the chain: the producer writes somewhere durable and returns, and the consumer works at its own pace. The three AWS services that do this differ in one dimension — *who decides where a message goes*.

> **Analogy** 📮
>
> **Picture it — three ways to move a message around an office**
>
> **SQS** is an in-tray. Work piles up, someone takes the top item, and if they drop it on the way to their desk it reappears in the tray a few minutes later. **SNS** is a distribution list: whatever you send is copied to everyone on it, immediately, with no tray and no second chance if someone is out. **EventBridge** is a mailroom clerk who reads the subject line and the contents of every message and decides which departments care — including departments that were added to the building this morning without telling you.

> **Interactive animation:** `sqs-visibility` — rendered by the page script in the HTML version.

The animation above hides a rule that governs all AWS messaging: delivery is **at-least-once**, so your consumer *will* see the same message twice eventually — on a redelivery, a timeout, a retry. Making that harmless is not optional, and it is not hard: key your writes on the message ID, use conditional puts, make the operation naturally idempotent.

> **Interactive animation:** `eventbridge-fanout` — rendered by the page script in the HTML version.

- **Strength — a queue converts a traffic spike into a backlog** Ten thousand orders in a minute do not need ten thousand workers, they need a queue and a consumer that is a bit behind for a while. This is the cheapest capacity planning there is, and it turns "we fell over" into "we were slow".
- **Weakness — asynchrony moves the difficulty rather than removing it** You now have ordering, duplicates, poison messages, partial failures and no single place to see what happened to a request. Distributed tracing and dead-letter queues are not nice-to-haves here; without them the system is genuinely hard to reason about.

**Interview question**

*An order must trigger an email, a warehouse job and an analytics record. The email service is flaky. Design it.*

Publish one **OrderPlaced** event to EventBridge and stop — the order service's responsibility ends there, and it must not know that three consumers exist. Each consumer gets its own rule, and here is the important part: put an **SQS queue between the rule and each consumer** rather than invoking Lambda directly. That gives every consumer independent retries, independent backlog, and its own dead-letter queue, so the flaky email service builds a queue while the warehouse and analytics carry on untouched. Set `maxReceiveCount` so poison messages land in the DLQ instead of cycling, alarm on DLQ depth, and make each consumer idempotent on the order ID because redelivery is certain. If someone asks about ordering, that is the moment for a FIFO queue with the order ID as the message group — and the moment to ask whether you truly need global ordering or just per-order ordering, because they cost very different amounts.

**Publish once; let the rules decide who cares**

```python
import json
import boto3

events = boto3.client("events")

def place_order(order):
    # ... write the order to the database first, transactionally ...
    events.put_events(
        Entries=[{
            "Source": "orders.api",
            "DetailType": "OrderPlaced",
            "Detail": json.dumps({
                "orderId": order["id"],
                "total": order["total"],
                "tier": order["customer_tier"],
            }),
            "EventBusName": "acme-bus",
        }]
    )
    # Returns in milliseconds whether there are zero consumers or fifty.
    # It does not know, and must not know, who is listening.
```

```yaml
EmailRule:
  Type: AWS::Events::Rule
  Properties:
    EventBusName: acme-bus
    EventPattern:
      source: [orders.api]
      detail-type: [OrderPlaced]
      detail:
        total: [{ numeric: [">", 0] }]     # content-based filtering
    Targets:
      - Id: email-queue
        Arn: !GetAtt EmailQueue.Arn        # queue, not the Lambda directly,
        DeadLetterConfig:                  # so a flaky consumer builds a
          Arn: !GetAtt RuleDlq.Arn         # backlog instead of losing events
        RetryPolicy:
          MaximumRetryAttempts: 4
          MaximumEventAgeInSeconds: 3600
```

> **Key idea**
>
> **The choice, in one line each.** **SQS** when work must survive a slow or absent consumer. **SNS** when one message must reach many subscribers as cheaply as possible, and losing it is acceptable. **EventBridge** when routing depends on the *content* of the event, or when the events come from AWS services or SaaS partners. **Step Functions** when there is a multi-step workflow with retries, branches and compensation — that is orchestration, not messaging, and hand-rolling it in Lambda is a well-trodden mistake.

> **Warning**
>
> **Set the visibility timeout deliberately.** If it is shorter than your processing time, SQS hands the message to a second consumer while the first is still working — guaranteed duplicate work, and it looks exactly like a bug in your code. For Lambda consumers, AWS recommends the queue's visibility timeout be at least six times the function timeout.

<a id="unit-3"></a>

## Unit 3 — Running It in Production

How to operate what you built without waking up at 3 a.m.: observability, encryption and secrets, Infrastructure as Code, resilience, and a one-page recap.

<a id="11-observability"></a>

## 11. Observability — Knowing Before Your Users Do

> **In plain words**
>
> **In plain English**
>
> These are the instruments on the dashboard. **CloudWatch** collects numbers and logs and can wake someone up when a number goes wrong. **X-Ray** follows one single request across every service it touches, so you can see which hop was slow. **CloudTrail** is the security camera: it records who called which AWS API, when, and from where. Without these you find out about outages from your users.

- **Metric resolution** `1 s – 1 min`
- **Alarm states** `OK / ALARM / no data`
- **Logs default retention** `forever`
- **CloudTrail history** `90 days free`

There are five different questions you might ask about a production system, and AWS answers each with a different service. **What happened inside this request?** Logs. **How is the system behaving over time?** Metrics. **Where did the latency go across five services?** Traces, via X-Ray. **Who called what, and when?** CloudTrail. **What changed?** AWS Config. Reaching for logs when the question is really "what changed at 14:02" is how debugging sessions turn into all-nighters.

> **Analogy** 🩺
>
> **Picture it — a hospital**
>
> **Metrics** are the bedside monitor: heart rate, blood pressure, a number every few seconds. They tell you something is wrong and roughly when, but never why. **Logs** are the case notes: everything that happened, in detail, and unreadably long unless you know what you are searching for. **Traces** are the patient's journey through the building — forty minutes waiting in radiology is invisible in both the monitor and the notes, and obvious the moment you plot the path. And **CloudTrail** is the medication chart: who administered what, at what time, on whose authority.

> **Interactive animation:** `cloudwatch-alarm` — rendered by the page script in the HTML version.

- **Strength — structured logs turn text into a queryable table** Emit JSON with a request ID, a route and a duration, and CloudWatch Logs Insights will aggregate, filter and percentile it in seconds. The Embedded Metric Format goes further: one log line that is simultaneously a log entry and a custom metric, with no extra API call.
- **Weakness — CloudWatch bills for what you emit** Log ingestion is charged per gigabyte, custom metrics are charged per metric per month, and high-cardinality dimensions (a metric per user ID) explode both. Debug logging left on after an incident is a genuinely common top-five line item.

**Interview question**

*Users report the site is "sometimes slow". Your average latency dashboard looks fine. What do you do?*

The dashboard is the problem. An average of 120 ms is perfectly consistent with 5% of requests taking four seconds — and the 5% is what people report. Switch every latency panel and alarm to **p99**, or better, p50/p90/p99 side by side so you can see the spread rather than the centre. Then find the shape: query Logs Insights for the slow requests specifically and group by route, customer and time of day, because "sometimes" is usually a pattern — a particular endpoint, a particular tenant with more data, a cold start, a cron job contending for the database. If the request crosses services, turn on **X-Ray** and look at the service map: a trace showing 3.6 seconds waiting on one downstream call is an answer, and no amount of log reading gets you there as fast.

**Percentiles first, then the shape of the slowness**

```logs
# CloudWatch Logs Insights - where the slow requests actually are
fields @timestamp, @message
| filter ispresent(duration_ms)
| stats count(*) as n,
        pct(duration_ms, 50) as p50,
        pct(duration_ms, 90) as p90,
        pct(duration_ms, 99) as p99
  by route
| sort p99 desc
| limit 20

# and then: is it one tenant, or everyone?
fields @timestamp, tenant_id, route, duration_ms
| filter duration_ms > 2000
| stats count(*) as slow_requests by tenant_id
| sort slow_requests desc
```

```python
import json
import time

# Embedded Metric Format: this single log line is ALSO a CloudWatch metric.
# No PutMetricData call, no extra latency, no per-request API cost.
def log_request(route, tenant, duration_ms, status):
    print(json.dumps({
        "_aws": {
            "Timestamp": int(time.time() * 1000),
            "CloudWatchMetrics": [{
                "Namespace": "Acme/Api",
                # keep dimensions LOW cardinality - never tenant_id here,
                # or you create one metric per tenant and a large bill
                "Dimensions": [["Route"]],
                "Metrics": [{"Name": "Latency", "Unit": "Milliseconds"}],
            }],
        },
        "Route": route,
        "Latency": duration_ms,
        # high-cardinality fields are fine as plain log fields -
        # queryable in Insights, not charged as metrics
        "tenant_id": tenant,
        "status": status,
    }))
# {"_aws": {"Timestamp": 1733673600000, "CloudWatchMetrics": [...]}, "Route": "/orders", "Latency": 42, "tenant_id": "t_99", "status": 200}
```

> **Warning**
>
> **The alarm state that quietly betrays you is `INSUFFICIENT_DATA`.** If the thing emitting a metric dies completely, no datapoints arrive, and an alarm configured with the default `treatMissingData: missing` stays grey rather than firing. Your service is entirely down and nobody is paged. For any metric whose *absence* is bad news, set `treatMissingData` to `breaching`.

> **Tip**
>
> **Alarm on symptoms, dashboard on causes.** Page on things users feel — error rate, p99 latency, the age of the oldest message in a queue, error-budget burn. Put CPU, memory, connection counts and queue depth on a dashboard where you look at them *after* being paged. An alarm on CPU produces pages during harmless batch jobs, and trains people to ignore the channel that will one day matter.

<a id="12-security"></a>

## 12. Security Beyond IAM — KMS, Secrets & Blast Radius

> **In plain words**
>
> **In plain English**
>
> IAM decides who may do what; these services limit the damage when something still goes wrong. **KMS** holds the encryption keys and never hands them out, so stolen data is unreadable. **Secrets Manager** stores passwords and API keys properly instead of in your code, and can rotate them. And splitting work across **separate accounts** means one mistake stays inside one account instead of taking down everything.

- **KMS payload limit** `4 KB`
- **Customer managed key** `$1/month`
- **Secrets Manager** `$0.40/secret/mo`
- **Encryption in transit** `always on`

IAM decides who may make a call. This section is about everything else: encrypting data so that access to storage is not access to content, keeping credentials out of code, and arranging accounts so that a compromise is contained. The organising idea is **blast radius** — not "can this be broken into" but "if it is, how far does the damage reach?"

> **Analogy** 🗝️
>
> **Picture it — a safe deposit box with two keys**
>
> The bank gives you a box and a small key. The box's contents are locked with *your* key, and the key itself is kept in a vault you can never enter — you can only ask the vault to use it on your behalf, and every such request is written in a ledger. Steal the box and you have a locked box. Steal a copy of the building's floor plan and you still cannot get the key out of the vault. And if you suspect something is wrong, one phone call disables the key and every box it ever locked becomes unopenable, instantly. That last property — the kill switch — is why customer managed KMS keys are worth the dollar a month.

> **Interactive animation:** `kms-envelope` — rendered by the page script in the HTML version.

The second thing worth internalising is where the responsibility line sits, because it moves with the service. On EC2 you patch the operating system; on Lambda you do not. On both, your data and your IAM configuration are yours. Run the animation for all three services and watch the line rise.

> **Interactive animation:** `shared-responsibility` — rendered by the page script in the HTML version.

- **Strength — encryption is nearly free and nearly automatic** S3, EBS, RDS and DynamoDB all encrypt at rest with a checkbox, TLS is on by default in transit, and Secrets Manager rotates database credentials without you writing rotation logic. There is very little reason left to run anything unencrypted.
- **Weakness — the default account layout has no blast radius at all** One account holding dev, staging and production means one over-broad policy, one leaked credential, or one `terraform apply` in the wrong terminal reaches everything. Separate accounts per environment, under Organizations, is the single highest-leverage security decision available to a small team.

**Interview question**

*A database password is in an environment variable in your task definition. Explain why that is a problem and what you would do instead.*

It is a problem for four separate reasons, and naming all four is the answer. It is **visible** to anyone with `ecs:DescribeTaskDefinition` — a read-only permission people hand out freely. It is **durable**: task definition revisions are immutable and kept forever, so the password remains readable in revision 14 long after you change it. It is **unrotatable** without a deployment, which in practice means it is never rotated. And it tends to be **duplicated** into CI variables, local `.env` files and someone's shell history. The replacement is **Secrets Manager** with the secret ARN in the task definition instead of the value: ECS fetches it at task start using the task's execution role, so the value never appears in the definition, access is logged in CloudTrail, and automatic rotation becomes a configuration rather than a project. For non-secret configuration, SSM Parameter Store does the same job for free.

**Reference the secret, never the value**

```yaml
TaskDefinition:
  Type: AWS::ECS::TaskDefinition
  Properties:
    ContainerDefinitions:
      - Name: api
        Image: !Sub ${AWS::AccountId}.dkr.ecr.${AWS::Region}.amazonaws.com/api:1.4.2
        Environment:
          - Name: LOG_LEVEL          # fine: not a secret
            Value: info
        Secrets:                     # fetched at start-up, never stored here
          - Name: DB_PASSWORD
            ValueFrom: !Sub '${DbSecret}:password::'
          - Name: STRIPE_KEY
            ValueFrom: !Ref StripeSecretArn

DbSecret:
  Type: AWS::SecretsManager::Secret
  Properties:
    GenerateSecretString:            # nobody ever sees the value, including you
      SecretStringTemplate: '{"username":"app"}'
      GenerateStringKey: password
      PasswordLength: 32
      ExcludeCharacters: '"@/\'

RotationSchedule:
  Type: AWS::SecretsManager::RotationSchedule
  Properties:
    SecretId: !Ref DbSecret
    RotationRules:
      AutomaticallyAfterDays: 30
```

```python
import json
import boto3
from functools import lru_cache

sm = boto3.client("secretsmanager")

@lru_cache(maxsize=8)
def get_secret(name: str) -> dict:
    """Cache it: Secrets Manager is billed per API call, and a Lambda
    sandbox may serve thousands of invocations. Cache in module scope,
    not per request - but do give it a TTL if you enable rotation."""
    return json.loads(sm.get_secret_value(SecretId=name)["SecretString"])

creds = get_secret("prod/db")
# creds["username"], creds["password"] - and neither ever touched
# an environment variable, a config file, or your git history.
```

> **Key idea**
>
> **The account is the blast radius boundary, and it is free.** IAM boundaries within an account are complicated to get right and easy to get subtly wrong; an account boundary is absolute. Separate accounts for production, staging, development and security tooling, under AWS Organizations with SCPs setting the ceiling and IAM Identity Center providing human access, is the standard shape — and Control Tower will set it up for you.

> **Tip**
>
> **The detective controls worth turning on before you need them.** **GuardDuty** reads CloudTrail, VPC Flow Logs and DNS logs and flags credential exfiltration, crypto-mining and reconnaissance — it takes one click and finds real things. **Security Hub** aggregates findings against a benchmark. **Config** records what changed. **Access Analyzer** tells you which of your resources can be reached from outside the account, which is the question you actually want answered.

<a id="13-iac"></a>

## 13. Infrastructure as Code & Deployment

> **In plain words**
>
> **In plain English**
>
> Instead of clicking around the console and hoping you remember what you did, you write your infrastructure down in a file and let a tool build it — **CloudFormation**, the **CDK** or **Terraform**. The file goes in Git, so changes get reviewed, staging and production match, and rebuilding the whole environment is one command instead of an afternoon of remembering.

- **Rollback** `automatic`
- **Change set** `dry run`
- **Drift** `silent`
- **Stack limit** `500 resources`

Clicking in the console is how you learn a service and a poor way to run one. The problem is not effort but *memory*: nobody can reconstruct which of forty settings were changed by whom during last quarter's incident. Infrastructure as code makes the environment a reviewable, diffable, reproducible artefact — and makes "recreate this in another Region" a task rather than an archaeology project.

> **Analogy** 📐
>
> **Picture it — a recipe versus a memory of cooking**
>
> Console clicking is cooking from memory: it works, the result is fine, and nobody else can reproduce it — including you, in six months, at 3am. A template is the written recipe. It can be reviewed before anyone turns on the oven, followed identically in a different kitchen, and diffed against last week's version to see exactly what changed. And when a step fails halfway, CloudFormation does the thing a cook cannot: it puts every ingredient back in its jar.

> **Interactive animation:** `cfn-deploy` — rendered by the page script in the HTML version.

Deployment of the application on top follows the same principle — describe the desired revision and let the platform converge, safely, with a way back. Here is what that looks like on ECS, and the shape is the same for CodeDeploy, Lambda aliases and Kubernetes rollouts.

> **Interactive animation:** `ecs-deploy` — rendered by the page script in the HTML version.

- **Strength — CDK gives you a real language without losing the safety net** Write TypeScript or Python, get loops, types and unit tests, and synthesise CloudFormation — so you keep change sets, automatic rollback and drift detection. The L2 constructs also encode sensible defaults, which is worth more than the syntax.
- **Weakness — drift is silent and corrosive** One console change during an incident and your template no longer describes reality. The next deployment either reverts the fix or fails confusingly. Detect drift on a schedule, and make the emergency console change a thing you deliberately reconcile afterwards rather than forget.

**Interview question**

*You need to deploy a new version of a service with no downtime and a fast way back. Compare rolling, blue/green and canary.*

**Rolling** replaces instances or tasks a few at a time. It needs no extra capacity beyond a small overhead, it is the ECS and Kubernetes default, and its weakness is that during the roll you are running two versions simultaneously — so the new version must be backward compatible with the old one's database schema and message formats. Rollback means rolling forward to the previous revision, which takes as long again. **Blue/green** stands up a complete second environment, tests it, and switches traffic at the load balancer. Rollback is instantaneous because the old environment is still there, and the cost is double capacity during the switch plus real difficulty when there is a stateful database behind both. **Canary** sends a small percentage to the new version, watches the error rate and latency, and either proceeds or aborts automatically — the safest of the three and the only one that catches problems your tests did not, at the price of needing good enough metrics to make the decision on. In practice: canary for anything user-facing, rolling for internal services, blue/green when an instant rollback is worth the duplicate capacity. And in all three, decouple schema changes from code changes — expand, migrate, contract — because no deployment strategy saves you from a migration that only the new version understands.

**Deployment safety, declared**

```yaml
# ECS: rolling, with the circuit breaker doing the rollback for you
Service:
  Type: AWS::ECS::Service
  Properties:
    DesiredCount: 3
    DeploymentConfiguration:
      MinimumHealthyPercent: 100      # add before removing
      MaximumPercent: 200
      DeploymentCircuitBreaker:
        Enable: true
        Rollback: true                # failed health checks -> previous revision

# Lambda: canary, with an alarm that aborts the shift
Function:
  Type: AWS::Serverless::Function
  Properties:
    AutoPublishAlias: live
    DeploymentPreference:
      Type: Canary10Percent5Minutes   # 10% for 5 min, then everything
      Alarms:
        - !Ref ErrorRateAlarm         # if this fires, traffic snaps back
      Hooks:
        PreTraffic: !Ref SmokeTestFunction
```

```bash
# never run `deploy` blind - look at the diff first
aws cloudformation deploy \
  --template-file infra.yaml --stack-name prod-api \
  --no-execute-changeset            # creates the change set, does not run it

aws cloudformation describe-change-set \
  --change-set-name arn:aws:cloudformation:... \
  --query 'Changes[].ResourceChange.{Action:Action,Type:ResourceType,
           Id:LogicalResourceId,Replace:Replacement}' --output table
# "Replace: True" on a database is the line that ends careers - read it

# has anyone been clicking in the console?
aws cloudformation detect-stack-drift --stack-name prod-api
aws cloudformation describe-stack-resource-drifts --stack-name prod-api \
  --stack-resource-drift-status-filters MODIFIED DELETED
```

> **Tip**
>
> **Split stacks by rate of change, not by team.** Network and DNS change once a year; databases change a few times a year; the application changes hourly. Putting them in one stack means every application deploy carries the risk of touching the VPC, and a failed rollback can wedge everything. Three stacks, with outputs exported between them, makes the blast radius of a deployment match its actual scope.

> **Warning**
>
> **Put `DeletionPolicy: Retain` on everything that holds data** — databases, S3 buckets, EFS filesystems — before you need it. Renaming a logical ID, changing a property that requires replacement, or deleting a stack will otherwise take the data with it, and CloudFormation will do it obediently and quickly. A retained orphan resource is a small annoyance; a deleted production database is not.

<a id="14-resilience"></a>

## 14. Building Things That Survive

> **In plain words**
>
> **In plain English**
>
> Things break on AWS as a matter of routine — a server dies, a zone goes dark, a dependency gets slow. Resilience is designing so that none of those becomes an outage: spread copies across Availability Zones, health-check everything, set timeouts so a slow call cannot hang the whole system, retry sensibly, and actually test that your backups restore.

- **Assume** `everything fails`
- **Retry** `with jitter`
- **Timeout** `always`
- **Idempotency** `not optional`

Werner Vogels' line — "everything fails, all the time" — is not pessimism, it is a design instruction. Instances are terminated without warning, Availability Zones lose power, APIs throttle, networks partition, and DNS caches lie. A resilient system is not one where these do not happen; it is one where they happen and the user does not notice. Four techniques do most of the work, and three of them are in your application code rather than your infrastructure.

> **Analogy** 🚪
>
> **Picture it — a queue at a door that has jammed**
>
> Everyone pushes at once, which jams it harder. That is a retry storm. If instead each person waits a random few seconds before trying again, the pressure drops and the door opens. If someone notices the door is broken and starts directing people to the side entrance without anyone even touching the handle, that is a **circuit breaker**. And if the side entrance leads to a smaller room with fewer facilities but people can still get in, that is **graceful degradation** — which is almost always better than a locked building and an apology.

> **Interactive animation:** `retry-backoff` — rendered by the page script in the HTML version.

- **Strength — the SDKs already do the hard part** Every AWS SDK implements exponential backoff with jitter and sensible retry classification by default. You inherit correct behaviour for AWS calls for free — the work is applying the same discipline to calls between *your own* services, where nobody has done it for you.
- **Weakness — retries without budgets amplify outages** A retry at every layer of a five-service call chain means three attempts each, which is 243 requests hitting the struggling service at the bottom. Retry at one layer, cap the total time, and shed load rather than queueing it forever.

**Interview question**

*Design a payment endpoint that is safe to retry.*

The requirement is **idempotency**: the same logical request submitted twice must charge once. Have the client generate an idempotency key — a UUID it creates before the first attempt and reuses for every retry of that same intent. On the server, write that key to DynamoDB with `attribute_not_exists(pk)` as a condition *before* doing any work. If the write succeeds you are the first attempt: perform the charge, then store the result against the key. If the write fails with a conditional check exception you are a duplicate: return the stored result rather than charging again. The details that separate a good answer from a great one are the failure cases — put the record in a `PENDING` state first so a crash mid-charge does not let a retry double-charge; give the record a TTL so the table does not grow forever; and make sure the key is scoped per customer so two customers cannot collide. Then layer the ordinary hygiene on top: a timeout on the downstream call, retries with jitter, a circuit breaker so a dead payment provider fails fast instead of consuming every worker thread.

**Idempotency key, conditional write, stored result**

```python
import time
import boto3
from botocore.exceptions import ClientError

table = boto3.resource("dynamodb").Table("idempotency")

def charge(customer_id: str, amount: int, idem_key: str) -> dict:
    pk = f"{customer_id}#{idem_key}"          # scoped: no cross-customer collision
    try:
        table.put_item(
            Item={
                "pk": pk,
                "state": "PENDING",
                "ttl": int(time.time()) + 86_400,
            },
            ConditionExpression="attribute_not_exists(pk)",
        )
    except ClientError as e:
        if e.response["Error"]["Code"] != "ConditionalCheckFailedException":
            raise
        # Someone got here first. Either it finished, or it is still running.
        existing = table.get_item(Key={"pk": pk})["Item"]
        if existing["state"] == "DONE":
            return existing["result"]         # the whole point: charge once
        raise RetryLater("charge already in progress")

    result = payment_provider.charge(customer_id, amount, timeout=5)

    table.update_item(
        Key={"pk": pk},
        UpdateExpression="SET #s = :done, #r = :res",
        ExpressionAttributeNames={"#s": "state", "#r": "result"},
        ExpressionAttributeValues={":done": "DONE", ":res": result},
    )
    return result
```

```javascript
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, GetCommand }
  from "@aws-sdk/lib-dynamodb";

// The SDK's own retry behaviour, made explicit. This is already the
// default - the value of knowing it is applying the same shape to
// calls to YOUR services, where nobody configured it for you.
const ddb = DynamoDBDocumentClient.from(
  new DynamoDBClient({
    region: "us-east-1",
    maxAttempts: 3,                 // total attempts, not extra retries
    requestHandler: { requestTimeout: 3000 },
  })
);

export async function charge(customerId, amount, idemKey) {
  const pk = `${customerId}#${idemKey}`;
  try {
    await ddb.send(new PutCommand({
      TableName: "idempotency",
      Item: { pk, state: "PENDING", ttl: Math.floor(Date.now() / 1000) + 86400 },
      ConditionExpression: "attribute_not_exists(pk)",
    }));
  } catch (err) {
    if (err.name !== "ConditionalCheckFailedException") throw err;
    const { Item } = await ddb.send(
      new GetCommand({ TableName: "idempotency", Key: { pk } })
    );
    if (Item?.state === "DONE") return Item.result;
    throw new Error("charge already in progress");
  }
  // ... perform the charge, then mark DONE ...
}
```

> **Key idea**
>
> **The four habits, in order of value.** **Timeouts on everything** — a call with no timeout is a thread you will never get back, and the default in most HTTP clients is "forever". **Retries with jitter**, at one layer only, with a total time budget. **Idempotency**, because at-least-once delivery and retries both guarantee duplicates. And **graceful degradation** — a page that renders without the recommendations panel beats a page that does not render.

> **Interview**
>
> **Say the numbers out loud when you are asked about resilience.** **RTO** is how long you may be down; **RPO** is how much data you may lose. They drive the architecture completely: RPO of zero means synchronous replication and therefore Multi-AZ or Aurora. RTO of minutes rules out restoring from a snapshot. RTO of seconds across Regions means active/active, which means conflict resolution, which is a substantial project. Candidates who ask for the RTO and RPO before proposing a design are immediately distinguishable from candidates who propose multi-Region for everything.

<a id="15-basic-recap"></a>

## 15. Basic Recap — The Whole Thing on One Page

Everything above, compressed to what you would want on a card during an interview or an incident.

<a id="the-services-that-matter"></a>

### The services that matter, and the one line each

| Need | Service | The thing to remember |
| --- | --- | --- |
| Store objects | S3 | 11 nines, flat namespace, lifecycle rules save most of the bill |
| Run a function | Lambda | One request per sandbox; memory buys CPU; 15-minute ceiling |
| Run a container | ECS Fargate | No instances to patch; circuit breaker rolls back for you |
| Run a VM | EC2 + ASG | Spread across 3 AZs; Graviton and Spot are the cheap wins |
| Relational data | RDS / Aurora | Multi-AZ for availability, replicas for reads; neither is a backup |
| Key-value at scale | DynamoDB | Design keys from access patterns; a hot partition throttles the table |
| Cache | ElastiCache | Removes read load rather than absorbing it |
| Buffer work | SQS | At-least-once; visibility timeout ≥ 6× handler timeout; always a DLQ |
| Route events | EventBridge | Content-based rules; the publisher never learns who listens |
| Orchestrate steps | Step Functions | Retries, branches and compensation you do not hand-roll |
| Balance traffic | ALB / NLB | ALB reads HTTP; NLB is layer 4 with a static IP |
| Serve globally | CloudFront | Helps even at a 0% hit ratio; version filenames instead of invalidating |
| Resolve names | Route 53 | Alias records, always; failover takes minutes, not seconds |
| See what happened | CloudWatch, X-Ray, CloudTrail | Metrics, traces, and who called what — three different questions |
| Encrypt | KMS | Envelope encryption; a customer managed key gives you a kill switch |
| Hold secrets | Secrets Manager | Reference the ARN, never the value; rotation is configuration |
| Define it all | CloudFormation / CDK | Change sets before deploys; `DeletionPolicy: Retain` on data |

<a id="the-rules"></a>

### The rules that apply everywhere

- **Spread across three AZs, always** It is the cheapest availability you will ever buy, and it is the failure AWS actually has.
- **Roles, never access keys** Every runtime can receive one automatically. A static key in a config file is a finding waiting to be written up.
- **Deny by default; one Deny beats every Allow** If adding admin does not fix it, you are fighting an explicit Deny — SCP, resource policy, or boundary.
- **Everything is retried, so make everything idempotent** At-least-once delivery is the norm, not the exception.
- **Watch data transfer, not just compute** NAT Gateway processing and cross-AZ traffic are where unexplained bills live.
- **Managed is not backed up** Multi-AZ, replicas and versioning replicate your mistakes faithfully. Test a restore.
- **An account is the only real blast-radius boundary** Separate environments into separate accounts before you need to.
- **Console changes create drift** The template stops describing reality and the next deploy surprises you.

<a id="the-six-pillars"></a>

### The Well-Architected pillars as questions

```text
Operational excellence → Can we deploy on a Friday? Do we know it broke?
                Security → If this credential leaks, how far does it reach?
                Reliability → What happens when one AZ disappears right now?
                Performance efficiency → Are we using the right service, or the familiar one?
                Cost optimisation → What are we paying for while nobody is using it?
                Sustainability → Right-sized, Graviton, and turned off out of hours?
```

> **Interview**
>
> **How to use this in a system design interview.** Ask for the scale, the RTO and the RPO before you draw anything. Start with the simplest thing that works — ALB, Auto Scaling group across three AZs, RDS Multi-AZ, S3 and CloudFront — and add complexity only when a stated requirement forces it. Say out loud where the state lives and how it survives a failure. Name a trade-off for every choice, because "DynamoDB, since the access pattern is a single lookup by user ID, and I accept that a new query pattern later means a GSI" is a far better answer than "DynamoDB, it scales". And when you do not know a service's limit, say so and say how you would find out.

<a id="where-to-go-next"></a>

### Where to go next

1. [**Level 2 — Advanced**](#advanced) — continue right below on this page for 37 deeper sections: Organizations, SCPs and RCPs, IAM policy evaluation in full, VPC connectivity including Transit Gateway and PrivateLink, EC2 instance families and storage, EFS and FSx, Aurora and DynamoDB modelling, containers and Kubernetes, Step Functions, streaming and analytics, Generative AI on Amazon Bedrock, Multi-Region Disaster Recovery, security services, CI/CD, and a pattern-recognition playbook for design interviews.
2. [**All AWS courses**](aws-courses.html) on TechToday.
3. [**The AWS Well-Architected Framework**](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) — short, readable, and the source of the questions every AWS design review will ask you.
4. [**The Amazon Builders' Library**](https://aws.amazon.com/builders-library/) — how Amazon actually implements timeouts, retries, health checks and deployments. The articles on jitter, load shedding and workload isolation are among the best free distributed-systems writing anywhere.
5. [**Overview of Amazon Web Services**](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html) — the official one-paragraph description of every service, useful for placing the hundred and eighty services this page deliberately ignored.
### You can now…

1. **Choose where workloads live** — place services across multiple Availability Zones in a Region and reason about inter-AZ vs cross-Region latency and data-transfer costs.
2. **Authorise safely with IAM** — read a policy evaluation outcome, prefer temporary IAM Roles over static access keys, and diagnose `AccessDenied` errors methodically.
3. **Operate AWS from code and the terminal** — configure AWS CLI profiles, use `boto3` or the AWS SDK with the default credential chain, and verify your active identity with `aws sts get-caller-identity`.
4. **Design a standard VPC** — separate public and private subnets, route outbound traffic cleanly, and wire Security Groups without exposing databases to the internet.
5. **Pick the right core service** — choose between S3, Lambda, ECS Fargate, EC2, RDS/Aurora, DynamoDB, ALB, CloudFront, SQS, SNS, and EventBridge based on access patterns and operational overhead.
6. **Run and debug in production** — ship infrastructure with IaC, monitor golden signals in CloudWatch, encrypt with KMS, and design for failure.

<a id="advanced"></a>

## Advanced

Internals, edge cases, multi-account governance, networking, storage, data, generative AI, multi-Region disaster recovery, and operating AWS at production scale.

<a id="unit-4"></a>

## Unit 4 — Multi-Account Governance & IAM Internals

Moving beyond a single account: edge infrastructure, Organizations with SCPs and RCPs, the full IAM evaluation engine, and modern keyless federation.

<a id="16-global-infrastructure"></a>

## 16. Global Infrastructure in Depth — Edge, Local Zones & Outposts

> **In plain words**
>
> **In plain English**
>
> Where AWS physically is. A **Region** is a city you choose to run in; an **Availability Zone** is one of several independent buildings in that city; **edge locations** are hundreds of small outposts near users that only do caching and DNS. Picking the right level is what decides your latency, your resilience and a surprising share of your bill.

AWS's physical layout is a three-level hierarchy plus an edge network, and every availability and latency decision you make is really a decision about which level to operate at.

> **Interactive animation:** `regions-az` — rendered by the page script in the HTML version.

<a id="16-1-regions"></a>

### 16.1 Regions

A Region is a named geographic area (`us-east-1`, `eu-central-1`, `ap-southeast-2`) containing at least three Availability Zones. Regions are **isolated by design**: separate API endpoints, separate control planes, separate capacity pools, separate physical infrastructure. Data does not leave a Region unless you configure a mechanism that moves it — cross-Region replication, a global table, a backup copy.

Two Regions have properties worth knowing. `us-east-1` (N. Virginia) is the oldest and largest; it hosts the control planes of several global services, which is why an IAM change, a CloudFront distribution update, or a Route 53 record change involves `us-east-1` regardless of where you live. It is also where new services land first and where capacity constraints bite last. `us-west-2` (Oregon) is the usual second choice, being similarly complete and slightly cheaper for some services.

Choosing a Region comes down to four questions, in this order: **where are the users** (latency), **where must the data live** (regulation, data residency), **is the service available there** (new services roll out over months), and **what does it cost** (prices differ by 10–40% between Regions for the same instance).

<a id="16-2-azs"></a>

### 16.2 Availability Zones

An Availability Zone is one or more discrete datacentres with independent power, cooling and physical security, connected to the other AZs in the Region by dedicated, redundant, low-latency fibre. The design target is that a single event — a flood, a fire, a power failure, a transformer explosion — affects one AZ and no others. Inter-AZ latency is typically under two milliseconds, which is the number that makes synchronous replication practical.

The mapping between an AZ *name* and a physical AZ is randomised per account. Your `us-east-1a` and another account's `us-east-1a` are usually different datacentres, and AWS does this deliberately so that "the first one in the list" does not become everyone's default. The stable identifier is the **AZ ID** (`use1-az1`…), which *is* consistent across accounts and is what you must use when coordinating placement between accounts.

| Scope | Examples | What you must do about failure |
| --- | --- | --- |
| Zonal | EC2 instance, EBS volume, subnet, RDS instance, ElastiCache node | Run more than one, in different AZs, behind something that distributes |
| Regional | S3, DynamoDB, SQS, Lambda, ECS, KMS, ELB | Nothing — AWS already spreads it across AZs for you |
| Global | IAM, Route 53, CloudFront, WAF (for CloudFront), Organizations | Nothing, but notice the `us-east-1` control-plane dependency |

<a id="16-3-edge"></a>

### 16.3 The edge network, Local Zones and Outposts

Outside the Region hierarchy sits a much larger network of **edge locations** — over 600 points of presence, in far more cities than there are Regions. You do not run code on them in the general sense; they run CloudFront, Route 53, AWS Global Accelerator, AWS Shield, and the small edge compute runtimes (CloudFront Functions and Lambda@Edge). Their purpose is to terminate the user's connection close to them and carry the traffic onward over AWS's own backbone, which is faster and far more predictable than the public internet.

- **Local Zones** place compute, storage and networking in a metro area far from the parent Region, for single-digit-millisecond latency to that city — used for real-time gaming, media production and interactive workloads.
- **Wavelength Zones** do the same inside telecom providers' 5G networks.
- **Outposts** is AWS hardware installed in *your* datacentre, running the same APIs, for workloads that genuinely cannot leave the building.
- **Global Accelerator** gives you two static anycast IPs at the edge that route traffic over the AWS backbone to regional endpoints — the answer when you need a static IP *and* global routing *and* fast failover, which CloudFront and DNS cannot provide together.

> **Key idea**
>
> **The default architecture on AWS is multi-AZ, single-Region.** It handles the failure mode AWS actually experiences, costs almost nothing extra, and requires no application changes. Multi-Region is a different order of problem — data replication, conflict resolution, split-brain, doubled cost and doubled operational surface — and it should be driven by a stated RTO/RPO or a regulatory requirement, never by ambition.

<a id="17-accounts-and-organizations"></a>

## 17. Accounts, Organizations & Landing Zones

> **In plain words**
>
> **In plain English**
>
> An AWS **account** is a sealed box: its own resources, its own permissions, its own bill. Real companies do not use one giant account — they use many (dev, prod, security) so a mistake in one cannot spill into another. **Organizations** groups those accounts under one bill with company-wide rules nobody can override, and a **landing zone** is the ready-made starting layout for all of it.

An AWS **account** is the fundamental container: a namespace for resources, a boundary for IAM, a unit of billing, and — most importantly — the only truly hard isolation boundary AWS offers. Everything inside an account can potentially reach everything else inside it, subject to IAM. Nothing crosses an account boundary without an explicit grant on both sides. Multi-account is therefore not an enterprise nicety; it is the primary security control.

<a id="17-1-organizations"></a>

### 17.1 AWS Organizations

**Organizations** groups accounts into a tree: a management account at the root, **organizational units** (OUs) below it, and member accounts in the OUs. It gives you three things: consolidated billing (volume discounts and Savings Plans apply across the whole organisation), centralised account creation, and **service control policies**.

```text
Root
                ├── Security OU
                │ ├── log-archive (immutable CloudTrail + Config destination)
                │ └── security-tooling (GuardDuty, Security Hub, Detective admin)
                ├── Infrastructure OU
                │ ├── network (Transit Gateway, shared VPCs, Route 53 zones)
                │ └── shared-services (CI runners, artifact registries)
                ├── Workloads OU
                │ ├── Prod OU → payments-prod, web-prod, data-prod
                │ └── NonProd OU → payments-dev, web-dev, sandbox-alice
                └── Suspended OU (SCP denying everything, for accounts being closed)

                Management account: Organizations, billing. NO workloads. SCPs do not apply to it.
```

<a id="17-2-scps"></a>

### 17.2 Service control policies

An SCP looks like an IAM policy and behaves completely differently in one respect: **it never grants anything**. It sets the maximum set of permissions available to principals in an account. The effective permission is the intersection of the SCP and the identity policy, so an account with `AdministratorAccess` and an SCP denying `us-east-1` simply cannot use `us-east-1`. Two more properties matter: SCPs do *not* apply to the management account (a strong argument for keeping no workloads in it), and they do not apply to service-linked roles.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "RegionFence",
      "Effect": "Deny",
      "NotAction": [
        "iam:*", "organizations:*", "route53:*", "cloudfront:*",
        "support:*", "sts:*", "budgets:*", "waf:*"
      ],
      "Resource": "*",
      "Condition": {
        "StringNotEquals": { "aws:RequestedRegion": ["eu-west-1", "eu-central-1"] }
      }
    },
    {
      "Sid": "ProtectSecurityControls",
      "Effect": "Deny",
      "Action": [
        "cloudtrail:StopLogging", "cloudtrail:DeleteTrail",
        "guardduty:DeleteDetector", "config:DeleteConfigurationRecorder"
      ],
      "Resource": "*"
    },
    {
      "Sid": "RequireImdsV2",
      "Effect": "Deny",
      "Action": "ec2:RunInstances",
      "Resource": "arn:aws:ec2:*:*:instance/*",
      "Condition": {
        "StringNotEquals": { "ec2:MetadataHttpTokens": "required" }
      }
    }
  ]
}
```

> **Warning**
>
> The `NotAction` exclusion list in the region-fence policy is not optional decoration. Global services are addressed through `us-east-1`, so a naive `aws:RequestedRegion` deny will break IAM, Route 53, CloudFront and Support for the entire account. This particular SCP has locked more people out of their own organisations than any other.

<a id="17-3-landing-zone"></a>

### 17.3 Landing zones and Control Tower

A **landing zone** is the pre-built account structure a team starts from: OUs, SCPs, centralised CloudTrail and Config into a dedicated log-archive account, GuardDuty enabled organisation-wide, IAM Identity Center for human access, a network account owning the Transit Gateway, and a repeatable process for vending new accounts. **AWS Control Tower** builds and maintains one of these with guardrails you can extend; **Account Factory for Terraform** or a similar pipeline does the same if you prefer to own the code.

Three services make multi-account tolerable rather than tedious:

- **IAM Identity Center** — one login for humans, federated from your identity provider, granting time-limited role sessions in whichever accounts a user is entitled to. This is what replaces IAM users entirely.
- **Resource Access Manager (RAM)** — shares specific resources across accounts: subnets from a central network account, Transit Gateways, Route 53 Resolver rules, License Manager configurations. Sharing subnets means workload accounts get networking without each one owning a VPC.
- **Delegated administration** — lets a member account (not the management account) administer GuardDuty, Security Hub, Config and others organisation-wide, so the management account can stay locked down and unused.

> **Tip**
>
> **Start with four accounts even as a team of two:** management (billing only, no workloads), production, development, and log-archive. It costs nothing — accounts are free, you pay only for resources — and it means a mistake in development physically cannot reach production. Retrofitting this separation onto a single account with two years of resources in it is a genuinely large project.

<a id="17-4-rcps"></a>

### 17.4 Resource Control Policies (RCPs)

Service Control Policies restrict what **principals** in your member accounts can do, but they do not govern requests coming from **external** principals (outside your Organization) hitting a misconfigured resource policy on an S3 bucket, SQS queue, or KMS key. **Resource Control Policies (RCPs)** close that gap: they attach at the Organization root, OU, or account level and establish a maximum permission boundary on the *resources* themselves — even against external callers.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "EnforceOrgOnlyResourceAccess",
      "Effect": "Deny",
      "Principal": "*",
      "Action": ["s3:*", "sqs:*", "kms:*"],
      "Resource": "*",
      "Condition": {
        "StringNotEqualsIfExists": {
          "aws:PrincipalOrgID": "o-a1b2c3d4e5"
        },
        "BoolIfExists": {
          "aws:PrincipalIsAWSService": "false"
        }
      }
    }
  ]
}
```

```bash
# Attach an RCP to the Production OU so no bucket or queue can be opened to outside accounts
aws organizations attach-policy   --policy-id p-rcp12345   --target-id ou-prod-98765
# (no output on success; exit code 0)
```

<a id="18-iam-policies"></a>

## 18. IAM Policies & the Evaluation Engine

> **In plain words**
>
> **In plain English**
>
> Permissions on AWS are written as short JSON rules: *who* may do *what* to *which thing*, *under what conditions*. This section is the exact order AWS checks those rules in. Two facts carry most of it: nothing is allowed unless a rule allows it, and one explicit "deny" anywhere beats every allow. Learn the order once and you can debug any "Access Denied" on the platform.

This section is the single highest-value piece of AWS knowledge there is, because every access problem on the platform — and every access *control* you design — reduces to it. Run all four variants of the animation before reading on.

> **Interactive animation:** `iam-evaluation` — rendered by the page script in the HTML version.

<a id="18-1-policy-types"></a>

### 18.1 The seven policy types

| Type | Attached to | Can grant? | Purpose |
| --- | --- | --- | --- |
| Identity-based | User, group, role | Yes | What this principal may do |
| Resource-based | Bucket, key, queue, function, API | Yes | Who may touch this resource — including other accounts |
| Permissions boundary | User or role | No | The ceiling on what that identity may ever be granted |
| Service control policy | OU or account | No | The ceiling for the whole account |
| Resource control policy | OU or account | No | The ceiling on resource-based policies in the account |
| Session policy | Passed at `AssumeRole` | No | Narrow a session below the role's own permissions |
| VPC endpoint policy | An interface or gateway endpoint | No | What may be done *through* this endpoint |

<a id="18-2-evaluation"></a>

### 18.2 The evaluation order, precisely

1. **Deny sweep.** Any explicit `Deny` in *any* applicable policy ends the evaluation. Final.
2. **SCPs and RCPs.** If an Organizations policy does not allow the action, deny.
3. **Resource-based policy.** An `Allow` here can be sufficient on its own for same-account access to most services, and is *required* for cross-account access.
4. **Identity-based policy.** An `Allow` matching action, resource and conditions.
5. **Permissions boundary.** If present, it must also allow the action.
6. **Session policy.** If present, it must also allow the action.
7. Otherwise, **implicit deny**.

The rule to carry: **a request is allowed only if every applicable gate allows it and no gate denies it.** Permissions are an intersection. This is why an admin-level identity policy is powerless against an SCP, and why granting more permissions never fixes an explicit deny.

**Cross-account access requires two sides.** The resource's policy must allow the external principal, *and* the external principal's identity policy must allow the action. One without the other fails. This symmetry is deliberate: it means no other account can grant itself access to your resources, and you cannot accidentally grant access that the other account's administrator has not also approved.

<a id="18-3-conditions"></a>

### 18.3 Conditions, where policies get interesting

Without conditions a policy is a blunt on/off switch. With them you can express real security requirements. The condition keys worth memorising:

| Key | Meaning | Typical use |
| --- | --- | --- |
| `aws:PrincipalOrgID` | The caller's AWS Organization | Restrict a bucket to your own organisation without listing accounts |
| `aws:SourceVpce` | The VPC endpoint the request came through | Force S3 access to stay on the private network |
| `aws:SourceIp` | Public IP of the caller | Office-only administration (breaks for VPC-endpoint traffic) |
| `aws:MultiFactorAuthPresent` | MFA used for this session | Require MFA for deletes and IAM changes |
| `aws:RequestedRegion` | Target Region of the call | Region fencing in SCPs |
| `aws:PrincipalTag/*`, `aws:ResourceTag/*` | Tags on the caller or the resource | Attribute-based access control |
| `aws:SourceArn`, `aws:SourceAccount` | The resource on whose behalf a service is calling | Confused-deputy protection in service trust policies |
| `s3:x-amz-server-side-encryption` | Encryption header on a PUT | Reject unencrypted uploads |

**Attribute-based access control** deserves a moment, because it is how you avoid a policy per team. Tag the role with `team=analytics`, tag the resources with `team=analytics`, and write one policy that says "allow if the tags match". Adding a new team then requires no policy change at all.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AbacOnlyYourTeamsResources",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::acme-data/*",
      "Condition": {
        "StringEquals": {
          "aws:PrincipalTag/team": "${aws:ResourceTag/team}"
        }
      }
    },
    {
      "Sid": "DenyAnythingNotOnTheOrgNetwork",
      "Effect": "Deny",
      "Action": "s3:*",
      "Resource": ["arn:aws:s3:::acme-data", "arn:aws:s3:::acme-data/*"],
      "Condition": {
        "StringNotEquals": { "aws:SourceVpce": "vpce-0abc123def456" },
        "Bool": { "aws:ViaAWSService": "false" }
      }
    }
  ]
}
```

> **Warning**
>
> **Condition operators have a subtlety that produces silent holes.** If the condition key is *absent* from a request, a `StringNotEquals` deny will not match — the statement simply does not apply, and the request sails through. That is why the deny above adds `aws:ViaAWSService`: without it you also block AWS services acting on your behalf. When writing a deny based on a condition key, always ask "what happens when this key is not present at all?" and add a `Null` check if the answer is wrong.

<a id="18-4-debugging"></a>

### 18.4 A procedure for debugging AccessDenied

1. `aws sts get-caller-identity` — confirm which principal is actually making the call. A surprising share of these end here.
2. Read the error carefully. AWS increasingly names the cause: "with an explicit deny in a service control policy", "with an explicit deny in a resource-based policy", "because no identity-based policy allows".
3. Run `iam simulate-principal-policy` for the exact action and resource ARN. It reports the decision and the matching statements.
4. If the simulator says allow but reality says deny, the cause is outside identity policies: SCP, resource policy, permissions boundary, VPC endpoint policy, or a KMS key policy.
5. Look in CloudTrail for the event. The `errorCode` and `errorMessage` are recorded, along with the exact principal ARN and the request parameters.
6. Check the ARN granularity — bucket versus object, table versus index, function versus alias.
7. Check whether the target is encrypted with a KMS key whose *key policy* does not include your principal. An `AccessDenied` from KMS reads exactly like one from S3.

> **Interview**
>
> **A very common interview question:** "You have `AdministratorAccess` and still get `AccessDenied`. Name three causes." Good answers: an explicit `Deny` in an SCP; a resource policy that denies (an S3 bucket restricted to a VPC endpoint); a permissions boundary on the role; a KMS key policy that omits you; or an operation that only the root user can perform. Naming the evaluation order while you answer is what turns a correct answer into an impressive one.

<a id="19-iam-roles"></a>

## 19. IAM Roles, Federation & Identity Center

> **In plain words**
>
> **In plain English**
>
> How you actually get that temporary badge. A role carries a short note saying who is allowed to borrow it, and **STS** is the desk that hands out the badge for a few hours. **Federation** means your existing company login (Okta, Entra ID, Google) or your CI system can borrow one too — so nobody needs a permanent AWS password, and access disappears the moment someone leaves the company.

A role is a permission set with a **trust policy** instead of credentials. The trust policy is a resource-based policy on the role that answers "who may assume me?" — and it is evaluated independently of the assumer's own permissions. Both sides must agree.

> **Interactive animation:** `assume-role` — rendered by the page script in the HTML version.

<a id="19-1-trust-policies"></a>

### 19.1 Trust policies by scenario

```javascript
// An AWS service assuming the role (Lambda execution role)
{ "Effect": "Allow",
  "Principal": { "Service": "lambda.amazonaws.com" },
  "Action": "sts:AssumeRole" }

// A third-party vendor. The ExternalId prevents the confused-deputy problem:
// without it, the vendor could be tricked into using its own role to access
// YOUR account on behalf of a different customer.
{ "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::999999999999:root" },
  "Action": "sts:AssumeRole",
  "Condition": { "StringEquals": { "sts:ExternalId": "acme-9f3c1a77-unique" } } }

// GitHub Actions via OIDC - no stored credentials at all.
// The sub condition is the security boundary: scope it to repo AND ref,
// or any workflow in any branch of that repo can deploy to production.
{ "Effect": "Allow",
  "Principal": { "Federated": "arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com" },
  "Action": "sts:AssumeRoleWithWebIdentity",
  "Condition": {
    "StringEquals": {
      "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
      "token.actions.githubusercontent.com:sub": "repo:acme/api:ref:refs/heads/main"
    } } }

// Cross-account, restricted to one role and requiring MFA
{ "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::111111111111:role/deployer" },
  "Action": "sts:AssumeRole",
  "Condition": { "Bool": { "aws:MultiFactorAuthPresent": "true" } } }
```

> **Warning**
>
> **`"Principal": {"AWS": "arn:aws:iam::111111111111:root"}` does not mean the root user.** It means "delegate to account 111111111111", allowing that account's administrators to grant the permission to any of their principals. That is often what you want for a partner account and rarely what you want inside your own organisation, where naming the specific role ARN is tighter and just as easy.

<a id="19-2-sts"></a>

### 19.2 The STS operations

| Operation | Caller | Max duration |
| --- | --- | --- |
| `AssumeRole` | An existing AWS principal | Up to the role's max session duration (1–12 h) |
| `AssumeRoleWithWebIdentity` | Holder of an OIDC token (GitHub, Cognito, EKS) | Up to 12 h |
| `AssumeRoleWithSAML` | Holder of a SAML assertion (ADFS, Okta) | Up to 12 h |
| `GetSessionToken` | An IAM user adding MFA to a session | Up to 36 h |
| `GetFederationToken` | Creating a restricted session for a custom broker | Up to 36 h |

**Role chaining** — assuming role A, then using A to assume role B — works, but caps the session at one hour regardless of the roles' configured maximum. This catches long CI pipelines that chain roles and then fail an hour in with an expired token, and the failure is usually blamed on the wrong thing.

<a id="19-3-identity-center"></a>

### 19.3 IAM Identity Center

**IAM Identity Center** (formerly AWS SSO) is the answer for human access across a multi-account organisation. You connect an identity source (its own directory, Active Directory, or an external IdP like Okta or Entra ID), define **permission sets** — which are templates that become IAM roles in each account — and assign groups to (account, permission set) pairs. Users get a portal listing the accounts and roles available to them, and `aws sso login` gives the CLI a browser-based login with short-lived credentials.

```bash
# One-time configuration, then a browser login whenever the session expires
aws configure sso
# SSO start URL: https://d-1234567890.awsapps.com/start
# SSO region: eu-west-1
# then pick account + role, and name the profile

aws sso login --profile prod-admin
aws s3 ls --profile prod-admin

# ~/.aws/config - note there is no secret anywhere on this machine
# [profile prod-admin]
# sso_session = acme
# sso_account_id = 123456789012
# sso_role_name = AdministratorAccess
# region = eu-west-1
```

> **Key idea**
>
> **The end state to aim for: zero IAM users in the entire organisation.** Humans authenticate through Identity Center, workloads receive roles from their runtime, CI federates via OIDC, and external partners use cross-account roles with an `ExternalId`. Every credential in the system then has an expiry, which converts the whole class of "leaked key" incidents into a time-boxed problem.

<a id="19-4-oidc-and-pod-identity"></a>

### 19.4 GitHub Actions OIDC & EKS Pod Identity

Two modern federation patterns eliminate the last remaining long-lived IAM keys in CI/CD and Kubernetes:

1. **GitHub Actions OIDC (`AssumeRoleWithWebIdentity`)** — Register `https://token.actions.githubusercontent.com` as an IAM OIDC identity provider and trust it from a deploy role with a strict `sub` condition (`repo:my-org/my-repo:ref:refs/heads/main`). GitHub mints a short-lived signed JWT per workflow run; AWS STS exchanges it for temporary credentials. Zero static secrets in GitHub Settings.
2. **EKS Pod Identity** — The successor to IRSA (IAM Roles for Service Accounts). Instead of creating an OIDC provider per cluster and annotating Kubernetes ServiceAccounts, you create a single **Pod Identity Association** mapping `(cluster, namespace, service-account) → IAM Role`, and trust `pods.eks.amazonaws.com` in the role's trust policy. The EKS Pod Identity Agent automatically injects short-lived credentials into matching pods, and roles are reusable across multiple clusters without editing the trust policy.

```bash
# Associate a Kubernetes ServiceAccount with an IAM role using EKS Pod Identity
aws eks create-pod-identity-association   --cluster-name prod-eks   --namespace payments   --service-account checkout-sa   --role-arn arn:aws:iam::123456789012:role/checkout-prod
# {
#     "association": {
#         "clusterName": "prod-eks",
#         "namespace": "payments",
#         "serviceAccount": "checkout-sa",
#         "roleArn": "arn:aws:iam::123456789012:role/checkout-prod",
#         "associationId": "a-0123456789abcdef0"
#     }
# }
```

<a id="unit-5"></a>

## Unit 5 — Networking in Depth

Packet-level VPC mechanics: CIDR planning, route tables, NAT vs PrivateLink economics, stateless vs stateful firewalls, and multi-VPC / hybrid topologies.

<a id="20-vpc-fundamentals"></a>

## 20. VPC Fundamentals — CIDR, Subnets & Route Tables

> **In plain words**
>
> **In plain English**
>
> A VPC is your own private network inside AWS. You pick a block of IP addresses for it, carve that block into **subnets** (one per building, so per Availability Zone), and give each subnet a **route table** — a short list of "traffic for here goes there". A subnet is "public" purely because its route table points at the internet gateway; there is no other switch.

A **Virtual Private Cloud** is a software-defined network inside a Region. It is not a virtual switch and there is no real router — the whole thing is implemented in the hypervisor and the network fabric, which is why a route table change takes effect instantly across thousands of instances and why there is no device to run out of capacity. What you configure is a set of declarations that the fabric enforces.

> **Interactive animation:** `vpc-anatomy` — rendered by the page script in the HTML version.

<a id="20-1-addressing"></a>

### 20.1 Addressing

A VPC has a primary IPv4 CIDR block between `/16` (65,536 addresses) and `/28` (16). You may add secondary CIDRs later, but you cannot change or shrink the primary one, and you cannot renumber a subnet. Use RFC 1918 space — `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` — and plan the whole organisation's allocation before you create the second VPC, because **two VPCs with overlapping ranges can never be peered or attached to the same Transit Gateway**. IP Address Manager (IPAM) exists to do this allocation for you and is worth adopting early.

Every subnet loses five addresses: the network address, the VPC router, the DNS resolver (base + 2), one reserved for future use, and the broadcast address. A `/28` subnet therefore holds 11 usable addresses, not 16 — which matters when you are sizing subnets for Fargate tasks or Lambda ENIs, each of which consumes one.

```text
A conventional /16 laid out for three AZs, leaving room to grow:

                10.0.0.0/16 VPC
                ├── 10.0.0.0/20 (4091 usable) public AZ a ← ALB, NAT
                ├── 10.0.16.0/20 public AZ b
                ├── 10.0.32.0/20 public AZ c
                ├── 10.0.48.0/20 private-app AZ a ← ECS, EC2, Lambda ENIs
                ├── 10.0.64.0/20 private-app AZ b
                ├── 10.0.80.0/20 private-app AZ c
                ├── 10.0.96.0/24 private-db AZ a ← RDS, ElastiCache
                ├── 10.0.97.0/24 private-db AZ b
                ├── 10.0.98.0/24 private-db AZ c
                └── 10.0.128.0/17 reserved ← the space you will be glad of later
```

<a id="20-2-subnets"></a>

### 20.2 Subnets and what makes one public

A subnet lives in exactly one Availability Zone — that is the mechanism by which a regional VPC becomes tied to physical datacentres. There is no attribute called "public". A subnet is public if and only if its associated route table contains a route to an Internet Gateway. Change that route and the subnet's nature changes with it, silently and immediately.

An instance in a public subnet also needs a public IP to be reachable from the internet, because the IGW performs a one-to-one NAT between the private address and the public one. The instance itself never sees its public address; `ip addr` shows only the private one, which is why binding to a public IP inside the OS fails.

<a id="20-3-routing"></a>

### 20.3 Route tables

Each subnet is associated with exactly one route table (the VPC's main table by default). Routes are matched **most specific first**, so a `/24` beats a `/16` beats `0.0.0.0/0`. Every table contains an immutable `local` route for the VPC's CIDR, which is why anything in the VPC can address anything else in it without configuration.

| Target | Sends traffic to |
| --- | --- |
| `local` | Inside the VPC. Always present, cannot be deleted. |
| `igw-…` | The internet, with 1:1 NAT for instances that have a public IP |
| `nat-…` | A NAT Gateway, for outbound-only internet from private subnets |
| `vpce-…` (prefix list) | A gateway endpoint for S3 or DynamoDB |
| `pcx-…` | A peered VPC |
| `tgw-…` | A Transit Gateway attachment |
| `vgw-…` | A Virtual Private Gateway (VPN or Direct Connect) |
| `eni-…` | A specific network interface — used for appliance insertion |

<a id="20-4-dns-and-dhcp"></a>

### 20.4 DNS inside a VPC

Two VPC attributes control DNS and both must be on for most things to work. `enableDnsSupport` makes the Route 53 Resolver available at `VPC base + 2` and at `169.254.169.253`. `enableDnsHostnames` makes AWS assign DNS names to instances with public IPs. Interface VPC endpoints and private hosted zones both depend on these, and their absence produces failures that look like connectivity problems rather than name-resolution problems.

> **Tip**
>
> **Turn on VPC Flow Logs on day one, to S3 or CloudWatch Logs.** They record accepted and rejected flows with source, destination, ports, bytes and the security group decision. They are the only way to distinguish "the packet never arrived" from "the packet arrived and was rejected" — a distinction that decides whether you look at routing or at firewalls, and which cannot be reconstructed after the fact if logging was off.

<a id="21-vpc-connectivity"></a>

## 21. VPC Connectivity — Gateways, NAT & PrivateLink

> **In plain words**
>
> **In plain English**
>
> How your private network reaches the outside world. An **internet gateway** is the front door for public subnets. A **NAT gateway** lets private servers call out without anyone calling in — convenient, and one of the biggest line items on most AWS bills. **VPC endpoints** and **PrivateLink** are the cheaper, safer alternative: a private side-entrance straight to S3, DynamoDB or another team's service without touching the internet at all.

<a id="21-1-gateways"></a>

### 21.1 Internet and egress-only gateways

The **Internet Gateway** is attached to the VPC, is horizontally scaled and redundant by construction, has no bandwidth limit of its own and costs nothing. It performs one-to-one NAT between private and public IPv4 addresses. For IPv6, an **egress-only Internet Gateway** provides the outbound-only equivalent, since IPv6 addresses are globally routable and need no address translation.

<a id="21-2-nat"></a>

### 21.2 NAT Gateways, and why they dominate network bills

A **NAT Gateway** is a managed, AZ-scoped device that lets private subnets initiate outbound connections. It scales to 100 Gbps, supports 55,000 simultaneous connections per unique destination, and is zonal — meaning that for real availability you deploy one per AZ and route each AZ's private subnets to their local one. Doing otherwise both creates a single point of failure and generates cross-AZ transfer charges on every byte.

The cost has two components: roughly $0.045 per hour per gateway, and roughly $0.045 per gigabyte processed. Three gateways running all month is about $100 before a single byte moves; a workload pulling 20 TB a month from S3 through NAT adds roughly $900 that a free gateway endpoint would remove entirely.

<a id="21-3-endpoints"></a>

### 21.3 VPC endpoints and PrivateLink

|   | Gateway endpoint | Interface endpoint (PrivateLink) |
| --- | --- | --- |
| Services | S3 and DynamoDB only | Most AWS services, plus SaaS partners and your own services |
| Mechanism | A route-table entry to a prefix list | An ENI in your subnet with a private IP |
| DNS | Unchanged — routing does the work | Private DNS overrides the public name |
| Cost | Free | ~$0.01/hour per AZ + ~$0.01/GB |
| Cross-Region / on-prem | No | Yes, reachable over VPN, DX and peering |

**PrivateLink** generalises the interface endpoint: a service provider puts a Network Load Balancer behind an *endpoint service*, and consumers create interface endpoints to it in their own VPCs. Traffic flows over the AWS network, unidirectionally initiated by the consumer, with no VPC peering, no route exchange, and no requirement that the two VPCs have non-overlapping CIDRs. For exposing an internal API to another team, another account, or a customer, it is a much smaller security surface than peering.

```yaml
# Free, and removes most NAT charges for S3-heavy workloads
S3GatewayEndpoint:
  Type: AWS::EC2::VPCEndpoint
  Properties:
    VpcId: !Ref Vpc
    ServiceName: !Sub com.amazonaws.${AWS::Region}.s3
    VpcEndpointType: Gateway
    RouteTableIds: [!Ref PrivateRtA, !Ref PrivateRtB, !Ref PrivateRtC]
    PolicyDocument:                       # endpoint policies are a real control
      Statement:
        - Effect: Allow
          Principal: '*'
          Action: ['s3:GetObject', 's3:PutObject']
          Resource: 'arn:aws:s3:::acme-*/*'
          Condition:
            StringEquals:
              aws:PrincipalOrgID: o-abc123xyz   # nothing leaves the org

# Needed for private subnets with no NAT at all: SSM, ECR, logs, secrets
SsmEndpoint:
  Type: AWS::EC2::VPCEndpoint
  Properties:
    VpcId: !Ref Vpc
    ServiceName: !Sub com.amazonaws.${AWS::Region}.ssm
    VpcEndpointType: Interface
    PrivateDnsEnabled: true
    SubnetIds: [!Ref PrivateA, !Ref PrivateB, !Ref PrivateC]
    SecurityGroupIds: [!Ref EndpointSg]   # must allow 443 from the workload SG
```

> **Warning**
>
> **An interface endpoint has a security group and people forget it.** The endpoint ENI needs an inbound rule allowing TCP 443 from your workload's security group. Without it, every call to that service times out — and because private DNS has already redirected the service's hostname to the endpoint, the traffic does not fall back to the internet path. The symptom is a service that worked yesterday hanging today, right after someone "tightened up the network".

<a id="22-firewalls"></a>

## 22. Firewalls — Security Groups & Network ACLs

> **In plain words**
>
> **In plain English**
>
> Two layers of traffic filtering. A **security group** is a bouncer standing at each individual resource: it only lists what is allowed, and it remembers a conversation it let in, so replies come back automatically. A **network ACL** is a gate around a whole subnet that can also say "no", but has no memory, so you must allow both directions. In practice you use security groups and leave the ACLs alone.

> **Interactive animation:** `sg-vs-nacl` — rendered by the page script in the HTML version.

<a id="22-1-security-groups"></a>

### 22.1 Security groups

A security group attaches to an **elastic network interface**, not to a subnet or an instance — which is why two instances on the same subnet can have entirely different rules, and why an instance with two ENIs can have two different postures. Its properties:

- **Allow rules only.** There is no deny. Anything not explicitly allowed is dropped silently, which is why a missing rule presents as a hang rather than a refusal.
- **Stateful.** A permitted inbound connection's response is automatically permitted outbound, and vice versa. You almost never need to write outbound rules.
- **All rules are evaluated**, in no particular order, and the union applies. There is no first-match precedence.
- **Sources can be other security groups.** This is the idiom that makes AWS networking maintainable.
- Multiple groups can attach to one ENI; their rules are unioned.

```yaml
# The tiered pattern: each layer names the layer above it, never a CIDR.
# Instances can be replaced, scaled and re-IP'd and the rules keep working.
AlbSg:
  Type: AWS::EC2::SecurityGroup
  Properties:
    GroupDescription: public entry point
    VpcId: !Ref Vpc
    SecurityGroupIngress:
      - {IpProtocol: tcp, FromPort: 443, ToPort: 443, CidrIp: 0.0.0.0/0}

AppSg:
  Type: AWS::EC2::SecurityGroup
  Properties:
    GroupDescription: application tier
    VpcId: !Ref Vpc
    SecurityGroupIngress:
      - IpProtocol: tcp
        FromPort: 8080
        ToPort: 8080
        SourceSecurityGroupId: !Ref AlbSg      # only the ALB, by identity

DbSg:
  Type: AWS::EC2::SecurityGroup
  Properties:
    GroupDescription: database tier
    VpcId: !Ref Vpc
    SecurityGroupIngress:
      - IpProtocol: tcp
        FromPort: 5432
        ToPort: 5432
        SourceSecurityGroupId: !Ref AppSg      # only the app, never 0.0.0.0/0
```

<a id="22-2-nacls"></a>

### 22.2 Network ACLs

A NACL is attached to a subnet, is **stateless**, supports both `ALLOW` and `DENY`, and evaluates numbered rules in ascending order with first-match-wins. Because it is stateless, return traffic must be permitted explicitly — typically the ephemeral port range `1024–65535` outbound for inbound connections, and the same inbound for outbound ones. Forgetting this is the classic NACL outage, and its signature is a connection that establishes and then times out.

The default NACL allows everything in both directions, which is the right setting for the vast majority of architectures. Reach for a NACL when you need something a security group structurally cannot express: blocking a specific IP range, or applying a subnet-wide deny during an incident.

<a id="22-3-other-firewalls"></a>

### 22.3 The other network controls

- **AWS Network Firewall** — a managed stateful firewall with Suricata-compatible rules, deployed into its own subnet and inserted into the route path. Used for deep packet inspection, domain-based egress filtering, and IPS signatures.
- **AWS WAF** — layer 7, attached to CloudFront, ALB, API Gateway, AppSync or Cognito. Managed rule groups for the OWASP top ten, rate-based rules, bot control, and geo-blocking.
- **Shield Standard** is automatic and free (L3/L4 DDoS); **Shield Advanced** adds L7 protection, a response team and billing protection for a substantial monthly fee.
- **Gateway Load Balancer** — inserts third-party virtual appliances transparently into the traffic path using GENEVE encapsulation.

<a id="23-connecting-networks"></a>

## 23. Connecting Networks — Peering, Transit Gateway, VPN & Direct Connect

> **In plain words**
>
> **In plain English**
>
> Joining separate networks together. **Peering** is a private cable between two VPCs — fine for a few, unmanageable for many. **Transit Gateway** is the hub everything plugs into instead. **VPN** connects your office over the public internet, cheap but variable. **Direct Connect** is a dedicated physical line to AWS: expensive, predictable, and what large companies use.

| Option | Connects | Topology | Watch out for |
| --- | --- | --- | --- |
| VPC peering | Two VPCs, any Region, any account | One-to-one, non-transitive | N² connections; no transit through a peer |
| Transit Gateway | Thousands of VPCs, VPNs, DX | Hub and spoke, with route tables for segmentation | Per-attachment hourly cost + per-GB data |
| PrivateLink | A consumer VPC to one service | Unidirectional, service-scoped | Exposes a service, not a network |
| Site-to-Site VPN | On-premises to AWS over the internet | IPsec, two tunnels per connection | ~1.25 Gbps per tunnel; internet-quality latency |
| Direct Connect | On-premises to AWS over private fibre | Dedicated 1/10/100 Gbps or hosted | Weeks to provision; single link is not redundant |
| Cloud WAN | Global, multi-Region, multi-account | Policy-driven global network | Overkill below a certain size |

**Peering is not transitive**, and this is the fact that drives most people to Transit Gateway. If A peers with B and B peers with C, A cannot reach C — you would need a third peering. Ten VPCs fully meshed is forty-five connections and forty-five sets of route-table entries to maintain. A Transit Gateway makes it ten attachments, and its route tables let you express policies like "every spoke may reach shared services, but spokes may not reach each other" — which is exactly the segmentation a full mesh cannot give you.

For hybrid connectivity, the production pattern is **Direct Connect with a VPN backup**. DX gives consistent latency and bandwidth but is a physical circuit that can be cut; the VPN costs little and takes over via BGP when DX drops. A single DX circuit with no backup is a single point of failure that takes weeks to replace.

> **Key idea**
>
> **Design the address plan before the connectivity.** Every one of these options fails identically when CIDRs overlap, and the fix is renumbering, which means downtime. Allocate non-overlapping ranges per account and per Region from a central plan, and use IPAM to enforce it. This is the cheapest hour of architecture you will ever spend.

<a id="unit-6"></a>

## Unit 6 — Compute, Load Balancing & Storage Internals

Under the hood of EC2, Auto Scaling, ALB/NLB/GWLB, S3 performance and security controls, and managed POSIX/Windows file systems.

<a id="24-ec2"></a>

## 24. EC2 — Instances, EBS, Instance Store & Purchase Options

> **In plain words**
>
> **In plain English**
>
> EC2 is renting a computer by the second. The odd names like `m7g.large` are just "what it is good at, which generation, how big". **EBS** is a virtual hard disk you attach to it that survives a reboot. And the same machine has several prices: pay as you go, commit for a year and save a third, or take AWS's spare capacity at a large discount on the condition it can be taken back with two minutes' notice.

<a id="24-1-families"></a>

### 24.1 Reading an instance type

```text
m 7 g d n . xlarge
                │ │ │ │ │ └── size: nano→micro→small→medium→large→xlarge→2xl…48xl
                │ │ │ │ └──────── n = network optimised
                │ │ │ └────────── d = local NVMe instance store
                │ │ └──────────── g = AWS Graviton (ARM64) · i = Intel · a = AMD
                │ └────────────── generation (higher = newer, faster, usually cheaper per unit)
                └──────────────── family:
                t burstable, CPU credits m general purpose
                c compute optimised r memory optimised
                x/z extra memory i/d storage optimised
                p/g/inf/trn GPU and ML accelerators
```

**Graviton** instances (the `g` suffix) are AWS's own ARM64 processors. They are typically 20% cheaper and 20–40% faster per dollar than the equivalent x86 instance. For anything running an interpreted language, a JVM, or a container built from a multi-arch base image, the migration is usually one line of a Dockerfile or one AMI change. It is the single highest-value, lowest-effort cost optimisation available on EC2.

**T-family burstable** instances accrue CPU credits while idle and spend them when busy. They are excellent for low-average, spiky workloads and a trap for sustained ones: when credits run out the instance is throttled to its baseline (as little as 5% of a vCPU for a `t3.micro`), or, in `unlimited` mode, silently billed for surplus credits. A production service pinned at 100% CPU on a T instance is either mysteriously slow or mysteriously expensive, and the CloudWatch metric to check is `CPUCreditBalance`.

<a id="24-2-storage"></a>

### 24.2 EBS and instance store

| Type | Performance | Use for |
| --- | --- | --- |
| `gp3` | 3,000 IOPS and 125 MB/s baseline, provisioned independently of size | The default for everything. Cheaper than `gp2` and more predictable. |
| `gp2` | 3 IOPS per GB, so performance is tied to size | Legacy. Migrate to `gp3`; it is a live modification. |
| `io2` Block Express | Up to 256,000 IOPS, 99.999% durability | Large transactional databases needing guaranteed IOPS |
| `st1` / `sc1` | Throughput-optimised / cold HDD | Big sequential reads, log processing, infrequent access |
| Instance store | Local NVMe, the fastest available | Scratch, caches, shuffle space. **Lost on stop or terminate.** |

EBS volumes are **zonal**: a volume in `us-east-1a` can only attach to an instance in `us-east-1a`. Snapshots are stored in S3, are incremental, and are regional — which is how you move a volume between AZs or Regions. EBS Multi-Attach allows one `io2` volume to attach to several instances, but only with a cluster-aware filesystem; mounting ext4 twice will corrupt it.

<a id="24-3-purchasing"></a>

### 24.3 Purchase options

> **Interactive animation:** `pricing-models` — rendered by the page script in the HTML version.

**Spot** deserves more use than it gets. The interruption notice is two minutes, delivered through instance metadata and as an EventBridge event, which is enough time to drain a load balancer target, checkpoint a job, or requeue a message. Combine it with an Auto Scaling group using multiple instance types and a capacity-optimised allocation strategy, and interruptions become rare and harmless. Workloads that suit it: CI runners, batch and ETL, rendering, ML training with checkpointing, and stateless web tiers where a mixed on-demand/Spot fleet keeps a guaranteed baseline.

<a id="24-4-operating"></a>

### 24.4 Operating instances without SSH

The modern pattern removes SSH entirely. **Systems Manager Session Manager** gives you a shell through an outbound-only connection from the SSM agent — no bastion host, no open port 22, no key pairs to distribute or rotate, and every session logged to CloudTrail and optionally recorded to S3. It works in fully private subnets given SSM interface endpoints. Alongside it, **Run Command** executes scripts across a fleet, **Patch Manager** handles OS patching on a schedule, and **Parameter Store** holds configuration.

```bash
# a shell on a private instance with no bastion and no inbound rules
aws ssm start-session --target i-0abc123def456

# port-forward a private database to localhost, through the instance
aws ssm start-session --target i-0abc123def456 \
  --document-name AWS-StartPortForwardingSessionToRemoteHost \
  --parameters '{"host":["prod-pg.abc.eu-west-1.rds.amazonaws.com"],
                 "portNumber":["5432"],"localPortNumber":["5432"]}'

# why is an instance not managed by SSM? Almost always one of these three.
aws ssm describe-instance-information \
  --query 'InstanceInformationList[].{Id:InstanceId,Ping:PingStatus,Agent:AgentVersion}'
# 1. no AmazonSSMManagedInstanceCore in the instance profile
# 2. no route to the SSM endpoints (no NAT and no interface endpoints)
# 3. the agent is not installed or not running
```

<a id="25-auto-scaling"></a>

## 25. Auto Scaling & Launch Templates

> **In plain words**
>
> **In plain English**
>
> Instead of guessing how many servers you need, you write down a recipe for one server and a target such as "keep average CPU near 50%". AWS then adds machines when it gets busy, removes them when it goes quiet, and silently replaces any that stop answering health checks. It is also how you roll out a new version without downtime.

> **Interactive animation:** `autoscaling` — rendered by the page script in the HTML version.

An **Auto Scaling group** maintains a desired number of instances between a minimum and a maximum, replaces unhealthy ones, spreads them across the subnets you give it, and adjusts the desired count according to scaling policies. A **launch template** describes what to launch: AMI, instance type, key pair, security groups, IAM instance profile, user data, block device mapping. Templates are versioned, which is what makes an instance refresh a controlled operation.

<a id="25-1-policies"></a>

### 25.1 Scaling policy types

| Policy | You specify | When to use it |
| --- | --- | --- |
| Target tracking | A metric and a target value | The default. CPU at 50%, or requests-per-target at 1,000. |
| Step scaling | Alarm thresholds and instance counts per band | When the response should be non-linear |
| Simple scaling | One alarm, one adjustment, a cooldown | Legacy; step scaling supersedes it |
| Scheduled | A cron expression and a capacity | Known patterns: business hours, a Monday batch, a sale |
| Predictive | Nothing — it learns from history | Daily or weekly cycles, warming capacity *before* the peak |

The metric matters more than the policy. CPU is a poor proxy for load on an I/O-bound service; `ALBRequestCountPerTarget` is usually far better, because it scales on the thing that actually arrives rather than on a symptom. For queue-driven workers, scale on the queue's *backlog per instance* — approximate number of messages divided by running instances — which is the metric that keeps drain time constant as load changes.

<a id="25-2-lifecycle"></a>

### 25.2 Health checks, lifecycle hooks and instance refresh

By default an ASG uses EC2 status checks, which only tell you the hypervisor thinks the instance is alive. Switching the health-check type to `ELB` makes the group defer to the load balancer's application-level check, so a process that has crashed but left the instance running is replaced. Set the **health check grace period** to slightly more than your boot time, or the group will kill instances while they are still starting and loop forever.

**Lifecycle hooks** pause an instance in `Pending:Wait` or `Terminating:Wait` so you can run something — register with a config system, warm a cache, drain connections, upload final logs. The instance stays paused until you call `CompleteLifecycleAction` or the timeout expires, which makes an instance stuck in `Pending:Wait` a sign that your hook handler failed silently.

**Instance refresh** rolls the whole group onto a new launch template version with a minimum healthy percentage and optional checkpoints — a rolling deployment for AMI changes, with automatic rollback if the new version fails to become healthy.

> **Warning**
>
> **Two settings that quietly break scaling.** A health check that requests `/` instead of an endpoint that tests dependencies will keep a broken application in service indefinitely. And any local state — sessions on disk, uploaded files, a cache the app assumes is warm — means scale-in destroys data. Auto Scaling assumes instances are interchangeable; if yours are not, it will still scale, it will just also lose things.

<a id="26-load-balancing"></a>

## 26. Elastic Load Balancing — ALB, NLB & GWLB

> **In plain words**
>
> **In plain English**
>
> A load balancer is the receptionist in front of your servers: one address for the world, and it hands each request to a server that is currently healthy. The **ALB** understands web traffic, so it can route by URL path or hostname and terminate HTTPS. The **NLB** does not look inside the traffic at all and is simply very fast. It also quietly hides failures — a dead server just stops receiving requests.

> **Interactive animation:** `alb-routing` — rendered by the page script in the HTML version.

|   | ALB | NLB | GWLB |
| --- | --- | --- | --- |
| Layer | 7 — HTTP/HTTPS, gRPC, WebSocket | 4 — TCP, UDP, TLS | 3 — GENEVE encapsulation |
| Routes on | Path, host, header, query, method, source IP | Port only | Everything, transparently |
| Latency | Milliseconds | Microseconds | Appliance-dependent |
| Static IP | No — a DNS name that changes | Yes, one per AZ; supports Elastic IPs | N/A |
| Preserves client IP | In `X-Forwarded-For` | Yes, at the TCP level | Yes |
| Extras | WAF, Cognito auth, OIDC auth, redirects, fixed responses | Extreme throughput, PrivateLink endpoint service | Inserts third-party firewalls |

<a id="26-1-target-groups"></a>

### 26.1 Target groups and health checks

A **target group** is a set of targets (instances, IPs, Lambda functions or another ALB) plus a health-check configuration and an algorithm. Listener rules route to target groups; the target group decides which member gets the request. Round robin is the default; **least outstanding requests** is usually better when request durations vary widely, because it stops a slow request from queueing behind another slow one on the same target.

Health checks are the control loop. Configure the path to exercise the dependencies that matter — a check that returns `200` without touching the database will happily keep a database-less instance in rotation. Set the **deregistration delay** (the drain time) to just above your slowest normal request: too low and you cut off in-flight work on every deploy, too high (the default is 300 s) and every deployment crawls.

<a id="26-2-connection-behaviour"></a>

### 26.2 Connection behaviour and the 5xx you will meet

| Symptom | Usual cause |
| --- | --- |
| 502 Bad Gateway | The target closed the connection, crashed, or returned a malformed response |
| 503 Service Unavailable | No healthy targets registered in the target group |
| 504 Gateway Timeout | The target did not respond within the idle timeout (60 s default) |
| Intermittent 502 under low load | The target's keep-alive timeout is *shorter* than the ALB's idle timeout, so the ALB reuses a connection the target has just closed |

> **Tip**
>
> **Set your application's keep-alive timeout higher than the load balancer's idle timeout** — 65 seconds against the ALB's default 60 is the conventional pairing. The race in the last row of that table produces rare, unreproducible 502s that survive every attempt to reproduce them locally, and this one-line change fixes it.

> **Key idea**
>
> **Cross-zone load balancing is on by default for ALB and off by default for NLB.** With it off, each AZ's load balancer node distributes only to targets in its own AZ — so an uneven number of targets per AZ produces uneven load. With it on for an NLB you pay cross-AZ data transfer charges. Both defaults are defensible and both surprise people; know which one you have.

<a id="27-s3-in-depth"></a>

## 27. Amazon S3 in Depth — Consistency, Multipart & Performance

> **In plain words**
>
> **In plain English**
>
> S3 stores whole files, called objects, in buckets, and keeps copies of each one across several buildings so losing data is effectively impossible. There are no real folders — the slashes in a name are just part of the name. It never runs out of space, it gets faster the more you spread your names out, and you can even run SQL over data sitting in it without loading it anywhere first.

> **Interactive animation:** `s3-durability` — rendered by the page script in the HTML version.

<a id="27-1-model"></a>

### 27.1 The object model

A bucket is a globally unique name in one Region. An object is a key (up to 1,024 UTF-8 bytes), a value (up to 5 TB), metadata, and a version ID if versioning is on. There are **no directories**; the console's folder view is synthesised from key prefixes using the delimiter parameter of `ListObjectsV2`. There is no rename — a rename is a copy followed by a delete, which for a large object is a server-side copy you pay for. And there is no append or partial write: `PutObject` replaces the whole object atomically.

Since December 2020, S3 provides **strong read-after-write consistency** for all operations, including list. Any advice you find about "S3 is eventually consistent" predates that change and can be discarded — along with the workarounds (like S3Guard) that used to be necessary.

<a id="27-2-performance"></a>

### 27.2 Performance

S3 scales to at least **3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD requests per second per prefix**, and the number of prefixes is unlimited. Prefix here means the portion of the key up to the last delimiter, and partitions split automatically as load grows. Randomising the start of a key (the old advice) is no longer necessary; simply using multiple prefixes gives you linear scaling.

- **Multipart upload** is required above 5 GB and recommended above about 100 MB. Parts upload in parallel and retry individually, so a network blip costs one part rather than the whole file.
- **Byte-range GETs** let you fetch parts of a large object in parallel, and let columnar formats read only the columns they need.
- **S3 Transfer Acceleration** routes uploads through the nearest edge location and over the AWS backbone — worth it for cross-continent uploads, pointless for same-Region ones.
- **S3 Express One Zone** is a single-AZ, single-digit-millisecond storage class for latency-critical workloads — faster and dearer, and with no cross-AZ durability.

> **Warning**
>
> **Set a lifecycle rule to abort incomplete multipart uploads after seven days on every bucket.** Failed uploads leave parts that you are billed for and that do not appear in the object listing. On a bucket with a flaky upload path this can accumulate to terabytes of completely invisible storage, and it is a recurring cause of "our S3 bill does not match the data we can see".

<a id="27-3-querying"></a>

### 27.3 Querying data in place

Three ways to avoid downloading data to process it. **S3 Select** runs a simple SQL projection and filter on a single object server-side. **Athena** runs full SQL across many objects using a Glue Data Catalog schema, charging per terabyte scanned — which makes partitioning and columnar formats a cost decision, not just a speed one. **S3 Object Lambda** puts a function in the response path so a single stored object can be transformed per requester — redacting personal data for one consumer and not another, for instance.

> **Tip**
>
> **Parquet plus partitioning is the single biggest Athena cost lever.** A 1 TB CSV scan costs about $5; the same data as partitioned Parquet, with a query touching one day and three columns, may scan 2 GB and cost a cent. The conversion is one Glue job. Cost and latency improve together, by two orders of magnitude, which is rare enough to be worth remembering.

<a id="28-s3-data-management"></a>

## 28. S3 Security, Versioning, Lifecycle & Replication

> **In plain words**
>
> **In plain English**
>
> Four housekeeping jobs for your buckets: deciding who can read them (the answer to "how do S3 leaks happen" is always here), keeping old copies so a bad overwrite or deletion can be undone, automatically shuffling files nobody has touched in months into cheaper storage, and copying a bucket to another Region for compliance or disaster recovery.

<a id="28-1-access"></a>

### 28.1 The layers of access control

1. **Block Public Access** — an account-level and bucket-level override that defeats any policy or ACL granting public access. Leave it on at the account level. Every "company exposes data in S3 bucket" headline is this setting turned off.
2. **Bucket policy** — the resource-based policy; the primary tool. Use it to require TLS, require encryption headers, restrict to an organisation or a VPC endpoint, and grant cross-account access.
3. **IAM identity policies** — what your own principals may do.
4. **ACLs** — the legacy mechanism, disabled by default on new buckets via Object Ownership. Do not enable them.
5. **Access Points** — named endpoints with their own policies, so a shared bucket can present a narrow view per team without one enormous bucket policy.
6. **Presigned URLs** — time-limited delegated access using the signer's permissions.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyUnencryptedTransport",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": ["arn:aws:s3:::acme-data", "arn:aws:s3:::acme-data/*"],
      "Condition": { "Bool": { "aws:SecureTransport": "false" } }
    },
    {
      "Sid": "RequireKmsOnUpload",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::acme-data/*",
      "Condition": {
        "StringNotEquals": { "s3:x-amz-server-side-encryption": "aws:kms" }
      }
    },
    {
      "Sid": "OnlyMyOrganisation",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": ["arn:aws:s3:::acme-data", "arn:aws:s3:::acme-data/*"],
      "Condition": {
        "StringNotEquals": { "aws:PrincipalOrgID": "o-abc123xyz" }
      }
    }
  ]
}
```

<a id="28-2-versioning"></a>

### 28.2 Versioning, delete markers and Object Lock

With versioning on, a `PUT` to an existing key creates a new version and keeps the old one; a `DELETE` without a version ID creates a **delete marker** that hides the object without removing it. Recovery is deleting the delete marker. This is the only protection against an application overwriting or deleting data, and it should be on for anything you would miss.

Two stronger controls exist. **MFA Delete** requires an MFA code to permanently delete a version or to suspend versioning — it can only be enabled by the root user with the CLI. **Object Lock** enforces write-once-read-many retention: in governance mode a privileged user can override, and in *compliance* mode nobody can, including the root user and AWS itself, until the retention period expires. Compliance mode is the ransomware and insider-threat answer, and it is genuinely irreversible — test it on a scratch bucket first.

<a id="28-3-lifecycle"></a>

### 28.3 Lifecycle and storage classes

> **Interactive animation:** `s3-lifecycle` — rendered by the page script in the HTML version.

Lifecycle rules apply to a prefix, a tag, or the whole bucket, and can act on current versions, non-current versions and incomplete uploads independently. The two most valuable rules are usually the least glamorous: expire non-current versions after 30–90 days (versioning otherwise grows without bound), and abort incomplete multipart uploads after 7 days.

<a id="28-4-replication"></a>

### 28.4 Replication

**Cross-Region Replication** copies new objects to a bucket in another Region; **Same-Region Replication** copies within one, typically into a locked-down log-archive account. Both require versioning on both sides. Replication is asynchronous and applies only to objects created *after* it is enabled — use S3 Batch Replication for the backlog. If you need a latency SLA, **Replication Time Control** commits to 99.99% of objects within 15 minutes, at extra cost.

> **Key idea**
>
> **The S3 backup posture that actually survives an incident:** versioning on, lifecycle expiring non-current versions, replication to a bucket in a *different account* that the production role cannot write to, and Object Lock in compliance mode on the replica. Compromised production credentials can then delete everything they can see and still not touch the copy.

<a id="29-file-storage"></a>

## 29. File Storage — EFS, FSx & Storage Gateway

> **In plain words**
>
> **In plain English**
>
> Sometimes your software insists on a real folder it can open, edit and save into — S3 cannot do that. **EFS** is a shared network drive many Linux machines can mount at once. **FSx** is the same idea for Windows file shares and high-performance computing. **Storage Gateway** puts an AWS-backed drive inside your own office. Use these only when an object store genuinely will not fit; they cost considerably more.

| Service | Protocol | Scope | Use for |
| --- | --- | --- | --- |
| EFS | NFSv4 | Regional, multi-AZ, elastic | Shared POSIX storage for many EC2/ECS/Lambda consumers |
| FSx for Windows | SMB | Multi-AZ option | Windows file shares with Active Directory integration |
| FSx for Lustre | Lustre | Single AZ, links to S3 | HPC and ML training needing hundreds of GB/s |
| FSx for NetApp ONTAP | NFS, SMB, iSCSI | Multi-AZ | Lift-and-shift of NetApp estates, snapshots and dedup |
| FSx for OpenZFS | NFS | Single or multi-AZ | Low-latency NFS with ZFS snapshots |
| Storage Gateway | NFS, SMB, iSCSI, VTL | Hybrid | On-premises applications backed by S3, with a local cache |

**EFS** is the one you are most likely to need. It grows and shrinks automatically, is mounted by any number of instances at once, and is the standard answer to "several containers need to share a directory". Its performance model is worth understanding: the default *Elastic* throughput mode scales with usage; *Bursting* mode ties throughput to stored size and can throttle a small-but-busy filesystem; *Provisioned* mode buys a fixed rate. It also has Infrequent Access and Archive classes with lifecycle policies, exactly like S3.

> **Warning**
>
> **EFS is NFS, with NFS's latency.** Per-file operations cost a network round trip, so an application that opens thousands of small files — a Node.js `node_modules` tree, a Python site-packages directory — will be dramatically slower on EFS than on EBS. Use EFS for shared *data*, not for shared *code*.

<a id="unit-7"></a>

## Unit 7 — Databases & Caching

Relational internals (RDS & Aurora), DynamoDB single-table modelling and partition mechanics, and in-memory caching with ElastiCache and DAX.

<a id="30-rds-aurora"></a>

## 30. RDS & Aurora Internals

> **In plain words**
>
> **In plain English**
>
> A normal SQL database — PostgreSQL or MySQL — except AWS installs it, patches it, backs it up and keeps a standby copy in another building ready to take over. **Aurora** is AWS's own rebuild of those engines: the storage grows by itself, replicas share one copy of the data, and failover takes seconds rather than minutes. You give up root access on the server; you get your weekends back.

**RDS** is a managed relational database: AWS handles provisioning, patching, backups, failover and replication for PostgreSQL, MySQL, MariaDB, Oracle, SQL Server and Db2. You do not get the host, you do not get `SUPERUSER`, and you do get to stop thinking about most operational work.

> **Interactive animation:** `rds-failover` — rendered by the page script in the HTML version.

<a id="30-1-availability"></a>

### 30.1 Multi-AZ, replicas and backups

|   | Multi-AZ instance | Multi-AZ cluster | Read replica |
| --- | --- | --- | --- |
| Standbys | 1, serves nothing | 2, both readable | Up to 5 (15 on Aurora), readable |
| Replication | Synchronous | Semi-synchronous | Asynchronous |
| Failover | Automatic, 60–120 s | Automatic, under 35 s | Manual promotion |
| Data loss | None | None | Possible (replica lag) |
| Cross-Region | No | No | Yes |

Automated backups give **point-in-time recovery** to any second within the retention window (up to 35 days) by combining daily snapshots with continuously archived transaction logs. Manual snapshots persist until you delete them. A restore always creates a *new* instance with a new endpoint, which is why a recovery runbook has to include a step for repointing the application — and why you should have practised it.

<a id="30-2-aurora"></a>

### 30.2 Aurora

Aurora keeps the PostgreSQL and MySQL engines but replaces the storage layer with a distributed, log-structured service that keeps six copies of every 10 GB segment across three AZs. The consequences are architectural rather than incremental:

- Storage grows automatically to 128 TB, and all instances in the cluster share it — so adding a read replica copies no data and takes minutes, not hours.
- Failover is typically under 30 seconds, because there is no data to promote, only a role to change.
- Backups are continuous to S3 and have no performance impact.
- **Aurora Serverless v2** scales capacity in fine-grained increments, including scaling to a very low floor for idle databases.
- **Global Database** replicates to other Regions with typical lag under a second and cross-Region failover in about a minute.
- The cluster exposes two endpoints: a *writer* endpoint that follows the primary, and a *reader* endpoint that load-balances across replicas.

<a id="30-3-connections"></a>

### 30.3 Connection management

Relational databases have a hard limit on connections, and each one costs memory. Serverless compute is pathological here: a thousand concurrent Lambda invocations means a thousand attempted connections, each used for milliseconds. **RDS Proxy** sits in front, pools and multiplexes connections, and survives failovers transparently by holding the client connection while it reconnects underneath. For containers, an in-process pool with a sane maximum, multiplied by the number of tasks, must stay under the database's limit — a calculation worth doing explicitly rather than discovering.

> **Tip**
>
> **Turn on Performance Insights.** It is free at the default retention and shows database load broken down by SQL statement, wait event and user. "Which query is doing this to us?" is the first question in every database incident, and Performance Insights answers it in one screen without installing anything.

<a id="31-dynamodb"></a>

## 31. DynamoDB — Single-Table Modelling, Capacity & Indexes

> **In plain words**
>
> **In plain English**
>
> DynamoDB is a giant, permanently fast lookup table. You choose a **key**, and AWS uses it to decide which machine your item lives on — which is why a well-chosen key stays fast at any size, and a bad one (everybody's data under one key) creates a hot spot. The trade is that you must know your questions in advance; there is no "just add a WHERE clause" later, only extra indexes you planned for.

> **Interactive animation:** `dynamodb-partition` — rendered by the page script in the HTML version.

<a id="31-1-keys"></a>

### 31.1 Keys and access patterns

An item is identified by a **partition key**, optionally with a **sort key**. The partition key is hashed to choose a physical partition; the sort key orders items within it. That is the entire storage model, and everything else follows: `GetItem` by full key is O(1); `Query` within one partition key with a sort-key condition is efficient; `Scan` reads the whole table and should be treated as a last resort.

Because a query must specify a partition key, **you must know your access patterns before you design the table**. This inverts the relational habit: in SQL you model the data and derive the queries; here you enumerate the queries and derive the keys. Single-table design takes this to its conclusion, storing several entity types in one table with generic `PK`/ `SK` attributes so that one query returns a whole object graph.

```text
Access patterns, written down first:
                1. get a user by id 4. get a user's orders, newest first
                2. get an order by id 5. get the items in an order
                3. list orders by status and date 6. get a user by email

                Resulting single-table design:
                PK SK GSI1PK GSI1SK
                USER#42 PROFILE EMAIL#a@b.com USER#42 ← 1, 6
                USER#42 ORDER#2026-02-11#A91 ← 4
                ORDER#A91 META STATUS#OPEN 2026-02-11 ← 2, 3
                ORDER#A91 ITEM#SKU-77 ← 5

                Query PK=USER#42, SK begins_with "ORDER#" → pattern 4, one request
                Query GSI1 PK=STATUS#OPEN, SK between … → pattern 3, one request
```

<a id="31-2-indexes"></a>

### 31.2 Secondary indexes

|   | Global secondary index | Local secondary index |
| --- | --- | --- |
| Partition key | Any attribute | Same as the table's |
| Created | Any time | Only at table creation — permanently |
| Consistency | Eventually consistent only | Strong consistency available |
| Capacity | Its own | Shares the table's |
| Limit | 20 per table | 5 per table, 10 GB per partition key |

A **sparse index** is the most useful trick here: an index only contains items that have its key attribute, so writing `gsi1pk` only on the items you care about produces a small, cheap index over a large table. Filtering "open orders" out of ten million orders becomes a query over the few thousand that are open.

<a id="31-3-capacity"></a>

### 31.3 Capacity, throttling and transactions

**On-demand** mode charges per request and needs no planning — the right default, and the only sane choice for unpredictable traffic. **Provisioned** mode is cheaper for steady, well-understood load and can be combined with auto scaling and reserved capacity. One RCU is one strongly consistent read of up to 4 KB per second (or two eventually consistent reads); one WCU is one write of up to 1 KB per second.

Throttling has two shapes. Table-level throttling means you have exceeded provisioned capacity — raise it or switch to on-demand. Partition-level throttling means one partition key is hot, and no amount of extra capacity helps because the 3,000 RCU / 1,000 WCU per-partition ceiling is fixed. The fix is key design: add a shard suffix, or choose a higher-cardinality key. Enable CloudWatch Contributor Insights on the table to see the top keys by traffic.

Other features worth knowing by name: **DynamoDB Streams** emits an ordered change log per partition key, which is how you drive Lambdas, replicate, or maintain a search index; **TTL** deletes expired items for free; **transactions** give ACID across up to 100 items at double the capacity cost; **global tables** provide multi-Region active-active with last-writer-wins conflict resolution; and **PartiQL** offers a SQL-like syntax that does not change any of the underlying constraints.

> **Warning**
>
> **Conditional writes are the concurrency-control mechanism, and using them is not optional.** `ConditionExpression` makes a write succeed only if the item's current state matches what you expect — `attribute_not_exists(pk)` for create-if-absent, or a version attribute check for optimistic locking. Read-modify-write without a condition will lose updates the first time two requests overlap, and the loss is silent.

<a id="32-caching"></a>

## 32. Caching — ElastiCache & DAX

> **In plain words**
>
> **In plain English**
>
> A cache keeps the answers everyone keeps asking for in memory, so the database is never asked the same question twice. **ElastiCache** is managed Redis or Memcached for that; **DAX** is the same trick bolted onto DynamoDB. Caching is usually a better answer to a struggling database than buying a bigger one — as long as you have thought about what happens when the cache is empty or the data goes stale.

A cache does not absorb load, it *removes* it — which is why it is usually a better first response to database pressure than a larger instance. AWS offers **ElastiCache** for Redis, Valkey and Memcached, **MemoryDB** as a durable Redis-compatible primary database, and **DAX** as a transparent write-through cache specifically for DynamoDB.

|   | Redis / Valkey | Memcached |
| --- | --- | --- |
| Data types | Strings, hashes, lists, sets, sorted sets, streams, HyperLogLog | Strings only |
| Persistence | Snapshots and AOF | None |
| Replication / failover | Yes, with Multi-AZ | No |
| Scaling | Cluster mode shards the keyspace | Add nodes, client-side hashing |
| Use for | Nearly everything: sessions, leaderboards, rate limits, pub/sub, locks | Pure, simple, multi-threaded object caching |

<a id="32-1-patterns"></a>

### 32.1 Caching patterns and their failure modes

- **Cache-aside (lazy loading)** — read the cache; on a miss read the database and populate. Only requested data is cached, and a cache failure degrades rather than breaks. The default choice.
- **Write-through** — write to the cache and the database together. The cache is never stale, at the price of writing data that may never be read.
- **Write-behind** — write to the cache, flush to the database asynchronously. Fast, and risks losing writes.

The three failure modes worth designing against: **thundering herd**, where a popular key expires and a thousand requests all miss and hit the database at once — mitigate with a per-key lock or by refreshing slightly before expiry; **cache stampede after a restart**, where an empty cache means every request is a miss — mitigate by warming; and **staleness**, which is a correctness question you must answer explicitly by choosing a TTL and an invalidation strategy rather than by hoping.

> **Key idea**
>
> **Every cached item needs a TTL, including the ones you invalidate explicitly.** Explicit invalidation will eventually be missed — a code path nobody remembered, a failed delete, a deploy that changed the key format. A TTL bounds how wrong you can be, and turns a permanent correctness bug into a temporary one.

<a id="unit-8"></a>

## Unit 8 — Serverless, Containers, Data & AI

Modern application platforms and data pipelines: Lambda execution internals, API Gateway, ECS/EKS, Step Functions, messaging, streaming, analytics, and Generative AI on Bedrock.

<a id="33-lambda"></a>

## 33. Lambda in Depth — Execution Model, Concurrency & SnapStart

> **In plain words**
>
> **In plain English**
>
> You upload a function, something triggers it, AWS finds a machine to run it on, and you pay for the milliseconds it ran. No servers to patch and no capacity to plan. The details that matter in practice are the **cold start** (the first call waits while a new environment boots), the fact that a warm environment is reused — so anything you leave in memory is still there next time — and the concurrency limit that decides how many can run at once.

> **Interactive animation:** `lambda-lifecycle` — rendered by the page script in the HTML version.

<a id="33-1-execution"></a>

### 33.1 The execution environment

Each concurrent request gets its own **execution environment** — a Firecracker micro-VM with your code, your runtime, 512 MB to 10 GB of ephemeral `/tmp`, and memory from 128 MB to 10,240 MB. CPU is allocated *proportionally to memory*: roughly one full vCPU at 1,769 MB, and up to six vCPUs at the maximum. An environment handles one request at a time and is reused for subsequent requests while traffic continues, then frozen and eventually discarded.

The practical consequences: initialise SDK clients, database pools and configuration at **module scope** so they are shared across invocations; never store request state in a global, because the next request on that environment will see it; and remember that background work started but not awaited may be frozen mid-flight when the handler returns and resume unpredictably on the next invocation.

<a id="33-2-invocation"></a>

### 33.2 Invocation models

| Model | Callers | Retries | Failure destination |
| --- | --- | --- | --- |
| Synchronous | API Gateway, ALB, function URL, SDK `Invoke` | None — the caller decides | The caller sees the error |
| Asynchronous | S3, SNS, EventBridge | 2 automatic retries, with delay | On-failure destination or DLQ |
| Event source mapping | SQS, Kinesis, DynamoDB Streams, MSK | Lambda polls and retries per its config | Queue DLQ or stream failure destination |

Stream sources (Kinesis and DynamoDB Streams) are ordered per shard, which means **a failing batch blocks that shard** until it succeeds or expires. Configure `BisectBatchOnFunctionError`, `MaximumRetryAttempts` and an on-failure destination, or one poison record halts a partition for a day.

<a id="33-3-concurrency"></a>

### 33.3 Concurrency and cold starts

An account has a default limit of 1,000 concurrent executions per Region, **shared across every function**. *Reserved* concurrency carves out a guaranteed slice for one function and simultaneously caps it — which is how you both protect a critical function and protect a fragile downstream database from an aggressive one. *Provisioned* concurrency keeps a number of environments initialised and warm, eliminating cold starts at the cost of paying while idle.

Levers on cold start, in order of value: reduce package size; move rarely used imports inside the handler; increase memory (more CPU makes initialisation finish sooner); choose a fast-starting runtime; use **SnapStart**, which snapshots the initialised environment and restores it (available for Java, Python and .NET); and only then buy provisioned concurrency. Periodic "warming" pings are close to useless, because each ping warms exactly one environment while a burst needs hundreds.

> **Warning**
>
> **A Lambda in a VPC can reach private resources and cannot reach the internet** unless the subnet routes to a NAT Gateway or the relevant VPC endpoints exist. Since 2019 the ENIs are shared and the old cold-start penalty is gone, but the connectivity rule is unchanged — and "my function times out calling a third-party API after I put it in a VPC" remains one of the most frequently asked Lambda questions.

<a id="34-api-gateway"></a>

## 34. API Gateway — REST vs HTTP APIs, Auth & Throttling

> **In plain words**
>
> **In plain English**
>
> A managed front door for your API. It gives you an HTTPS address and a custom domain, checks who the caller is, throttles anyone hammering you, and forwards the request to a Lambda function or a service behind it. It exists so that every one of your functions does not have to reimplement authentication, rate limiting and TLS for itself.

|   | HTTP API | REST API | WebSocket API |
| --- | --- | --- | --- |
| Cost | ~70% cheaper | Higher | Per message + connection-minute |
| Latency | Lower | Higher | — |
| Auth | JWT, IAM, Lambda authorizer | All of those, plus Cognito user pools, plus API keys | IAM, Lambda authorizer |
| Missing vs REST | No request/response transformation, no usage plans, no caching, no WAF | — | — |
| Choose it when | Default for new APIs | You need caching, usage plans, WAF or heavy transformation | Chat, live updates, streaming clients |

API Gateway gives you throttling and quotas, request validation against a JSON schema, stages and canary deployments, custom domains with ACM certificates, authorizers, and CloudWatch and X-Ray integration. Its direct **service integrations** are underused: an endpoint can put a message on SQS or an item in DynamoDB with no Lambda at all, which removes a whole component from the critical path.

<a id="34-1-cors"></a>

### 34.1 CORS, and why it is always the problem

A browser making a cross-origin request with a non-simple method or header first sends an `OPTIONS` preflight. Three failures account for nearly every CORS ticket: the `OPTIONS` route is not configured, so the preflight 403s; the error responses (4xx and 5xx generated by API Gateway itself, not your code) carry no CORS headers, so a real error appears in the browser as a CORS error and sends you looking in the wrong place; and CORS is configured in *both* API Gateway and the Lambda, which then double-set the header and invalidate it.

> **Tip**
>
> **The way to never think about CORS again is to remove the cross-origin part.** Serve the front end and the API from the same domain by putting both behind one CloudFront distribution, with `/api/*` routed to the API and everything else to the S3 origin. Same origin, no preflight, no headers to configure, and one WAF and one set of logs.

> **Key idea**
>
> **Decide early whether you need API Gateway at all.** A Lambda **function URL** is free and sufficient for a webhook receiver or an internal endpoint. An **ALB** is cheaper than API Gateway above roughly a million requests per day and integrates with Lambda too. API Gateway earns its price when you want authorizers, per-client throttling, request validation and staged deployments — not merely because the target happens to be a Lambda.

<a id="35-containers"></a>

## 35. Containers — ECR, ECS, Fargate & EKS

> **In plain words**
>
> **In plain English**
>
> Four pieces of the same story. **ECR** is the private shelf where your Docker images live. **ECS** is AWS's own, fairly simple scheduler that keeps N copies of your container running. **Fargate** means you never see the underlying servers at all. **EKS** is managed Kubernetes — far more power and far more moving parts, worth it mainly if you already speak Kubernetes.

<a id="35-1-ecr"></a>

### 35.1 ECR

The Elastic Container Registry stores images, scans them for vulnerabilities (basic scanning on push, or enhanced scanning through Inspector for continuous rescanning as new CVEs are published), and supports immutable tags — which you should turn on, because a mutable `latest` means you cannot say what is running. Lifecycle policies expire untagged and old images so the registry does not grow forever. Authentication is an IAM-derived token, so a pull requires `ecr:GetAuthorizationToken` plus repository permissions, and that is why an ECS *execution* role missing ECR permissions produces a task that never starts.

<a id="35-2-ecs"></a>

### 35.2 ECS

ECS has three objects. A **task definition** is an immutable revision describing one or more containers: image, CPU, memory, port mappings, environment, secrets, logging, and the task and execution roles. A **task** is a running instance of one. A **service** maintains a desired number of tasks, registers them with a load balancer, and performs deployments.

> **Interactive animation:** `ecs-deploy` — rendered by the page script in the HTML version.

**Fargate** is a launch type with no instances: you declare CPU and memory per task and AWS runs it. **EC2** launch type places tasks on instances you own, which is cheaper at sustained scale and necessary for GPUs, custom kernels, daemon containers and very high task density. Fargate is the right default; move to EC2 when a specific requirement or a modelled cost saving pushes you.

Networking on Fargate is always `awsvpc` mode: each task gets its own ENI with its own private IP and its own security groups, which makes per-task network policy straightforward. Service discovery comes from **Cloud Map** (DNS names for tasks) or from a load balancer. For one-off and scheduled work, **ECS Exec** gives you a shell inside a running task without SSH, and EventBridge Scheduler runs a task on a cron.

<a id="35-3-eks"></a>

### 35.3 EKS

EKS is managed Kubernetes: AWS runs the control plane across three AZs; you run the data plane as managed node groups, self-managed nodes, or Fargate profiles. The AWS-specific pieces you must understand are the ones that bridge Kubernetes concepts to AWS ones:

- **Pod Identity** or **IRSA** — maps a Kubernetes service account to an IAM role, so pods get AWS credentials without node-level roles.
- **VPC CNI** — pods get real VPC IP addresses, which is excellent for security-group integration and means *IP exhaustion is a real capacity limit*. Prefix delegation raises the density considerably.
- **AWS Load Balancer Controller** — turns Ingress objects into ALBs and Services into NLBs.
- **Karpenter** — provisions right-sized nodes in seconds based on pending pods, largely replacing the cluster autoscaler and node group capacity planning.
- **EBS/EFS CSI drivers** — persistent volumes.

> **Key idea**
>
> **Choose EKS for a reason you can name.** Portability across clouds, an existing Kubernetes investment, a required operator ecosystem, or a platform team that already runs it. If none of those apply, ECS on Fargate delivers the same outcome with a fraction of the operational surface — no control-plane upgrades, no CNI tuning, no CRD version drift. "It is the industry standard" is a description of popularity, not a requirement.

<a id="36-step-functions"></a>

## 36. Step Functions & Workflow Orchestration

> **In plain words**
>
> **In plain English**
>
> For a process with several steps — charge the card, reserve stock, send the email — you draw it as a flowchart instead of writing the glue yourself. Step Functions then runs it, remembers where each execution got to, retries the flaky steps, follows the branches, can wait for days if needed, and shows you a picture of exactly where a run failed.

Once a process has more than about three steps with retries, branches and partial failures, hand-rolling it in Lambda becomes a distributed-systems project you did not intend to start. **Step Functions** is a managed state machine: you declare states, transitions, retry policies and error handling, and AWS runs it durably, keeping the full execution history for inspection.

```json
{
  "Comment": "Order fulfilment with compensation on failure",
  "StartAt": "ReserveStock",
  "States": {
    "ReserveStock": {
      "Type": "Task",
      "Resource": "arn:aws:states:::dynamodb:updateItem",
      "Parameters": { "TableName": "inventory", "Key": {"sku": {"S.$": "$.sku"}} },
      "Retry": [{
        "ErrorEquals": ["States.TaskFailed", "DynamoDB.ThrottlingException"],
        "IntervalSeconds": 1, "MaxAttempts": 4, "BackoffRate": 2.0, "JitterStrategy": "FULL"
      }],
      "Catch": [{ "ErrorEquals": ["States.ALL"], "Next": "FailOrder" }],
      "Next": "ChargeCard"
    },
    "ChargeCard": {
      "Type": "Task",
      "Resource": "arn:aws:states:::lambda:invoke",
      "Parameters": { "FunctionName": "charge", "Payload.$": "$" },
      "Catch": [{ "ErrorEquals": ["States.ALL"], "Next": "ReleaseStock" }],
      "Next": "ShipInParallel"
    },
    "ShipInParallel": {
      "Type": "Parallel",
      "Branches": [
        { "StartAt": "NotifyWarehouse", "States": {
            "NotifyWarehouse": {"Type": "Task",
              "Resource": "arn:aws:states:::sqs:sendMessage",
              "Parameters": {"QueueUrl": "https://sqs…/warehouse",
                             "MessageBody.$": "$"}, "End": true}}},
        { "StartAt": "SendEmail", "States": {
            "SendEmail": {"Type": "Task",
              "Resource": "arn:aws:states:::lambda:invoke",
              "Parameters": {"FunctionName": "email", "Payload.$": "$"},
              "End": true}}}
      ],
      "End": true
    },
    "ReleaseStock": { "Type": "Task",
      "Resource": "arn:aws:states:::lambda:invoke",
      "Parameters": {"FunctionName": "release-stock", "Payload.$": "$"},
      "Next": "FailOrder" },
    "FailOrder": { "Type": "Fail", "Error": "OrderFailed" }
  }
}
```

|   | Standard workflow | Express workflow |
| --- | --- | --- |
| Duration | Up to 1 year | Up to 5 minutes |
| Execution model | Exactly-once | At-least-once |
| Pricing | Per state transition | Per execution and duration — far cheaper at volume |
| History | Full visual history retained | CloudWatch Logs only |
| Use for | Long-running business processes, human approval steps | High-volume short pipelines, streaming ingestion |

Two capabilities to know by name. **Callback patterns** (`.waitForTaskToken`) pause a workflow until an external system — a human approver, a third party — calls back with the token, for up to a year. And **Map state**, especially distributed map, fans out over millions of items in S3 with controlled concurrency, which turns "process every object in this bucket" into a configuration.

> **Tip**
>
> **Step Functions can call over 200 AWS services directly**, without a Lambda in between. A workflow that reads DynamoDB, publishes to SNS, starts a Glue job and waits for it needs no function code at all — which removes the code you would otherwise have to test, patch, secure and observe. Look for the direct integration before writing a "glue" Lambda.

<a id="37-messaging"></a>

## 37. Messaging Internals — SQS, SNS & EventBridge

> **In plain words**
>
> **In plain English**
>
> Ways for services to talk without waiting for each other. **SQS** is a to-do list: work piles up safely and one worker takes each job. **SNS** is a megaphone: one announcement, every subscriber gets a copy. **EventBridge** is a sorting office that reads each event and routes it to whoever asked for that type. The payoff is that a slow or broken consumer no longer breaks the producer.

> **Interactive animation:** `sqs-visibility` — rendered by the page script in the HTML version.

<a id="37-1-sqs"></a>

### 37.1 SQS

A queue holds messages up to 256 KB (larger payloads go to S3 with the extended client library) for up to 14 days. Consumers *receive* a message, which makes it invisible for the **visibility timeout**, and *delete* it when done — deletion is the acknowledgement. Failing to delete means redelivery, which is the entire durability model.

|   | Standard | FIFO |
| --- | --- | --- |
| Throughput | Effectively unlimited | 300/s, or 3,000/s batched; higher with high-throughput mode |
| Ordering | Best effort | Strict, per message group ID |
| Delivery | At-least-once | Exactly-once processing, with a 5-minute dedup window |

Use **long polling** (`WaitTimeSeconds` of 20) always: it reduces empty receives, cost and latency simultaneously, and there is no case where short polling is better. Configure a **redrive policy** to a dead-letter queue on every queue, and alarm on the DLQ's depth — a DLQ nobody watches is a folder of lost work.

The metric to alarm on is `ApproximateAgeOfOldestMessage`, not queue depth. Depth tells you how much work exists; age tells you whether you are keeping up, which is what actually matters to the person waiting.

<a id="37-2-sns"></a>

### 37.2 SNS

SNS is push-based publish/subscribe. A publisher sends to a topic and every subscriber gets a copy — Lambda, SQS, HTTPS endpoints, email, SMS, and mobile push. It has no storage of its own, so a subscriber that is down misses messages unless you set a retry policy and a DLQ. Message filtering on attributes (and now on the message body) lets subscribers receive only what they care about.

The canonical pattern is **fan-out to queues**: SNS topic → several SQS queues → one consumer each. That combines SNS's cheap duplication with SQS's durability and independent retries, and it is a better default than subscribing Lambdas directly.

<a id="37-3-eventbridge"></a>

### 37.3 EventBridge

> **Interactive animation:** `eventbridge-fanout` — rendered by the page script in the HTML version.

EventBridge routes structured JSON events using content-based rules, with three distinguishing capabilities: the **default bus** receives events from AWS services themselves (an EC2 state change, an ECS task stopping, a CodePipeline stage failing), **partner event sources** bring SaaS events in directly, and the **schema registry** can generate typed bindings from observed events. **EventBridge Pipes** connects a source to a target with optional filtering and enrichment, replacing a great deal of glue code, and **EventBridge Scheduler** is a managed cron for over 200 targets with millions of schedules.

> **Key idea**
>
> **The selection rule.** Work that must survive a slow consumer → SQS. One message to many subscribers, cheaply → SNS. Routing based on event content, or consuming AWS/SaaS events → EventBridge. A multi-step process with retries and compensation → Step Functions. Ordered, replayable, high-volume records with multiple independent readers → Kinesis. They compose: EventBridge → SQS → Lambda is one of the most common shapes on AWS.

<a id="38-streaming"></a>

## 38. Streaming — Kinesis, Firehose & MSK

> **In plain words**
>
> **In plain English**
>
> A queue throws a message away once it is handled. A **stream** keeps it, like a tape, so several different teams can read the same events at their own pace and rewind if their code was wrong. **Kinesis** is AWS's version, **MSK** is managed Apache Kafka, and **Firehose** is the no-code pipe that just dumps the stream into S3 or a warehouse.

Queues delete a message once it is processed. **Streams** keep an ordered log that many independent consumers read at their own positions, and that can be replayed. That difference — replay and multiple independent readers — is the reason to choose a stream.

| Service | Model | Use for |
| --- | --- | --- |
| Kinesis Data Streams | Sharded log, 1–365 day retention, ordered per shard | Real-time ingestion with multiple consumers and replay |
| Data Firehose | Fully managed delivery, no shards | Buffer and land data in S3, Redshift, OpenSearch or Splunk |
| MSK | Managed Apache Kafka | Existing Kafka ecosystems, Connect, Streams, exact API compatibility |
| Managed Flink | Apache Flink | Stateful stream processing, windowed aggregation, SQL over streams |

A Kinesis **shard** supports 1 MB/s or 1,000 records per second in, and 2 MB/s out shared across consumers — or 2 MB/s per consumer with enhanced fan-out. Records are ordered within a shard, and the partition key determines the shard, so the same hot-key problem as DynamoDB applies: a partition key with poor cardinality creates a hot shard that throttles while the stream is mostly idle. On-demand mode removes shard management at higher cost.

> **Tip**
>
> **If all you need is "get this data into S3 reliably", use Firehose.** No shards, no consumers, no checkpointing, automatic buffering, compression, Parquet conversion and partitioning. Teams routinely build a Kinesis stream plus a Lambda consumer plus retry logic to reproduce what Firehose does as configuration.

<a id="39-analytics"></a>

## 39. Analytics — Athena, Glue, Redshift & OpenSearch

> **In plain words**
>
> **In plain English**
>
> Asking questions of data that already sits in S3. **Athena** runs plain SQL straight over those files and charges by the data scanned. **Glue** keeps the catalogue of what those files contain and cleans them up. **Redshift** is a proper data warehouse for heavy, repeated reporting. **OpenSearch** is for free-text search and poking around in logs.

The AWS analytics story is built on the idea that **S3 is the data lake** and the engines are interchangeable readers of it. Storage and compute are separated, so you can point several tools at the same files.

- **Glue Data Catalog** — the shared metastore: databases, tables, schemas, partitions. Hive-compatible, and used by Athena, Redshift Spectrum, EMR and Glue ETL alike.
- **Glue ETL** — serverless Spark for transformation, with crawlers that infer schemas from files.
- **Athena** — serverless SQL over S3, billed per terabyte scanned. No cluster, no loading, no maintenance.
- **Redshift** — a columnar MPP warehouse for repeated, complex analytical queries over curated data. Redshift Serverless removes cluster management; Spectrum queries S3 directly.
- **EMR** — managed Spark, Hive, Presto and HBase when you need the full ecosystem or fine-grained control.
- **OpenSearch** — full-text search, log analytics and dashboards.
- **QuickSight** — BI dashboards, priced per user or per session.
- **Lake Formation** — fine-grained (column, row and cell level) permissions over the lake, layered on top of the catalog.

The performance and cost rules for a lake are the same three every time: **columnar format** (Parquet or ORC) so a query reads only the columns it needs; **partitioning** by the columns you filter on, usually date; and **file size** around 128–512 MB, because thousands of small files cost far more in request overhead than they save in granularity. Open table formats — Iceberg, Hudi, Delta — add ACID transactions, schema evolution and time travel on top, and Iceberg has become the default choice on AWS.

> **Key idea**
>
> **Athena or Redshift?** Athena when the queries are ad hoc, intermittent, and over data that already lives in S3 — you pay only when you query. Redshift when the same complex queries run constantly over curated data and you need consistent sub-second dashboards, joins across large fact tables, and concurrency scaling. Many organisations use both: Athena for exploration on the raw lake, Redshift for the modelled warehouse serving the business.

<a id="40-bedrock-genai"></a>

## 40. Generative AI on AWS — Amazon Bedrock & SageMaker

- **Managed GenAI** `Amazon Bedrock` <!-- great -->
- **Custom ML / Weights** `Amazon SageMaker` <!-- good -->
- **Private access** `VPC Interface Endpoint (PrivateLink)` <!-- great -->
- **Safety boundary** `Bedrock Guardrails` <!-- good -->

**Amazon Bedrock** is AWS's fully managed, serverless API for Foundation Models (Claude, Amazon Nova, Llama, Titan Embeddings, and others). You do not provision GPU instances or manage model servers: you call a unified `Converse` API authenticated with IAM, pay per input/output token (or Provisioned Throughput for guaranteed TPS), and your prompts and completions are never used to train AWS or third-party base models.

> **Analogy** 🏛️
>
> **Picture it — a reference library with a security desk**
>
> Calling a Foundation Model directly is like asking a brilliant generalist who has never read your company's internal handbook. **Knowledge Bases (RAG)** gives that generalist a live search desk connected to your private S3 binders so every answer is grounded in your latest documents. **Guardrails** is the compliance officer at the door who strips out customer SSNs before the question is even asked and blocks off-topic answers before they leave the building.

> **Interactive animation:** `bedrock-rag` — rendered by the page script in the HTML version.

<a id="40-1-converse-and-rag"></a>

### 40.1 Unified Converse API & Knowledge Bases (RAG)

Instead of writing provider-specific JSON payloads for each model family, use Bedrock's **Converse API**. It normalises system prompts, multi-turn messages, tool definitions, and streaming (`ConverseStream`) across models — switching from Amazon Nova to Claude is a one-line `modelId` change.

```python
import boto3

bedrock = boto3.client("bedrock-runtime", region_name="us-east-1")

resp = bedrock.converse(
    modelId="us.amazon.nova-pro-v1:0",
    system=[{"text": "Answer in one concise sentence."}],
    messages=[{"role": "user", "content": [{"text": "Why use S3 Gateway Endpoints?"}]}],
    inferenceConfig={"maxTokens": 120, "temperature": 0.2},
)

print(resp["output"]["message"]["content"][0]["text"])
# S3 Gateway Endpoints route S3 traffic privately inside AWS at no hourly or per-GB charge, avoiding NAT Gateway costs.
print(resp["usage"])
# {'inputTokens': 21, 'outputTokens': 24, 'totalTokens': 45}
```

For private company data, **Bedrock Knowledge Bases** automates the entire Retrieval-Augmented Generation (RAG) pipeline: it watches an S3 bucket, chunks documents, generates embeddings (e.g., Titan Text Embeddings v2), stores vectors in OpenSearch Serverless, Aurora pgvector, or S3 Vectors, and exposes a single `retrieve_and_generate` call that returns grounded answers with source citations.

```python
agent_rt = boto3.client("bedrock-agent-runtime", region_name="us-east-1")

rag = agent_rt.retrieve_and_generate(
    input={"text": "What is our EU customer data retention window?"},
    retrieveAndGenerateConfiguration={
        "type": "KNOWLEDGE_BASE",
        "knowledgeBaseConfiguration": {
            "knowledgeBaseId": "KB12345678",
            "modelArn": "arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-3-5-sonnet-20241022-v2:0",
            "generationConfiguration": {
                "guardrailConfiguration": {
                    "guardrailId": "gr-abc12345",
                    "guardrailVersion": "1",
                }
            },
        },
    },
)

print(rag["output"]["text"])
# EU customer records are retained for 36 months and purged automatically via S3 Lifecycle rules [1].
print(rag["citations"][0]["retrievedReferences"][0]["location"]["s3Location"]["uri"])
# s3://corp-policy-docs/eu-data-retention-2026.pdf
```

<a id="40-2-guardrails-and-agents"></a>

### 40.2 Guardrails, Agents & Prompt Caching

1. **Bedrock Guardrails** — Enforces denied topics, PII redaction/masking, prompt-injection filters, and **contextual grounding checks** (verifying that a RAG answer is supported by the retrieved chunks rather than hallucinated). Guardrails run independently of the model and return `stopReason: "guardrail_intervened"` when triggered.
2. **Cross-Region Inference Profiles** — Prefixing a model ID with `us.` or `eu.` routes requests across AWS Regions within that geography automatically, smoothing out single-Region throttling spikes without changing your IAM or code.
3. **Bedrock Agents** — Orchestrate multi-step reasoning loops that invoke Lambda functions (via OpenAPI action groups) and Knowledge Bases automatically, with trace logs for every thought and tool call.
4. **Prompt Caching & Batch Inference** — Cache repeated long system prompts or document prefixes to cut latency and input-token cost; use **Bedrock Batch Inference** (S3 input JSONL → S3 output JSONL) for offline workloads at ~50% lower token cost.

<a id="40-3-bedrock-vs-sagemaker"></a>

### 40.3 Bedrock vs Amazon SageMaker

1. **Choose Amazon Bedrock** when you want serverless API access to top Foundation Models, managed RAG (Knowledge Bases), Guardrails, or lightweight fine-tuning/distillation without managing GPU fleets.
2. **Choose Amazon SageMaker AI** when you train custom ML/deep-learning models from scratch, need full control over custom weights, container images, distributed GPU clusters (HyperPod), feature stores, or strict MLOps pipelines for tabular/vision/custom-LLM models.
3. **Hybrid pattern** — Many production teams run Bedrock for 90% of language/agent workloads and import a custom fine-tuned model from SageMaker into Bedrock Custom Model Import to serve it through the same IAM and Guardrails boundary.

<a id="40-4-edge-cases"></a>

### 40.4 Edge Cases & Failure Modes

```python
# Common failure: calling a model without cross-region inference or model access enabled
# botocore.exceptions.ClientError: An error occurred (ThrottlingException) when calling the Converse operation: Too many requests, please wait before trying again.
# botocore.exceptions.ClientError: An error occurred (AccessDeniedException) when calling the Converse operation: You don't have access to the model with the specified model ID.
```

- **Strength — Zero GPU ops with enterprise IAM & PrivateLink** You keep data inside AWS's private backbone, audit every invocation in CloudTrail, encrypt knowledge bases with KMS, and never manage CUDA drivers or GPU autoscaling.
- **Weakness — Token quotas and latency variance** On-demand endpoints share Regional capacity and can throttle under sudden bursts unless you use Cross-Region Inference Profiles or purchase Provisioned Throughput.

> **Warning**
>
> **Do not put raw prompts in CloudWatch Logs by default.** Bedrock Model Invocation Logging can write full prompts and responses to S3 or CloudWatch for auditing, which can inadvertently store customer PII in log buckets if you have not enabled Guardrails PII masking and strict KMS/bucket policies first.

> **Interview**
>
> **How interviewers probe GenAI on AWS:** They ask *"How do you build a private internal Q&A bot over 50,000 PDFs without leaking data to the public internet or retraining a model?"* The strong answer combines S3 + Bedrock Knowledge Bases (RAG), a VPC Interface Endpoint (PrivateLink) for Bedrock Runtime, IAM least-privilege roles, KMS encryption, and Bedrock Guardrails for PII and grounding checks.

**Interview question**

*Your customer-support RAG assistant on Bedrock works in staging, but in production it occasionally hallucinates refund policies and hits `ThrottlingException` during Monday morning peaks. What three architectural changes do you make?*

First, attach a **Bedrock Guardrail** with contextual grounding enabled so answers not supported by the retrieved S3 chunks are blocked or rewritten before reaching the user. Second, switch from a single-Region model ID to a **Cross-Region Inference Profile** (e.g., `us.` or `eu.`) — or buy Provisioned Throughput for baseline TPS — and configure standard adaptive retries in the SDK. Third, enable **Prompt Caching** for the static system prompt and policy rubric to cut token processing load and tail latency.

**Answer — resilient Converse call with Guardrail & Cross-Region profile**

```python
import boto3
from botocore.config import Config

client = boto3.client(
    "bedrock-runtime",
    region_name="us-east-1",
    config=Config(retries={"max_attempts": 5, "mode": "adaptive"}),
)

response = client.converse(
    modelId="us.anthropic.claude-3-5-sonnet-20241022-v2:0",
    messages=[{"role": "user", "content": [{"text": "Can I get a refund after 90 days?"}]}],
    guardrailConfig={
        "guardrailIdentifier": "gr-support-prod",
        "guardrailVersion": "2",
    },
)

print(response["stopReason"])
# end_turn
print(response["output"]["message"]["content"][0]["text"])
# Based on our policy, refunds are available within 30 days of purchase.
```

**Interview question**

*A team wants to run nightly sentiment analysis over 2 million customer reviews using Bedrock. They built a Lambda loop calling `Converse` concurrently and are hitting rate limits and high costs. How do you redesign it?*

Replace the synchronous Lambda loop with **Bedrock Batch Inference**. Write the 2 million prompts as JSONL files into S3, submit a single `create_model_invocation_job`, and let Bedrock process them asynchronously with its own managed throughput pool. It eliminates throttling headaches, removes Lambda execution cost, and cuts per-token inference pricing roughly in half.

**Answer — submitting an offline Bedrock Batch Inference job**

```bash
aws bedrock create-model-invocation-job   --job-name nightly-reviews-2026-12-08   --role-arn arn:aws:iam::123456789012:role/BedrockBatchRole   --model-id amazon.nova-lite-v1:0   --input-data-config '{"s3InputDataConfig":{"s3Uri":"s3://reviews-in/2026-12-08.jsonl"}}'   --output-data-config '{"s3OutputDataConfig":{"s3Uri":"s3://reviews-out/2026-12-08/"}}'
# {
#     "jobArn": "arn:aws:bedrock:us-east-1:123456789012:model-invocation-job/abc123def456"
# }
```

<a id="unit-9"></a>

## Unit 9 — Edge, Resilience & Operating at Scale

Global routing, edge compute, multi-Region disaster recovery, observability, security services, IaC, CI/CD, FinOps, Well-Architected, and your quick-reference playbooks.

<a id="41-route53"></a>

## 41. Route 53 & DNS Routing

> **In plain words**
>
> **In plain English**
>
> Route 53 is the phone book that turns `shop.example.com` into an address a browser can connect to. Because it also health-checks your endpoints, it can do more than answer blindly: send users to the nearest Region, split traffic 90/10 for a careful release, or stop handing out the address of a site that has just stopped responding.

> **Interactive animation:** `route53-routing` — rendered by the page script in the HTML version.

Route 53 is a global, authoritative DNS service with a 100% availability SLA, plus domain registration and health checking. Hosted zones are **public** (resolvable from the internet) or **private** (associated with VPCs, resolvable only inside them).

<a id="41-1-alias"></a>

### 41.1 Alias records

An **alias** is a Route 53 extension that points at an AWS resource — ALB, NLB, CloudFront, S3 website, API Gateway, another record in the zone. It is resolved inside Route 53 rather than by chaining a lookup, so it is free to query, it tracks the target's changing addresses automatically, and — uniquely — it can exist at the zone apex, where the DNS standard forbids a CNAME. There is no situation in which a CNAME to an AWS endpoint is preferable.

<a id="41-2-policies"></a>

### 41.2 Routing policies and health checks

| Policy | Chooses by |
| --- | --- |
| Simple | Nothing — one answer, no health awareness |
| Weighted | Relative weights — canaries, gradual migration, A/B |
| Latency | Measured network latency from the resolver to each Region |
| Failover | Primary while healthy, otherwise secondary |
| Geolocation | The user's country or continent — compliance and localisation |
| Geoproximity | Distance, with a bias dial to shift load between Regions |
| Multivalue answer | Up to 8 healthy records at random — poor man's load balancing |
| IP-based | The client's CIDR — useful for ISP-specific routing |

Health checks probe an endpoint (or watch a CloudWatch alarm, or aggregate other health checks) from multiple Regions. Attaching them to records is what turns a routing policy into a failover mechanism. Note the arithmetic: 30-second interval × 3 failures + the record TTL means realistic DNS failover takes roughly 90–150 seconds, and no configuration makes it seconds.

Inside a VPC, the **Route 53 Resolver** at base+2 answers for private hosted zones and forwards everything else. **Resolver endpoints** extend this to hybrid environments: inbound endpoints let on-premises resolvers query AWS private zones, outbound endpoints forward specified domains to on-premises DNS. **DNS Firewall** blocks queries to known-bad domains, which catches a great deal of malware command-and-control traffic.

<a id="42-cloudfront"></a>

## 42. CloudFront & Edge Compute

> **In plain words**
>
> **In plain English**
>
> CloudFront keeps copies of your pages, images and videos in hundreds of small sites around the world, so a user in Sydney is served locally instead of waiting on a server in Virginia. It makes things faster, cuts the load and the bandwidth bill on your origin, absorbs traffic spikes, and can even run small pieces of code at the edge.

> **Interactive animation:** `cloudfront-cache` — rendered by the page script in the HTML version.

CloudFront is a CDN with over 600 points of presence. It terminates TLS near the user, serves cached content from the edge, and carries cache misses to the origin over AWS's backbone. Its benefits divide into three, and only the first is what people expect:

1. **Caching** — a hit never reaches your origin, so a 95% hit ratio means your fleet handles a twentieth of the traffic.
2. **Connection termination** — even at a 0% hit ratio, terminating TLS a few milliseconds away and using the backbone typically saves 20–40% of latency for dynamic APIs.
3. **Security and economics** — it is where WAF and Shield attach, and CloudFront's data-transfer-out rate is lower than EC2's.

<a id="42-1-policies"></a>

### 42.1 Cache keys and policies

Three separate policies control behaviour and confusing them is the source of most CloudFront problems. The **cache policy** defines the cache key — which headers, cookies and query strings distinguish one cached variant from another — and the TTLs. The **origin request policy** defines what is *forwarded* to the origin, which can be more than is in the cache key. The **response headers policy** adds CORS and security headers at the edge without touching the origin.

Every value added to the cache key multiplies the number of variants and divides the hit ratio. Forwarding all headers is the single most common misconfiguration and effectively disables caching while still charging you for it.

<a id="42-2-security"></a>

### 42.2 Origin access and edge compute

**Origin Access Control** lets CloudFront sign requests to a private S3 bucket, so the bucket never needs public access. **Signed URLs and signed cookies** restrict content to authorised users with an expiry. **Field-level encryption** encrypts specific form fields at the edge so only a designated service can read them.

Two edge runtimes exist and they are not interchangeable. **CloudFront Functions** are sub-millisecond JavaScript at the edge location for header manipulation, URL rewrites, redirects and cache-key normalisation — extremely cheap, no network access. **Lambda@Edge** runs full Node or Python at the regional edge cache, can make network calls and take up to 30 seconds, and is correspondingly more expensive. Reach for Functions first; almost every request-manipulation task fits.

> **Warning**
>
> **Do not build a deployment process that depends on invalidations.** They take minutes, cost money past the free allowance, and are a manual step that will be skipped. Put a content hash in asset filenames, cache them for a year as immutable, and give the entry-point HTML a short TTL. Deploys then become atomic and instantaneous, with no purge at all.

<a id="43-multi-region-dr"></a>

## 43. Multi-Region Architectures & Disaster Recovery

- **RPO** `Max acceptable data loss (time)` <!-- good -->
- **RTO** `Max acceptable downtime (time)` <!-- good -->
- **4 AWS DR tiers** `Backup · Pilot Light · Warm Standby · Active-Active` <!-- great -->
- **Failover control** `Route 53 ARC + Health Checks` <!-- great -->

Multi-AZ protects you when a datacentre burns down; **Multi-Region** protects you when an entire AWS Region is degraded, unreachable, or subject to a regional control-plane event. Every Multi-Region architecture is a direct trade-off between two business numbers — **RPO** (Recovery Point Objective: how many minutes of data you can afford to lose) and **RTO** (Recovery Time Objective: how long you can be down) — against steady-state cost and write-conflict complexity.

> **Analogy** 🏥
>
> **Picture it — four ways to keep a hospital running after a city-wide blackout**
>
> **Backup & Restore** keeps blueprints and patient records in a vault in another city and builds a new clinic if needed (cheap, slow). **Pilot Light** keeps the patient database live and synced in the second city, with an empty clinic ready to staff up in minutes. **Warm Standby** keeps a small clinic open with a skeleton crew that scales up immediately. **Active-Active** runs two full hospitals at 100% in both cities at all times — instant failover, double the payroll, and you must coordinate charts whenever a patient visits both.

> **Interactive animation:** `dr-strategies` — rendered by the page script in the HTML version.

<a id="43-1-four-dr-tiers"></a>

### 43.1 The Four Disaster Recovery Strategies

1. **Backup & Restore (RPO: hours, RTO: hours, Cost: $)** — Replicate RDS snapshots, EBS snapshots, and S3 objects (via S3 CRR) to the DR Region; store your infrastructure in IaC (Terraform/CDK/CloudFormation). Zero compute runs in DR until an outage occurs.
2. **Pilot Light (RPO: seconds–minutes, RTO: 10s of minutes, Cost: $$)** — Keep the *data plane* continuously replicating (Aurora Global Database or RDS cross-Region read replica, S3 CRR) while stateless compute (ASG / ECS tasks) stays at `desiredCount = 0`. On failover, promote the database and scale compute up.
3. **Warm Standby (RPO: seconds, RTO: minutes, Cost: $$$)** — Run a scaled-down, always-live copy of the full stack in DR (e.g., 10% capacity) receiving continuous replication. You can run synthetic canary tests against the DR stack every day, and failover is just DB promotion + scaling out + DNS cutover.
4. **Multi-Site Active-Active (RPO: near-zero, RTO: seconds, Cost: $$$$)** — Both Regions serve live production traffic simultaneously behind Route 53 latency-based routing or AWS Global Accelerator. Requires globally distributed data stores like **DynamoDB Global Tables** or **Aurora Global Database** (with write forwarding or regional sharding).

<a id="43-2-data-replication"></a>

### 43.2 Cross-Region Data Replication Building Blocks

1. **Aurora Global Database** — Dedicated storage-level replication across Regions with typical lag under **1 second** and managed failover / switchover (`failover-global-cluster`) in under 1 minute.
2. **DynamoDB Global Tables** — Multi-active, multi-Region replication with last-writer-wins conflict resolution and sub-second propagation. Ideal for Active-Active stateless APIs.
3. **S3 Cross-Region Replication (CRR)** — Asynchronous object replication; add **S3 Replication Time Control (RTC)** for a 99.99% SLA of replicating within 15 minutes.
4. **Route 53 Application Recovery Controller (ARC)** — Provides **Routing Controls** (highly available data-plane on/off switches that work even if the AWS control plane in the failed Region is impaired) and **Zonal Shift / Zonal Autoshift** to evacuate a single impaired AZ in seconds.

```bash
# Promote a secondary Aurora Global Database cluster during a Region failover
aws rds failover-global-cluster   --global-cluster-identifier orders-global   --target-db-cluster-identifier arn:aws:rds:us-west-2:123456789012:cluster:orders-west   --allow-data-loss
# {
#     "GlobalCluster": {
#         "GlobalClusterIdentifier": "orders-global",
#         "Status": "failing-over"
#     }
# }
```

```python
import boto3

# Flip a Route 53 ARC Routing Control on the data plane (no control-plane dependency!)
arc = boto3.client(
    "route53-recovery-cluster",
    endpoint_url="https://abc123.us-west-2.route53-recovery-cluster.amazonaws.com",
    region_name="us-west-2",
)

arc.update_routing_control_states(
    UpdateRoutingControlStateEntries=[
        {"RoutingControlArn": "arn:aws:route53-recovery-control::123456789012:control/us-east-1-off", "RoutingControlState": "Off"},
        {"RoutingControlArn": "arn:aws:route53-recovery-control::123456789012:control/us-west-2-on", "RoutingControlState": "On"},
    ]
)
print("Traffic shifted to us-west-2 via ARC data plane")
# Traffic shifted to us-west-2 via ARC data plane
```

<a id="43-3-pitfalls"></a>

### 43.3 Failure Modes & Control-Plane Traps

1. **Relying on the AWS Control Plane during a Region outage** — During a severe event in `us-east-1`, APIs like `RunInstances`, `CreateStack`, or `ChangeResourceRecordSets` in that Region may be throttled or unavailable. That is why high-availability DR plans pre-provision static capacity (Warm Standby / Active-Active) and use **Route 53 ARC** data-plane switches rather than calling control-plane APIs during recovery.
2. **Untested DR is not DR** — Missing service quotas in the DR Region (`VcpuLimitExceeded`), stale AMIs, missing KMS keys, or un-replicated Secrets Manager secrets only show up when you actually run a GameDay failover.
3. **DNS TTL lag** — Route 53 failover records with a 3600-second TTL leave clients hitting the dead Region for an hour. Keep failover record TTLs at **60 seconds** (or use **AWS Global Accelerator** with static anycast IPs for sub-30-second cutover with zero DNS caching).

- **Strength — Explicit RPO/RTO alignment with business cost** Matching each tier to its real business impact avoids overspending on Active-Active for internal dashboards while protecting revenue-critical paths.
- **Weakness — Split-brain and silent drift** Active-Active writes across Regions can collide, and idle DR Regions silently drift in IAM, quotas, and secrets unless exercised on a schedule.

> **Warning**
>
> **Check your DR Region service quotas before an outage.** A Pilot Light or Warm Standby plan that scales from 2 to 200 Fargate tasks or EC2 instances during a failover will fail mid-incident if the DR Region still has default account quotas. Automate quota checks and run quarterly GameDay failovers.

> **Interview**
>
> **Never propose Multi-Region Active-Active without asking for RPO and RTO first.** If the interviewer says "30 minutes of downtime is fine and 5 minutes of data loss is acceptable", Pilot Light with Aurora Global Database saves ~70% over Active-Active and avoids multi-Region write-conflict bugs completely.

**Interview question**

*Your payment API runs in `us-east-1` with an RPO of < 1 minute and an RTO of < 10 minutes. Management wants to survive a full Region outage without paying double for full Active-Active compute. What architecture do you propose?*

Use **Warm Standby** (or **Pilot Light** if compute boot time is proven under 5 minutes) backed by an **Aurora Global Database** replicating asynchronously to `us-west-2` (< 1 second typical lag, meeting the < 1 min RPO). Run a minimal ECS Fargate footprint in `us-west-2` (2 tasks) with pre-approved service quotas, replicated Secrets Manager secrets, and Route 53 ARC routing controls + 60 s health-checked DNS. During an outage, promote Aurora (`failover-global-cluster` < 1 min), scale ECS via Application Auto Scaling, and flip the ARC switch.

**Answer — verifying Aurora Global Database replication lag before a GameDay**

```bash
aws cloudwatch get-metric-statistics   --namespace AWS/RDS   --metric-name AuroraGlobalDBReplicationLag   --dimensions Name=DBClusterIdentifier,Value=orders-west   --start-time 2026-12-08T15:00:00Z   --end-time 2026-12-08T15:10:00Z   --period 60 --statistics Average   --region us-west-2
# {
#     "Label": "AuroraGlobalDBReplicationLag",
#     "Datapoints": [
#         {"Timestamp": "2026-12-08T15:05:00+00:00", "Average": 412.5, "Unit": "Milliseconds"}
#     ]
# }
```

**Interview question**

*Why might a Route 53 failover record still send 20% of mobile app users to a failed Region for 15 minutes after health checks turn red, and how do you fix it?*

Recursive DNS resolvers and mobile OS/JVM caches do not always honour short DNS TTLs. If you need deterministic sub-minute failover without depending on client DNS caches, put **AWS Global Accelerator** in front of your regional ALBs: clients connect to two static anycast IP addresses, and Global Accelerator shifts traffic to the healthy Region at the AWS edge within ~30 seconds.

**Answer — checking Global Accelerator endpoint group health**

```bash
aws globalaccelerator describe-endpoint-group   --endpoint-group-arn arn:aws:globalaccelerator::123456789012:accelerator/1234abcd/listener/5678efgh/endpoint-group/us-west-2   --query 'EndpointGroup.{Region:EndpointGroupRegion,Dial:TrafficDialPercentage,Endpoints:EndpointDescriptions[].HealthState}'
# {
#     "Region": "us-west-2",
#     "Dial": 100.0,
#     "Endpoints": ["HEALTHY"]
# }
```

<a id="44-observability"></a>

## 44. Observability at Scale — CloudWatch, X-Ray & CloudTrail

> **In plain words**
>
> **In plain English**
>
> Three different questions, three tools. **CloudWatch** answers "is anything wrong?" with metrics, logs and alarms that page someone. **X-Ray** answers "where exactly is the time going?" by following one request through every service it touches. **CloudTrail** answers "who did this?" by recording every AWS API call made in the account.

> **Interactive animation:** `cloudwatch-alarm` — rendered by the page script in the HTML version.

<a id="44-1-metrics"></a>

### 44.1 Metrics and alarms

A metric is identified by namespace, name and a set of dimensions. Note that **each unique combination of dimensions is a separate metric**, and a separate charge — which is why putting a user ID or a request ID in a dimension produces a spectacular bill. High-cardinality data belongs in logs, which are queryable, not in metric dimensions.

Alarms watch a metric or a metric-math expression over a number of periods, and support three types: static thresholds, **anomaly detection** (a learned band around expected behaviour, good for metrics with a daily cycle), and **composite** alarms that combine others with boolean logic to cut alert noise. Set `treatMissingData` deliberately for every alarm; the default of `missing` means a completely dead service produces `INSUFFICIENT_DATA` rather than a page.

<a id="44-2-logs"></a>

### 44.2 Logs

CloudWatch Logs organises streams into groups. **Set a retention period on every group** — the default is to keep data forever, and log storage silently becomes a major line item. **Logs Insights** queries with a purpose-built language; **metric filters** turn a log pattern into a metric you can alarm on; **subscription filters** stream logs onward to Firehose, OpenSearch or a third party in real time.

Emit **structured JSON** with a correlation ID, and Insights can aggregate and percentile it directly. The **Embedded Metric Format** goes further: a specially shaped JSON log line is extracted into a real CloudWatch metric with no separate API call, giving you metrics and the surrounding context from one write.

<a id="44-3-tracing"></a>

### 44.3 Tracing and auditing

**X-Ray** propagates a trace header through your services and assembles segments into a service map with timing per hop. It is the only practical way to answer "where did the 3 seconds go?" across several services, and it is what turns a vague latency complaint into a named dependency. **Application Signals** layers SLOs on top of the same data, using OpenTelemetry instrumentation.

**CloudTrail** records every API call: who, what, when, from which IP, with which parameters, and whether it succeeded. Management events are recorded free for 90 days; a trail to S3 gives you long-term retention, and CloudTrail Lake gives you SQL over the history. Data events (S3 object-level access, Lambda invocations) are opt-in and charged, but are often exactly what an investigation needs.

> **Key idea**
>
> **"Why did it break?" is usually answered by "what changed?"** — and CloudTrail plus AWS Config are the only services that know. Config records resource configuration over time, so you can see that a security group changed at 14:02 and what it looked like before. Turn both on organisation-wide into a locked-down log-archive account, and you have made every future incident investigation tractable.

<a id="45-security-services"></a>

## 45. Security Services — KMS, Secrets Manager, GuardDuty & WAF

> **In plain words**
>
> **In plain English**
>
> The services that protect you when something has already gone wrong. **KMS** holds encryption keys that never leave it, so stolen data is unreadable. **Secrets Manager** keeps passwords and API keys out of your source code and rotates them. **GuardDuty** watches the account for suspicious behaviour. **WAF** filters malicious web requests before they reach your app.

> **Interactive animation:** `kms-envelope` — rendered by the page script in the HTML version.

<a id="45-1-kms"></a>

### 45.1 KMS

KMS holds keys inside FIPS-validated hardware security modules and never releases the key material. Because it only encrypts payloads up to 4 KB, everything of size uses **envelope encryption**: `GenerateDataKey` returns a data key in plaintext and encrypted under the KMS key; you encrypt locally, store the encrypted data key beside the ciphertext, and discard the plaintext.

A **key policy** is a resource policy on the key and is the primary access control — IAM alone is not sufficient unless the key policy delegates to IAM. This is why an `AccessDenied` reading an encrypted S3 object often has nothing to do with S3. Prefer **customer managed keys** where it matters: they give you a key policy, automatic annual rotation, grants, aliases and, decisively, the ability to disable the key and instantly revoke access to everything it protects. **CloudHSM** exists for single-tenant hardware and regulatory requirements that KMS cannot satisfy.

<a id="45-2-secrets"></a>

### 45.2 Secrets Manager and Parameter Store

|   | Secrets Manager | SSM Parameter Store |
| --- | --- | --- |
| Cost | ~$0.40 per secret per month + API calls | Standard tier free; advanced tier charged |
| Rotation | Built in, with Lambda rotation functions for RDS and others | None |
| Cross-account / cross-Region | Resource policy and replication | No |
| Use for | Credentials, API keys, anything that must rotate | Configuration, feature flags, non-rotating values |

<a id="45-3-detective"></a>

### 45.3 Detective and preventive services

- **GuardDuty** — continuously analyses CloudTrail, VPC Flow Logs, DNS logs, EKS audit logs and S3 data events for credential exfiltration, crypto-mining, reconnaissance and known-bad destinations. One click, no agents, and it finds real things.
- **Inspector** — continuous vulnerability scanning of EC2, ECR images and Lambda functions against the CVE database.
- **Macie** — discovers personal and sensitive data in S3.
- **Security Hub** — aggregates findings from all of the above against CIS and AWS Foundational benchmarks, organisation-wide.
- **Detective** — builds a behaviour graph so an investigation can follow a finding across resources and time.
- **IAM Access Analyzer** — identifies resources reachable from outside the account or organisation, validates policies, and generates least-privilege policies from CloudTrail history.
- **WAF** — layer 7 filtering on CloudFront, ALB, API Gateway and AppSync, with managed rule groups, rate limiting and bot control.
- **Shield Advanced** — L7 DDoS protection, a response team, and cost protection against attack-driven scaling charges.
- **Config** — records configuration history and evaluates rules, with automatic remediation.

> **Interactive animation:** `shared-responsibility` — rendered by the page script in the HTML version.

> **Key idea**
>
> **A minimum viable security baseline, in the order to do it.** Root MFA and no root access keys. Separate accounts per environment under Organizations. IAM Identity Center instead of IAM users. CloudTrail organisation-wide to a locked log-archive account. GuardDuty on everywhere. Block Public Access on at the account level. Default encryption on S3, EBS and RDS. Secrets in Secrets Manager. A budget alarm. That list takes an afternoon and eliminates the overwhelming majority of real-world AWS incidents.

<a id="46-iac"></a>

## 46. Infrastructure as Code — CloudFormation, CDK & Terraform

> **In plain words**
>
> **In plain English**
>
> Describe the infrastructure you want in a file and let a tool make reality match it, instead of clicking through the console and hoping. **CloudFormation** is AWS's built-in version, the **CDK** lets you write it in a real programming language, and **Terraform** does the same across clouds. The win is that the file lives in Git: reviewed, repeatable, and able to rebuild an entire environment from scratch.

> **Interactive animation:** `cfn-deploy` — rendered by the page script in the HTML version.

<a id="46-1-cloudformation"></a>

### 46.1 CloudFormation

A template declares resources; CloudFormation computes the difference between the declaration and reality and converges. A **stack** is the deployed instance of a template and owns the resources it created — which is what makes deletion, rollback and drift detection possible.

Template sections you will use: `Parameters` for inputs (with `AllowedValues` and `NoEcho`), `Mappings` for lookup tables, `Conditions` for environment differences, `Resources`, and `Outputs` (with `Export` for cross-stack references). Intrinsic functions — `!Ref`, `!GetAtt`, `!Sub`, `!If`, `!ImportValue`, `!FindInMap` — build the dependency graph automatically, so explicit `DependsOn` is rarely needed.

Behaviours to know: an **update** may modify in place, modify with interruption, or *replace* a resource, and a change set tells you which; a failure triggers automatic **rollback** of the whole stack; **drift detection** reports resources changed outside CloudFormation; **StackSets** deploy one template across many accounts and Regions; **nested stacks** and cross-stack exports compose large estates — noting that an exported value cannot be changed while another stack imports it, which is a common source of stuck updates.

<a id="46-2-cdk-sam-terraform"></a>

### 46.2 CDK, SAM and Terraform

**The same VPC and service, three ways**

```python
# AWS CDK - a real language that synthesises CloudFormation.
# L2 constructs encode sensible defaults; that is most of the value.
from aws_cdk import Stack, Duration, aws_ec2 as ec2, aws_ecs as ecs
from aws_cdk import aws_ecs_patterns as patterns
from constructs import Construct

class ApiStack(Stack):
    def __init__(self, scope: Construct, id: str, **kw):
        super().__init__(scope, id, **kw)

        # 3 AZs, public + private subnets, NAT, route tables - all of it
        vpc = ec2.Vpc(self, "Vpc", max_azs=3, nat_gateways=3)

        patterns.ApplicationLoadBalancedFargateService(
            self, "Api",
            vpc=vpc,
            cpu=512,
            memory_limit_mib=1024,
            desired_count=3,
            public_load_balancer=True,
            task_image_options=patterns.ApplicationLoadBalancedTaskImageOptions(
                image=ecs.ContainerImage.from_registry("acme/api:1.4.2"),
                container_port=8080,
            ),
            circuit_breaker=ecs.DeploymentCircuitBreaker(rollback=True),
            health_check_grace_period=Duration.seconds(60),
        )
        # ~20 lines replacing several hundred lines of YAML - and it is
        # still CloudFormation underneath, so change sets and rollback remain.
```

```yaml
# AWS SAM - CloudFormation with a serverless-shaped shorthand.
# The Transform line expands these into full CloudFormation resources.
AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31

Globals:
  Function:
    Runtime: python3.12
    Timeout: 30
    MemorySize: 1024
    Architectures: [arm64]
    Tracing: Active                 # X-Ray, one line
    Environment:
      Variables:
        TABLE: !Ref Orders

Resources:
  Api:
    Type: AWS::Serverless::HttpApi
    Properties:
      StageName: prod

  CreateOrder:
    Type: AWS::Serverless::Function
    Properties:
      Handler: app.create
      Policies:
        - DynamoDBWritePolicy: {TableName: !Ref Orders}   # scoped, not s3:*
      Events:
        Post:
          Type: HttpApi
          Properties: {ApiId: !Ref Api, Path: /orders, Method: POST}

  Orders:
    Type: AWS::DynamoDB::Table
    DeletionPolicy: Retain          # the line that saves the data
    Properties:
      BillingMode: PAY_PER_REQUEST
      AttributeDefinitions: [{AttributeName: pk, AttributeType: S}]
      KeySchema: [{AttributeName: pk, KeyType: HASH}]
```

```bash
# Terraform - multi-cloud, its own state file, plan/apply.
# The tradeoff: no CloudFormation rollback, and the state file is
# now a critical, lockable, backed-up asset you own.
terraform init -backend-config="bucket=acme-tfstate" \
               -backend-config="dynamodb_table=tf-locks"
terraform plan -out=tfplan          # ALWAYS review before apply
terraform apply tfplan

# generate a least-privilege policy from the plan rather than guessing
terraform show -json tfplan > plan.json

# CDK and SAM equivalents
cdk diff                            # what will change
cdk deploy --require-approval any-change
sam build && sam deploy --guided
sam local start-api                 # run the API locally in Docker
```

|   | CloudFormation | CDK | SAM | Terraform |
| --- | --- | --- | --- | --- |
| Language | YAML/JSON | TypeScript, Python, Java, Go, C# | YAML shorthand | HCL |
| State | AWS-managed | AWS-managed (it is CFN) | AWS-managed | Your own state file |
| Rollback | Automatic | Automatic | Automatic | Manual |
| Multi-cloud | No | No (CDKTF exists) | No | Yes |
| Best for | Simple, stable stacks | Complex apps, reusable constructs | Serverless | Multi-cloud, existing Terraform estates |

> **Warning**
>
> **Structure stacks by rate of change.** Network and DNS change yearly; databases change a few times a year; the application changes hourly. One stack containing all three means every application deploy risks the VPC and a failed rollback can wedge everything. Three layered stacks with exported outputs make a deployment's blast radius match its actual scope.

<a id="47-cicd"></a>

## 47. CI/CD on AWS — CodePipeline, CodeBuild & Deployment Safety

> **In plain words**
>
> **In plain English**
>
> The conveyor belt from a commit to production: build the code, run the tests, then roll it out gradually — a few servers at a time, or to 5% of users first — while watching the alarms, and put the old version back automatically if anything goes red. AWS has its own CodePipeline family for this, though plenty of teams drive the same deployments from GitHub Actions.

The AWS-native chain is **CodePipeline** (orchestration) driving **CodeBuild** (build and test) and **CodeDeploy** (deployment strategies), with **CodeArtifact** for private packages and **CodeConnections** linking to GitHub, GitLab or Bitbucket. Many teams instead run GitHub Actions or GitLab CI and use AWS only as the deployment target — which is a perfectly good choice, and made much better by OIDC federation.

```yaml
# GitHub Actions deploying to AWS with no stored credentials at all.
# The role's trust policy pins the repo and the branch (see section 6).
name: deploy
on:
  push:
    branches: [main]

permissions:
  id-token: write        # required to request the OIDC token
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: arn:aws:iam::123456789012:role/gha-deploy
          aws-region: eu-west-1

      - uses: aws-actions/amazon-ecr-login@v2
        id: ecr

      - name: Build and push
        run: |
          IMAGE=${{ steps.ecr.outputs.registry }}/api:${{ github.sha }}
          docker build --platform linux/arm64 -t "$IMAGE" .
          docker push "$IMAGE"
          echo "IMAGE=$IMAGE" >> "$GITHUB_ENV"

      - name: Deploy
        run: |
          aws cloudformation deploy \
            --template-file infra/api.yaml \
            --stack-name api-prod \
            --parameter-overrides ImageUri="$IMAGE" \
            --capabilities CAPABILITY_IAM \
            --no-fail-on-empty-changeset
```

Deployment strategies, and what each buys you:

| Strategy | Extra capacity | Rollback | Catches bad releases? |
| --- | --- | --- | --- |
| Rolling | Small overhead | Roll forward to the previous revision | Only via health checks |
| Blue/green | Double, briefly | Instant — switch the target back | Only if you test the green environment |
| Canary | Small | Automatic on alarm | Yes — this is the point |
| Linear | Small | Automatic on alarm | Yes, more gradually |

All of them are defeated by a database migration that only the new code understands. The discipline is **expand, migrate, contract**: deploy a schema change that both versions tolerate, deploy the code, backfill, and only then remove the old column in a later release. Two deployments and a wait, instead of one deployment and an outage.

> **Tip**
>
> **Deploy the same artefact to every environment.** Build the container image or the Lambda zip once, promote that exact digest through staging to production, and inject configuration at runtime from Parameter Store or Secrets Manager. Rebuilding per environment means production runs something no one has actually tested.

<a id="48-cost"></a>

## 48. Cost Management & FinOps Optimisation

> **In plain words**
>
> **In plain English**
>
> Finding out where the money actually goes and then spending less of it. Tag everything so the bill can be split by team, switch off what nobody uses, right-size the machines that are far bigger than they need to be, commit to a year for the workloads that never stop, and set an alarm on the budget so you learn about a runaway cost in hours rather than at the end of the month.

Section 12.3 covered how compute is *bought*. This section is about seeing where the money actually goes and reducing it, which is a different skill: the bill is denominated in usage types, not in applications, and the largest surprises are rarely in the line item you expected.

<a id="48-1-tools"></a>

### 48.1 The tools

- **Cost Explorer** — the first stop. Group by *usage type*, not just by service, to see which meter moved.
- **Budgets** — alerts on actual and forecast spend, per account, service or tag.
- **Cost Anomaly Detection** — machine-learning alerts on unusual spend patterns. Free, and should be on everywhere.
- **Cost and Usage Report** — the full hourly, resource-level dataset in S3, queryable with Athena.
- **Compute Optimizer** — right-sizing recommendations for EC2, EBS, Lambda and ECS from actual utilisation.
- **Trusted Advisor** — idle resources, unassociated Elastic IPs, low utilisation, and a security checklist.
- **Cost allocation tags** — activate them early; they cannot be applied retroactively to already-billed usage.

<a id="48-2-levers"></a>

### 48.2 The levers, in order of return

1. **Turn things off.** Non-production environments stopped outside working hours cost about 70% less. Nothing else comes close, and it is a scheduled Lambda.
2. **Delete orphans.** Unattached EBS volumes, old snapshots, unassociated Elastic IPs, idle load balancers, unused NAT Gateways, forgotten dev clusters.
3. **Fix data transfer.** Add S3 and DynamoDB gateway endpoints, keep chatty services in one AZ where availability permits, and serve internet egress through CloudFront.
4. **Buy Savings Plans** for the steady baseline once you can see what it is.
5. **Move to Graviton.** Around 20% cheaper and usually faster; often a one-line change.
6. **Use Spot** for anything interruptible.
7. **Right-size.** Compute Optimizer will tell you which instances are oversized.
8. **Storage lifecycle.** S3 lifecycle rules, log retention periods, EBS snapshot expiry.
9. **Re-architect.** Serverless for spiky workloads, caching to remove database load, queues instead of over-provisioned capacity.

> **Warning**
>
> **The costs people never predict are all data movement or all idle resources.** NAT Gateway processing, cross-AZ transfer at a cent per gigabyte in each direction, internet egress, CloudWatch Logs ingestion after debug logging was left on, unattached volumes, and the S3 multipart-upload parts nobody can see. Check these before spending a week tuning instance sizes.

<a id="49-well-architected"></a>

## 49. The Well-Architected Framework

> **In plain words**
>
> **In plain English**
>
> AWS's standard checklist for reviewing a design, grouped into six themes: can we operate it, is it secure, does it survive failure, is it fast enough, does it cost a sensible amount, and is it wasteful. It is not paperwork — it is a set of uncomfortable questions that reliably catch the thing everyone forgot.

Six pillars, each of which is really a set of questions to ask about a design. The framework is worth knowing not because it is a certification topic but because it is the checklist every AWS design review runs, and it catches real omissions.

| Pillar | The question | Concrete practices |
| --- | --- | --- |
| Operational excellence | Can we deploy safely and do we know when it breaks? | IaC, small frequent deploys, runbooks, structured logs, game days |
| Security | If a credential leaks, how far does it reach? | Least privilege, roles not keys, encryption everywhere, account separation |
| Reliability | What happens when one AZ disappears right now? | Multi-AZ, health checks, retries with backoff, tested backups, quotas raised |
| Performance efficiency | Are we using the right service or the familiar one? | Managed services, caching, right-sizing from data, Graviton |
| Cost optimisation | What are we paying for while nobody uses it? | Savings Plans, Spot, lifecycle rules, shut-down schedules, tagging |
| Sustainability | Are we using more hardware than the job needs? | Right-sizing, Graviton, efficient formats, Regions with lower carbon intensity |

<a id="49-1-reference"></a>

### 49.1 Three reference architectures

```text
A. Classic three-tier web application
                Route 53 (alias) → CloudFront (+WAF) → ALB → ECS Fargate ×3 AZs
                ↓
                Aurora PostgreSQL Multi-AZ
                ElastiCache Redis
                Static assets: S3 + OAC behind the same distribution
                Secrets: Secrets Manager · Logs/metrics/traces: CloudWatch + X-Ray

                B. Event-driven serverless API
                CloudFront → API Gateway HTTP API → Lambda → DynamoDB
                ↓
                EventBridge → SQS → Lambda (async work)
                ↓ failures
                DLQ + alarm
                No servers, no scaling policy, nothing billed while idle

                C. Data lake and analytics
                Sources → Kinesis Data Streams → Firehose → S3 (raw, Parquet, partitioned)
                ↓ Glue crawler + catalog
                Glue ETL → S3 (curated, Iceberg)
                ↓
                Athena (ad hoc) · Redshift (modelled) · QuickSight
                Lake Formation for column- and row-level permissions
```

<a id="50-cheat-sheet"></a>

## 50. Cheat Sheet

<a id="50-1-numbers"></a>

### 50.1 Numbers worth knowing

| Limit | Value |
| --- | --- |
| S3 object size | 5 TB (5 GB per single PUT) |
| S3 requests per prefix | 3,500 write / 5,500 read per second |
| S3 durability / availability | 99.999999999% / 99.99% |
| Lambda timeout / memory / package | 15 min / 10 GB / 250 MB unzipped, 10 GB image |
| Lambda default concurrency | 1,000 per Region, shared across all functions |
| DynamoDB item / partition throughput | 400 KB / 3,000 RCU and 1,000 WCU |
| DynamoDB GSI / LSI per table | 20 / 5 |
| SQS message / retention / visibility | 256 KB / 14 days / 12 hours max |
| Kinesis shard | 1 MB/s or 1,000 rec/s in; 2 MB/s out |
| VPC subnet reserved IPs | 5 per subnet |
| VPCs per Region (default) | 5 |
| STS session | 15 min – 12 h; 1 h when role chaining |
| RDS backup retention | Up to 35 days for PITR |
| CloudFormation resources per stack | 500 |
| API Gateway payload / timeout | 10 MB / 29 s (REST) |
| Aurora Global DB replication lag | Typically < 1 s (storage-level) |
| Bedrock Batch Inference discount | ~50% lower per-token cost vs on-demand |

<a id="50-2-errors"></a>

### 50.2 Errors and what they mean

| Error | Usual cause | Retry? |
| --- | --- | --- |
| `AccessDenied` after adding admin | Explicit deny: SCP, resource policy, boundary or KMS key policy | Never |
| `ThrottlingException` | API rate limit | Yes, with jitter |
| `ProvisionedThroughputExceeded` | DynamoDB capacity or a hot partition | Yes, but fix the key |
| `RequestTimeTooSkewed` | Clock more than 15 minutes out | No — fix NTP |
| `InsufficientInstanceCapacity` | No capacity for that type in that AZ | Yes, with a different type or AZ |
| ALB 502 | Target closed the connection; keep-alive shorter than idle timeout | — |
| ALB 503 | No healthy targets | — |
| Lambda `Task timed out` | VPC with no NAT/endpoint, or a downstream call with no timeout | — |
| Instance not in SSM | Missing instance profile policy, no route to SSM endpoints, or no agent | — |
| Bedrock `guardrail_intervened` | Input or output violated Guardrails (PII, denied topic, grounding) | No — inspect trace |

<a id="51-playbook"></a>

## 51. Pattern-Recognition Playbook

Design interviews and real design meetings are both pattern-matching exercises. These are the mappings from a stated requirement to the service that answers it.

> **Interactive animation:** `compute-choice` — rendered by the page script in the HTML version.

| When you hear… | Reach for | And say why |
| --- | --- | --- |
| "Users upload large files" | Presigned URL + multipart to S3 | Bytes never touch your server; bucket stays private |
| "Process a file after upload" | S3 event → SQS → Lambda | The queue absorbs bursts; the DLQ catches poison files |
| "Spiky, unpredictable traffic" | Lambda, or Fargate with target tracking | Pay per use; no capacity to guess |
| "Traffic spike overwhelms the database" | SQS in front, plus ElastiCache | Convert a spike into a backlog; remove read load |
| "Several services must react to one thing" | EventBridge → SQS per consumer | Independent retries and DLQs; publisher stays ignorant |
| "Multi-step process with retries" | Step Functions | Declarative retries, compensation, full execution history |
| "Global users complain about latency" | CloudFront, then latency-based Route 53 | Edge TLS and backbone help even at 0% hit ratio |
| "Sessions break when we scale" | ElastiCache or a JWT | State must leave the instance for it to be disposable |
| "Reads are slow, writes are fine" | Index, then cache, then read replica | Cheapest and most reversible first |
| "Millions of writes per second" | DynamoDB (or Kinesis if it is a stream) | Horizontal by key; no single writer |
| "We must never lose data on failover" | Multi-AZ or Aurora — synchronous replication | RPO of zero requires sync; replicas cannot promise it |
| "Protect against deletion and ransomware" | Versioning + cross-account replication + Object Lock | The copy must be somewhere production cannot reach |
| "Query logs and files with SQL" | Athena over partitioned Parquet | No cluster; cost scales with bytes scanned |
| "Private access to an AWS service" | VPC endpoint / PrivateLink | Never traverses the internet; removes NAT cost |
| "Third party needs access to our account" | Cross-account role with `ExternalId` | No shared keys; revocable; confused-deputy safe |
| "Deploy without downtime and roll back fast" | Canary with alarms, or blue/green | And expand/migrate/contract for the schema |
| "Our bill jumped and nothing changed" | Cost Explorer grouped by usage type | It is almost always data transfer or an orphan |
| "Private Q&A over internal docs with no data leakage" | Bedrock Knowledge Bases + Guardrails + PrivateLink | Managed RAG over S3; data never trains base models |
| "Survive a full Region outage with < 1 min RPO" | Pilot Light or Warm Standby + Aurora Global DB + Route 53 ARC | Sub-second storage replication + control-plane-free failover |

> **Interview**
>
> **The four questions to ask before designing anything.** What is the scale — requests per second, data volume, growth? What is the **RTO and RPO**? What are the read and write access patterns? What are the constraints — budget, compliance, team size, existing systems? Candidates who ask these first design appropriately; candidates who do not tend to propose multi-Region Kubernetes for a service with forty users.

<a id="52-where-to-go-next"></a>

## 52. Where to Go Next

Reading about AWS produces recognition; building on it produces knowledge. Each project below is deliberately small and adds exactly one new mechanism. Do them in order, in a personal account with a budget alarm set, and tear each one down afterwards.

1. **Secure the account.** Root MFA, no root keys, an IAM Identity Center user for yourself, a budget alert at $10, Cost Anomaly Detection on, CloudTrail on. Half an hour, and it is the habit that matters.
2. **Static site.** S3 + CloudFront with OAC, an ACM certificate in `us-east-1`, a Route 53 alias record. Deploy with hashed filenames and confirm you never need an invalidation.
3. **Build the VPC by hand once.** Three AZs, public and private subnets, IGW, one NAT, route tables, security groups. Then delete it and write it as CloudFormation. The second time teaches more than the first.
4. **Serverless CRUD API.** API Gateway + Lambda + DynamoDB with SAM. Add a GSI for a second access pattern and notice what it costs you to add it late.
5. **Break IAM on purpose.** Create a role with a deliberately narrow policy, watch it fail, and fix it using `simulate-principal-policy`. Then add a bucket policy that denies, and confirm that admin does not help.
6. **Containerise something.** Push an image to ECR, run it on ECS Fargate behind an ALB across three AZs, turn on the deployment circuit breaker, and deliberately deploy a broken image to watch it roll back.
7. **Add asynchrony.** S3 upload → EventBridge → SQS → Lambda → DynamoDB, with a DLQ and an alarm. Kill the consumer mid-message and watch the visibility timeout return it.
8. **Add a database.** RDS PostgreSQL Multi-AZ in private subnets, reached through Session Manager port forwarding. Trigger a failover from the console and time it.
9. **Observe it.** Structured JSON logs, a Logs Insights query for p99 by route, an alarm on p99 with `treatMissingData: breaching`, and X-Ray across the whole chain.
10. **Optimise it.** Add an S3 gateway endpoint and watch the NAT charge fall. Move a Lambda to `arm64`. Set log retention. Add S3 lifecycle rules.
11. **Automate the deployment.** GitHub Actions with OIDC — no stored credentials — building once and promoting the same image digest through two environments.
12. **Break it deliberately.** Terminate an instance, stop a task, revoke a security group rule, fill a disk. Write down what you saw, what alerted, and how long it took to notice. That document is worth more than another tutorial.

<a id="52-1-certifications"></a>

### 52.1 Official Resources & Next Steps

1. [AWS Courses Catalog](aws-courses.html) — return to the AWS study catalog.
2. [AWS Documentation](https://docs.aws.amazon.com/) — canonical service developer guides, API references, and quota tables.
3. [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) — the six pillars and design review checklists.
4. [AWS Architecture Center](https://aws.amazon.com/architecture/) — vetted reference architectures for multi-Region, serverless, and GenAI workloads.

<a id="52-2-certifications"></a>

### 52.2 Certifications, if you want them

Certifications are a reasonable syllabus and a poor substitute for building. **Solutions Architect Associate** is the broadest and most useful; **Developer Associate** goes deeper on Lambda, DynamoDB and deployment; **SysOps Associate** on operations and monitoring. The Professional and Specialty exams are genuinely difficult and assume real experience. If you do take one, build each service before you revise it — the questions are scenario-based, and recognition from having actually done it beats memorisation every time.

> **Key idea**
>
> **The habit that compounds fastest.** Every time something on AWS surprises you, write down the mechanism that explains it. "The bucket policy denied it even though I was admin" → explicit deny beats allow. "The response timed out but the request arrived" → NACLs are stateless. "It only fails during deploys" → keep-alive versus idle timeout. Two dozen of those notes and AWS stops surprising you, because you have stopped learning services and started learning the small number of rules underneath them.

---

TechToday Study Library — Amazon Web Services
