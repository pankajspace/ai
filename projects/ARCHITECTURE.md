# System Architecture — techtoday.click

Comprehensive architectural specification, infrastructure topology, networking, runtime conventions, security boundaries, CI/CD pipelines, and operational runbooks for the projects in this repository.

---

## 1. Architecture Overview and Core Philosophy

The `techtoday.click` platform is a production cloud environment hosting a portfolio of artificial intelligence applications, agentic systems, interactive labs, and educational study guides.

The primary architectural goal is **maximum operational efficiency and minimal cost footprint without sacrificing production-grade security, isolation, or developer ergonomics**.

### 1.1. Core Architectural Decisions

1. **No AWS Application Load Balancer (ALB):** An AWS ALB incurs a baseline cost of approximately $16 to $25 per month regardless of traffic. Nginx running directly on the EC2 host serves as the high-performance reverse proxy and SSL termination point, reducing infrastructure networking costs to $0.
2. **No AWS ECS or Fargate:** Running containers directly via Docker and Docker Compose on an EC2 instance avoids ECS cluster management fees, private VPC endpoint charges, and per-vCPU/GB Fargate runtime premiums, saving approximately $20 to $40 per month.
3. **Free Automated SSL Certificates:** AWS Certificate Manager (ACM) in `us-east-1` issues and auto-renews the TLS certificate for `techtoday.click` and `www.techtoday.click` on CloudFront at zero cost, while Let's Encrypt with Certbot automates TLS certificate issuance and renewal for `app.techtoday.click` directly on EC2 Nginx.
4. **Split DNS Routing in Route 53:** Route 53 Alias `A` records route `techtoday.click` and `www.techtoday.click` to Amazon CloudFront (`dl39r0klykgz2.cloudfront.net`), while `app.techtoday.click` uses a standard `A` record pointing to the single static Elastic IP associated with the EC2 host. While attached to a running instance, the Elastic IP is free, and Route 53 Alias queries to CloudFront are free. Route 53 hosted zone costs are approximately \$0.50 per month.
5. **Path-Based Reverse Proxy Routing:** Rather than provisioning separate DNS subdomains, SSL certificates, or cloud infrastructure for every new application, all containerized projects share the `app.techtoday.click` subdomain. Nginx routes traffic by URL path prefix (for example, `/01-ai-basics/`, `/02-langchain-agents/`, `/09-interviewiq/`, `/10-shipment-exception-desk/`) to unique loopback ports on the host.
6. **Isolated Self-Provisioning Deployments:** Each container application is self-contained. On git push, CI/CD workflows automatically create the project's Amazon ECR repository, generate its secrets configuration, provision its isolated Nginx routing block, and launch its isolated Docker Compose stack.
7. **Centralized Secrets with Zero-Commitment Security:** All application API keys are stored centrally in AWS Secrets Manager under `techtoday/secrets`. No credentials exist in Git repositories, Docker image layers, or GitHub Actions secrets. The EC2 instance retrieves and injects secrets into containers at deployment time.

### 1.2. The Dual-Tier Hosting Model

The platform is decoupled into two independent hosting tiers so the public homepage and study courses remain available even if the EC2 application server is stopped or rebooted:

1. **Static Edge & Object Tier (`techtoday.click` and `www.techtoday.click`):**
   - Serves the main landing page, stylesheets, JavaScript, and comprehensive study guides.
   - Stored in a private Amazon S3 general-purpose bucket (`techtoday-click`) with Block Public Access enabled and SSE-S3 encryption at rest.
   - Delivered globally by Amazon CloudFront (`E3JHSAUJBF576` / `dl39r0klykgz2.cloudfront.net`) via Origin Access Control (OAC), ACM TLS termination, Brotli/Gzip compression, and `SecurityHeadersPolicy`.
   - Deployed directly from GitHub Actions (`deploy-techtoday.yml`) via OIDC using `aws s3 sync` and `aws cloudfront create-invalidation` — no Docker build or EC2 SSH connection.
2. **Containerized Application Tier (`app.techtoday.click`):**
   - Serves dynamic AI applications, tool-calling agents, vector database pipelines, and interactive demos (plus their `/theory/` and `/explanation/` pages) on the EC2 host.
   - Applications run inside Docker containers listening internally on port `5000`.
   - Each application binds to a distinct EC2 host port in the `500x` range (`127.0.0.1:500x`).
   - Nginx on EC2 terminates Let's Encrypt SSL and reverse-proxies requests based on the URL path prefix.

### 1.3. High-Level Fundamental Architecture

The following diagram illustrates the fundamental building blocks of the platform—client routing, host-level dual-tier services, cloud dependencies, CI/CD automation, and external AI integrations—before examining the granular nine-tier infrastructure topology in Section 2:

```mermaid
flowchart TD
    %% INGRESS & CLIENTS
    subgraph Ingress["1. Ingress & DNS Layer"]
        direction TB
        Client["Users / Web Browsers"]
        Route53["AWS Route 53 (DNS Service)"]
        ElasticIP["AWS Elastic IP & Security Group Firewall"]
        Client -->|"HTTPS (Port 443)"| Route53
        Route53 -->|"app.techtoday.click (A Record)"| ElasticIP
    end

    %% STATIC CDN & S3 TIER
    subgraph StaticCDN["2a. Static Edge & Object Tier (techtoday.click)"]
        direction TB
        CloudFront["Amazon CloudFront (E3JHSAUJBF576 + ACM TLS)"]
        S3Bucket["Private Amazon S3 Bucket (techtoday-click)"]
        CloudFront -->|"SigV4 OAC Read"| S3Bucket
    end
    Route53 -->|"techtoday.click & www (Alias)"| CloudFront

    %% EC2 HOST INSTANCE
    subgraph Host["2b. AWS EC2 Host Instance (Amazon Linux 2023)"]
        direction TB
        Nginx["Nginx Reverse Proxy & SSL (Let's Encrypt TLS)"]
        DockerTier["Container Application Tier: app.techtoday.click (Docker Compose AI Apps)"]
        LocalSecrets["Host Secrets Cache (~/secrets/*.env)"]

        Nginx -->|"Path-Based /<project>/* Proxy"| DockerTier
        LocalSecrets -.->|"Injected on Container Startup"| DockerTier
    end

    %% AWS CLOUD SERVICES & CI/CD
    subgraph CloudInfra["3. AWS Cloud Services & CI/CD"]
        direction TB
        GitHubActions["GitHub Actions (CI/CD Workflows)"]
        ECR["Amazon ECR (Private Docker Repositories)"]
        SecretsMgr["AWS Secrets Manager (techtoday/secrets)"]

        GitHubActions -->|"s3 sync & Invalidate (OIDC)"| StaticCDN
        GitHubActions -->|"1. Build & Push Images (OIDC)"| ECR
        GitHubActions -->|"2. Deploy via SSH (Port 22)"| Host
        ECR -->|"Pull Container Images"| DockerTier
        SecretsMgr -->|"Sync Secrets at Deploy"| LocalSecrets
    end

    %% EXTERNAL AI PROVIDERS
    subgraph ExternalAI["4. External AI Foundation Models"]
        direction TB
        LLMs["AI Model APIs (OpenAI, Groq, Amazon Bedrock)"]
    end

    %% INTER-COMPONENT CONNECTIONS
    ElasticIP -->|"Forward Ingress Traffic (80/443)"| Nginx
    DockerTier -->|"Outbound HTTPS Inference"| LLMs
```

#### Fundamental Architecture Components
1. **Client & Ingress Layer:** End-user browsers resolve `techtoday.click` and `www.techtoday.click` to Amazon CloudFront via Route 53 Alias records, and resolve `app.techtoday.click` to the EC2 static Elastic IP shielded by an EC2 Security Group hypervisor firewall.
2. **Static Edge & Object Tier (CloudFront + Private S3):** Amazon CloudFront (`E3JHSAUJBF576`) terminates ACM TLS at global edge locations and fetches static HTML, CSS, JS, and study courses from private S3 bucket `techtoday-click` via Origin Access Control (OAC).
3. **App Reverse Proxy & TLS (Nginx + Certbot on EC2):** Nginx runs natively on the EC2 host as the entry point for `app.techtoday.click`, managing automated Let's Encrypt SSL/TLS certificates and routing traffic by URL path prefix.
4. **Containerized Application Tier (Docker Compose):** Dynamic AI applications, agents, and microservices running inside Docker containers listening on internal loopback ports (`127.0.0.1:500x`) under `app.techtoday.click`.
5. **Secrets Management (AWS Secrets Manager):** Centralized, encrypted store for all production API keys and credentials under `techtoday/secrets`. Secrets are synchronized into isolated host `.env` files during deployment with zero exposure in Git or Docker images.
6. **Container Image Registry (Amazon ECR):** Private ECR repositories storing versioned, production-ready container images for each microservice and AI application.
7. **CI/CD Automation (GitHub Actions):** Workflows authenticating securely via AWS OIDC federation to sync static assets to S3 + invalidate CloudFront (`deploy-techtoday.yml`), or build images, push to ECR, and execute automated SSH deployments to EC2 (`deploy-01-*.yml` through `deploy-10-*.yml`).
8. **External AI Foundation Models:** Containerized AI agents communicate outbound over HTTPS with external LLM APIs (OpenAI, Groq, and Amazon Bedrock).

---

## 2. End-to-End System Topology

The following diagram illustrates the complete architectural topology, from internet clients and Route 53 down to the host OS, Nginx routing, Docker containers, AWS services, and external AI providers.

```mermaid
flowchart TD
    %% TIER 1: CLIENTS
    subgraph Tier1["1. Internet Client Ingress Layer"]
        Browser["User Web Browser / HTTPS Client"]
    end

    %% TIER 2: DNS & GLOBAL ROUTING
    subgraph Tier2["2. AWS DNS & Domain Resolution (Route 53)"]
        direction TB
        R53_Zone["Hosted Zone: techtoday.click (Authoritative DNS)"]
        R53_Apex["techtoday.click (Apex Alias -> CloudFront)"]
        R53_WWW["www.techtoday.click (WWW Alias -> CloudFront)"]
        R53_App["app.techtoday.click (App A-Record -> Elastic IP)"]
        R53_Zone --> R53_Apex & R53_WWW & R53_App
    end

    %% TIER 2B: STATIC EDGE & OBJECT STORAGE
    subgraph TierCDN["2b. Static Edge & Object Storage Tier (S3 + CloudFront)"]
        direction TB
        CF_Dist["CloudFront Distribution: E3JHSAUJBF576 (ACM TLS + Brotli/Gzip)"]
        S3_Static["Private S3 Bucket: techtoday-click (OAC Protected)"]
        CF_Dist -- "SigV4 Origin Access Control" --> S3_Static
    end

    %% TIER 3: AWS CLOUD PERIMETER & NETWORK
    subgraph Tier3["3. AWS Cloud Network Perimeter (Default VPC: 172.31.0.0/16)"]
        direction TB
        IGW["AWS Internet Gateway (igw)"]
        EIP["Static Elastic IP (Single Public IPv4 Address)"]

        subgraph SG["Hypervisor Firewall: Security Group (techtoday-server-sg)"]
            direction TB
            Port80["Port 80: HTTP (ACME Challenges & HTTP->HTTPS 301 Redirect)"]
            Port443["Port 443: HTTPS (Encrypted Production Web Traffic)"]
            Port22["Port 22: SSH (Admin Terminal & GitHub Actions Deploy)"]
        end
        IGW --> EIP --> SG
    end

    %% TIER 4: HOST OPERATING SYSTEM & REVERSE PROXY
    subgraph Tier4["4. Host OS & Reverse Proxy Layer (Amazon Linux 2023)"]
        direction TB
        Certbot["Certbot Daemon (Let's Encrypt TLS Auto-Renewal)"]
        Nginx["Nginx Web Server & Reverse Proxy Engine"]
        Certbot -. "Manages /etc/letsencrypt/live/app.techtoday.click/*.pem" .-> Nginx

        subgraph VirtualHosts["Nginx Virtual Host Server Block"]
            direction TB
            VHostApp["app.conf (app.techtoday.click:443 SSL Router)"]
        end
        Nginx --> VHostApp

        AppLocations["Modular Router: /etc/nginx/conf.d/app-locations/*.conf"]
        VHostApp -- "Wildcard Include (*.conf)" --> AppLocations
    end

    %% TIER 5: HOST LOOPBACK ROUTING
    subgraph Tier5["5. Shielded Host Loopback Ports (127.0.0.1 - Zero Public Exposure)"]
        direction TB
        LPort5001["127.0.0.1:5001 (01-ai-basics)"]
        LPort5010["127.0.0.1:5010 (02-langchain-agents)"]
        LPort5002["127.0.0.1:5002 (03-ai-rag-chroma)"]
        LPort5003["127.0.0.1:5003 (04-ai-model-training-chromadb)"]
        LPort5004["127.0.0.1:5004 (05-ai-aws-strands)"]
        LPort5005["127.0.0.1:5005 (09-interviewiq)"]
        LPort5006["127.0.0.1:5006 (10-shipment-exception-desk)"]
        LPort5007["127.0.0.1:5007 (06-ai-systems)"]
        LPort5008["127.0.0.1:5008 (07-ai-reliability)"]
        LPort5009["127.0.0.1:5009 (08-ai-mcp-evals)"]
    end

    %% TIER 6: DOCKER CONTAINER APPS RUNTIME
    subgraph Tier6["6. Application Runtime Layer (Docker Engine & Docker Compose)"]
        direction TB

        subgraph ModernApps["Isolated Self-Provisioning Stacks (~/apps/[project]/)"]
            direction TB
            AppInterview["09-interviewiq Container (Groq AI Interview Coach)"]
            AppShipment["10-shipment-exception-desk Container (Logistics Exception Desk)"]
            AppAIProjects["01-08 AI Domain Containers (Basics, LangChain & Agents, RAG, Training, AWS Strands, Systems, Reliability, MCP)"]
        end
    end

    %% TIER 7: SECRETS & CLOUD INFRASTRUCTURE
    subgraph Tier7["7. Secrets Management & AWS Identity Layer"]
        direction TB
        SM["AWS Secrets Manager: techtoday/secrets (JSON Store)"]
        EC2_Role["EC2 IAM Instance Role: ec2-techtoday-server-role"]
        LocalSecrets["Host Env Directory: ~/secrets/[project].env (chmod 600)"]
        ECR["Amazon ECR: Private Repositories (techtoday/*)"]

        EC2_Role -. "secretsmanager:GetSecretValue" .-> SM
        SM -- "aws secretsmanager get-secret-value (deploy time)" --> LocalSecrets
        LocalSecrets -. "Injected into containers via env_file" .-> Tier6
        EC2_Role -. "ecr:BatchGetImage & layer pulls" .-> ECR
    end

    %% TIER 8: CI/CD AUTOMATION
    subgraph Tier8["8. Automated CI/CD Pipelines (GitHub Actions & OIDC)"]
        direction TB
        GitHubRepo["GitHub Repository (ai) - main branch"]
        GHA_Workflows["11 Active Project Workflows (.github/workflows/deploy-*.yml)"]
        GHA_OIDC["IAM Role: github-actions-deploy (OIDC Federation)"]

        GitHubRepo --> GHA_Workflows
        GHA_Workflows -- "OIDC Token Exchange (sts:AssumeRoleWithWebIdentity)" --> GHA_OIDC
        GHA_Workflows -- "aws s3 sync & CloudFront Invalidation" --> TierCDN
        GHA_Workflows -- "Buildx Layer Cache & Image Push" --> ECR
        GHA_Workflows -- "SSH Deploy Execution (Port 22)" --> Tier3
    end

    %% TIER 9: EXTERNAL AI APIS
    subgraph Tier9["9. External AI Foundation Model Providers"]
        direction TB
        OpenAI["OpenAI API (GPT-4o mini, Text Embeddings)"]
        Groq["Groq API (Llama 3 70B, Whisper Audio)"]
        Bedrock["Amazon Bedrock (Converse API, Strands Agents)"]
    end

    %% INTER-TIER FLOWS (TRAFFIC FLOW)
    Browser --> R53_Zone
    R53_Apex & R53_WWW --> CF_Dist
    R53_App --> IGW

    Port80 -- "HTTP Requests" --> Nginx
    Port443 -- "HTTPS Requests" --> Nginx
    Port22 -- "Deployment Commands" --> EC2_Role

    AppLocations -- "proxy_pass /09-interviewiq/" --> LPort5005 --> AppInterview
    AppLocations -- "proxy_pass /10-shipment-exception-desk/" --> LPort5006 --> AppShipment
    AppLocations -- "proxy_pass /01-ai-basics/ ... /08-ai-mcp-evals/" --> LPort5001 --> AppAIProjects

    AppShipment & AppAIProjects -- "Outbound HTTPS (Port 443)" --> OpenAI
    AppInterview & AppAIProjects -- "Outbound HTTPS (Port 443)" --> Groq
    AppAIProjects -- "Outbound SigV4 HTTPS (Port 443)" --> Bedrock
```

---

## 3. AWS Infrastructure and Networking

The infrastructure runs inside the AWS global cloud backbone with resources configured for high availability, tight security perimeter control, and predictable routing.

### 3.1. Route 53 DNS Configuration

The authoritative public hosted zone `techtoday.click` (Hosted Zone ID: `Z0212905113FFTTMPB9AC`) manages all incoming domain queries across two distinct targets, verified live against AWS:

1. **`techtoday.click` (Apex Domain):**
   - Type: `A` (Route 53 Alias)
   - Alias Target: `dl39r0klykgz2.cloudfront.net.` (CloudFront Hosted Zone ID: `Z2FDTNDATAQYW2`)
   - Purpose: Routes public users to the CloudFront + S3 static portfolio homepage and study site.
2. **`www.techtoday.click` (WWW Subdomain):**
   - Type: `A` (Route 53 Alias)
   - Alias Target: `dl39r0klykgz2.cloudfront.net.` (CloudFront Hosted Zone ID: `Z2FDTNDATAQYW2`)
   - Purpose: Serves `www` traffic from the same CloudFront distribution and ACM certificate.
3. **`app.techtoday.click` (Application Subdomain):**
   - Type: `A`
   - Target Value: `44.193.134.238` (Elastic IP)
   - TTL: `300` seconds
   - Purpose: Routes all containerized interactive applications (and `/theory/` + `/explanation/` pages) to EC2 Nginx via path-based routing.

### 3.1b. Static Edge & Object Storage (`techtoday-click` + CloudFront)

1. **Amazon S3 Bucket:** `techtoday-click` (`arn:aws:s3:::techtoday-click`, Region `us-east-1`), General Purpose bucket in the global namespace with Block Public Access enabled, ACLs disabled (`BucketOwnerEnforced`), and default SSE-S3 (`AES256`) encryption.
2. **Amazon CloudFront Distribution:** `E3JHSAUJBF576` (`dl39r0klykgz2.cloudfront.net`), configured with `DefaultRootObject: index.html`, `ViewerProtocolPolicy: redirect-to-https`, automatic Gzip/Brotli compression, `CachingOptimized`, and Origin Access Control (OAC) scoped via `AWS:SourceArn` in the bucket policy.
3. **ACM TLS Certificate (`us-east-1`):** `arn:aws:acm:us-east-1:090232461741:certificate/71a6da46-0565-4f4e-89f1-7fa6aabb529f`, covering `techtoday.click` and `www.techtoday.click` with DNS validation in Route 53.

### 3.2. Virtual Private Cloud (VPC) and Subnets

1. **VPC:** AWS Default VPC `vpc-0b7f0542d027e78f6` in Region `us-east-1` with IPv4 CIDR block `172.31.0.0/16`.
2. **Subnets:** Public default subnets distributed across availability zones in Region `us-east-1` (for example, `us-east-1a`, `us-east-1b`, `us-east-1c`).
3. **Subnet Routing:** Subnet route tables contain a local route for `172.31.0.0/16` and a default route `0.0.0.0/0` targeting the AWS Internet Gateway (`igw-*`).
4. **IP Assignment:** `Auto-assign public IPv4 address` is enabled on the target subnet, ensuring instance connectivity prior to Elastic IP association.

### 3.3. Elastic IP (Static IPv4)

1. **Allocation:** Allocated from Amazon's pool of public IPv4 addresses (`eipalloc-0f36744b1927a622e`), tagged `Name: Techtoday Elastic IP`.
2. **Public IPv4 Address:** `44.193.134.238`.
3. **Association:** Permanently bound via association ID `eipassoc-005dbb1195133f3c5` to network interface `eni-0676b0fe2cba8b774` on instance `i-047b208deef5652d2`.
4. **Lifecycle Benefit:** Ensures that instance reboots, stops, or replacements do not change the public IP address, preventing DNS propagation delays in Route 53.
5. **Cost:** Incurs $0 cost while continuously attached to a running EC2 instance.

### 3.4. Security Group Rules (`sg-062457d188e85b864`)

The security group (`sg-062457d188e85b864` in VPC `vpc-0b7f0542d027e78f6`) acts as a stateful firewall controlling inbound and outbound network packets at the hypervisor level.

Inbound Rules:

1. **SSH (TCP Port 22):**
   - Source: `0.0.0.0/0` (or locked to an administrative CIDR block).
   - Purpose: Secure terminal shell access for maintenance and GitHub Actions automated deployment execution.
2. **HTTP (TCP Port 80):**
   - Source: `0.0.0.0/0` (Public Internet).
   - Purpose: Mandatory for Let's Encrypt ACME HTTP-01 domain ownership challenges and automatic 301 redirection to HTTPS.
3. **HTTPS (TCP Port 443):**
   - Source: `0.0.0.0/0` (Public Internet).
   - Purpose: Encrypted TLS transport for all web and API traffic.
4. **Self Reference (All Traffic):**
   - Source: `sg-062457d188e85b864`.
   - Purpose: Allows inter-resource communication within the default security group.

Outbound Rules:

1. **All Outbound Traffic (All Protocols / All Ports):**
   - Destination: `0.0.0.0/0`.
   - Purpose: Enables the instance to make external HTTPS calls to OpenAI, Groq, and Bedrock APIs; pull images from Amazon ECR; authenticate with AWS Secrets Manager; and download OS package updates.

Loopback Isolation:

1. **Zero External Access to Application Ports:**
   - Host ports `5000` through `5010`, ChromaDB port `8000`, and Redis port `6379` are **strictly absent** from the security group inbound rules.
   - Application containers bind to the host loopback adapter (`127.0.0.1:<port>`). External clients cannot access backend containers directly, enforcing Nginx as the single mandatory gateway.

### 3.5. EC2 Compute Specification

1. **Server Name:** `techtoday-server` (Instance ID: `i-047b208deef5652d2`).
2. **Operating System:** Amazon Linux 2023 (`al2023-ami-*-x86_64`).
3. **Instance Type:** `t3.medium` (2 vCPUs, 4 GiB RAM) in production, providing sufficient headroom for concurrent vector embeddings, ChromaDB, and Redis operations alongside Flask apps. (Baseline starter instances can run on `t2.micro` with Free Tier).
4. **Networking:** Private IP `172.31.43.213`, Public Elastic IP `44.193.134.238` in Region `us-east-1`.
5. **IAM Instance Profile:** `arn:aws:iam::090232461741:instance-profile/ec2-techtoday-server-profile` (Role: `ec2-techtoday-server-role`).
6. **Storage:** 30 GB gp3 root EBS volume configured with baseline 3,000 IOPS and 125 MB/s throughput.
7. **Authentication:** RSA 2048-bit key pair (`techtoday.pem`) restricted to owner read-only permissions (`chmod 400`). Default login user is `ec2-user`.

---

## 4. Edge Ingress, Reverse Proxy, and SSL

Static traffic on `techtoday.click` and `www.techtoday.click` terminates TLS at Amazon CloudFront (`E3JHSAUJBF576`) and never reaches EC2. Dynamic traffic on `app.techtoday.click` hits Nginx running natively as a systemd service on the EC2 host (`systemctl status nginx`), which terminates Let's Encrypt TLS encryption and reverse-proxies requests to internal container ports.

### 4.1. Nginx Directory Structure on EC2

1. `/etc/nginx/nginx.conf`: Base Nginx server configuration, worker process tuning, MIME type mappings, and default logging.
2. `/etc/nginx/conf.d/00-rate-limit.conf`: HTTP-level POST request rate-limiting zone (`ai_inputs`) loaded before server blocks.
3. `/etc/nginx/conf.d/app.conf`: Virtual host configuration for `app.techtoday.click`.
4. `/etc/nginx/conf.d/app-locations/`: Directory containing modular, per-project reverse proxy location files (e.g., `10-shipment-exception-desk.conf`, `09-interviewiq.conf`, `01-ai-basics.conf`, `00-legacy-redirects.conf`).

### 4.2. Static Edge Delivery (`techtoday.click` via CloudFront + S3)

`techtoday.click` and `www.techtoday.click` are served directly from CloudFront (`E3JHSAUJBF576`) backed by private S3 bucket `techtoday-click`:

1. **HTTP to HTTPS Redirect:** CloudFront enforces `ViewerProtocolPolicy: redirect-to-https` (`301 Moved Permanently`).
2. **Differentiated Cache-Control:** `deploy-techtoday.yml` sets `Cache-Control: public, max-age=86400` on CSS, JS, SVG, and static assets, and `Cache-Control: public, max-age=300` on `.html` pages, paired with a `/*` CloudFront invalidation on each deploy.
3. **Private Origin Access Control (OAC):** Direct S3 URLs remain blocked; only CloudFront distribution `E3JHSAUJBF576` is permitted `s3:GetObject` via SigV4 signing.

### 4.3. EC2 Application Router (`app.conf`)

This configuration acts as the dynamic router for all containerized applications. It incorporates an automated glob include that loads per-project location files dynamically.

```nginx
# HTTP Inbound — Redirect all traffic to HTTPS
server {
    listen 80;
    server_name app.techtoday.click;
    return 301 https://$host$request_uri;
}

# HTTPS Inbound — Reverse Proxy Router
server {
    listen 443 ssl;
    server_name app.techtoday.click;

    ssl_certificate /etc/letsencrypt/live/app.techtoday.click/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.techtoday.click/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # Include all modular per-project location files
    include /etc/nginx/conf.d/app-locations/*.conf;

    # Fallback 404 handler for unknown paths
    location / {
        return 404 "Not Found: No application mounted at this path.\n";
    }
}
```

### 4.4. Modular Location Configuration Pattern

Every container application drops an isolated configuration file into `/etc/nginx/conf.d/app-locations/<project-name>.conf`.

Example (`/etc/nginx/conf.d/app-locations/10-shipment-exception-desk.conf`), written verbatim by the project's deploy workflow:

```nginx
location /10-shipment-exception-desk/ {
    limit_req          zone=ai_inputs burst=29 nodelay;
    limit_req_status   429;
    proxy_pass         http://localhost:5006;
    proxy_set_header   Host $host;
    proxy_set_header   X-Real-IP $remote_addr;
    proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header   X-Forwarded-Proto $scheme;
}
```

Key Architectural Properties of this Pattern:

1. **Zero Downtime for Sibling Apps:** Adding, updating, or deleting one project's location file requires only `sudo nginx -t && sudo systemctl reload nginx`, which reloads configuration in worker threads without dropping active TCP connections.
2. **Proxy Headers Preservation:**
   - `Host $host`: Preserves the original requested domain (`app.techtoday.click`).
   - `X-Real-IP $remote_addr`: Transmits the true client public IPv4 address to Flask.
   - `X-Forwarded-For $proxy_add_x_forwarded_for`: Appends client and intermediary proxy hops. The application-tier rate limiter (Section 4.7) reads this header to identify the real client.
   - `X-Forwarded-Proto $scheme`: Tells Flask whether the incoming request was `http` or `https` (preventing redirect loops).
3. **Edge Rate Limiting:** `limit_req zone=ai_inputs burst=29 nodelay;` throttles POST submissions before they ever reach a container (Section 4.6).
4. **Optional Streaming Tuning:** Projects that stream LLM tokens (Server-Sent Events) can add `proxy_buffering off;` and a longer `proxy_read_timeout` to their location block so tokens reach the browser in real time. These directives are not part of the default generated block.

### 4.5. SSL/TLS Certificate Lifecycle (ACM + Let's Encrypt)

1. **Apex & WWW (`techtoday.click`, `www.techtoday.click`):** Managed automatically by AWS Certificate Manager (`us-east-1`) attached to CloudFront distribution `E3JHSAUJBF576`, with automatic DNS-validated renewal via Route 53.
2. **Application Subdomain (`app.techtoday.click`):** Issued on EC2 via `certbot --nginx -d app.techtoday.click` using ACME HTTP-01 challenges over port 80.
3. **EC2 Auto-Renewal Automation:** Amazon Linux 2023 runs a systemd timer (`certbot-renew.timer`) twice daily that invokes `certbot renew` for `app.techtoday.click`, writing renewed keys and signaling Nginx seamlessly. (`techtoday.click` is intentionally removed from EC2 Certbot since port 80 for the apex domain resolves to CloudFront.)

### 4.6. AI Input Rate Limiting and Abuse Prevention (`00-rate-limit.conf`)

To protect expensive external AI foundation model APIs (OpenAI, Bedrock, Groq) against denial-of-service, automated scraping, or runaway querying, Nginx enforces rate limiting on prompt submissions at the edge.

1. **HTTP-Level Definition (`/etc/nginx/conf.d/00-rate-limit.conf`):**
   - Prefix Ordering: Named `00-rate-limit.conf` to guarantee it is loaded alphabetically by Nginx before `app.conf` and any server or location blocks.
   - Method Mapping: Uses `map $request_method $ai_post_limit` so only `POST` requests (prompt and input submissions) evaluate to the client's binary IP address (`$binary_remote_addr`). `GET` requests evaluate to empty string `""` and bypass the rate limit completely, ensuring page views, stylesheets, and scripts are never throttled.
   - Memory Zone: A 10 MB shared memory zone (`zone=ai_inputs:10m`) tracks approximately 160,000 active IPv4 addresses simultaneously.
   - Rate Definition: Sets `rate=1r/m` (1 request per minute) as the continuous replenishment rate.
2. **Location-Level Enforcement (`/etc/nginx/conf.d/app-locations/*.conf`):**
   - Burst Allowance: `limit_req zone=ai_inputs burst=29 nodelay;` permits an immediate burst of up to 30 requests upfront (1 base + 29 burst), catering to interactive user experimentation.
   - Instant Rejection: Requests exceeding the burst capacity are immediately rejected with `limit_req_status 429;` (`HTTP 429 Too Many Requests`) without queuing or wasting EC2 worker threads.
   - Replenishment: After the initial burst, the user's quota replenishes at 1 request per minute (up to 60 requests per hour).
3. **JSON Error Response Handling (`/etc/nginx/conf.d/app-locations/00-rate-limit-response.conf`):**
   - Direct JSON Error Routing: Configures `error_page 429 = @rate_limit_error;` inside the SSL server block to redirect throttled requests to internal named location `@rate_limit_error`.
   - Explicit Content-Type: Delivers `Content-Type: application/json` returning `{"error": "Rate limit exceeded (30 requests per hour). Please wait an hour and try again."}` instead of default Nginx HTML error pages.
   - Frontend Interception: Frontend `main.js` files explicitly check `!res.ok`, ensuring any 429 or server errors are rendered in user-friendly banners rather than crashing with `SyntaxError: Unexpected token '<'`.

### 4.7. Application-Tier Rate Limiting (`src/python/rate_limiter.py`)

The Nginx zone in Section 4.6 is a token-bucket refilling at 1 request per minute, so it cannot express a hard hourly cap, and it is bypassed entirely when an app is reached outside the proxy (local development, or a container port opened for debugging). Every project therefore ships a second, authoritative quota inside the Flask process.

1. **Shared Module:** `src/python/rate_limiter.py` is identical in every project (`01-ai-basics` through `10-shipment-exception-desk`, and `template`) and exposes `check_rate_limit(request, max_requests=30, window_seconds=3600)`.
2. **Sliding Window Quota:** A strict sliding window of **30 POST requests per hour per client IP**. Each allowed request is appended to a `request_log` table; entries older than the window are purged on every check.
3. **Storage:** SQLite at `/tmp/ai_rate_limit.db` in WAL mode, with an `(ip, timestamp)` index. No Redis or external dependency is required, and the quota survives worker threads within a container. The counter resets when the container is recreated, which is acceptable for an abuse guard.
4. **Client Identification:** `get_client_ip()` prefers the first entry of `X-Forwarded-For`, falls back to `X-Real-IP`, then `request.remote_addr` — matching the headers Nginx sets in Section 4.4.
5. **Enforcement Hook:** Each app registers a Blueprint `@bp.before_request` handler, `enforce_rate_limit()`, that runs `check_rate_limit` on `POST` requests only. `GET` requests (pages, CSS, JS) are never throttled.
6. **Response Contract:** A blocked request returns HTTP `429` with a `Retry-After` header (seconds until the oldest logged request leaves the window) and a JSON body `{"error": "Rate limit exceeded (30 requests per hour). Please try again in N minutes."}` — the same shape as the Nginx 429 body, so the frontend handles both identically.

---

## 5. Application and Container Runtime Architecture

All dynamic projects run as containerized services managed by Docker Engine (`docker-ce`) and Docker Compose (`docker-compose-plugin`).

### 5.1. Runtime Standards and Conventions

1. **Standard Internal Container Port:** Every containerized application listens on port `5000` inside its container (`0.0.0.0:5000`).
2. **Standard Application Entrypoint:** Python Flask applications execute using `python src/python/app.py`.
3. **Restart Policy:** Production containers configure `restart: unless-stopped`, ensuring automatic daemon recovery following EC2 reboots or process crashes.
4. **Loopback Binding:** Compose files map internal port `5000` to an allocated host port in the `500x` range (`"<host-port>:5000"`).

### 5.2. Port Allocation Registry

To prevent port collision across applications on both local development machines and the production EC2 host, ports are strictly registered:

1. **`01-ai-basics` (AI Basics Suite):**
   - Path Prefix: `/01-ai-basics`
   - Local Development Port: `8081:5000`
   - EC2 Host Port: `5001:5000`
   - ECR Repository: `techtoday/01-ai-basics`
   - Technologies: Flask, OpenAI API, Groq API, 2 LLM chat services
2. **`02-langchain-agents` (LangChain & Agents Suite):**
   - Path Prefix: `/02-langchain-agents`
   - Local Development Port: `8091:5000`
   - EC2 Host Port: `5010:5000`
   - ECR Repository: `techtoday/02-langchain-agents`
   - Technologies: Flask, OpenAI API, LangChain, LangGraph, 5 agentic and chain services
3. **`03-ai-rag-chroma` (RAG & ChromaDB Suite):**
   - Path Prefix: `/03-ai-rag-chroma`
   - Local Development Port: `8082:5000`
   - EC2 Host Port: `5002:5000`
   - ECR Repository: `techtoday/03-ai-rag-chroma`
   - Technologies: Flask, OpenAI API, ChromaDB vector store, 3 RAG services
4. **`04-ai-model-training-chromadb` (Model Training & DBs):**
   - Path Prefix: `/04-ai-model-training-chromadb`
   - Local Development Port: `8083:5000`
   - EC2 Host Port: `5003:5000`
   - ECR Repository: `techtoday/04-ai-model-training-chromadb`
   - Technologies: Flask, ChromaDB, Redis, Hugging Face / training pipeline
5. **`05-ai-aws-strands` (AWS Strands & Tool Calling):**
   - Path Prefix: `/05-ai-aws-strands`
   - Local Development Port: `8084:5000`
   - EC2 Host Port: `5004:5000`
   - ECR Repository: `techtoday/05-ai-aws-strands`
   - Technologies: Flask, AWS Bedrock, LangGraph, 12 tool-calling services
6. **`06-ai-systems` (AI Systems & Prompting Suite):**
   - Path Prefix: `/06-ai-systems`
   - Local Development Port: `8087:5000`
   - EC2 Host Port: `5007:5000`
   - ECR Repository: `techtoday/06-ai-systems`
   - Technologies: Flask, OpenAI API, Groq, Gemini, 3 systems evaluation services
7. **`07-ai-reliability` (AI Reliability & Testing):**
   - Path Prefix: `/07-ai-reliability`
   - Local Development Port: `8088:5000`
   - EC2 Host Port: `5008:5000`
   - ECR Repository: `techtoday/07-ai-reliability`
   - Technologies: Flask, OpenAI API, 4 reliability benchmark services
8. **`08-ai-mcp-evals` (Model Context Protocol & Evals):**
   - Path Prefix: `/08-ai-mcp-evals`
   - Local Development Port: `8089:5000`
   - EC2 Host Port: `5009:5000`
   - ECR Repository: `techtoday/08-ai-mcp-evals`
   - Technologies: Flask, FastMCP / stdio MCP server, 3 MCP evaluation services
9. **`09-interviewiq` (AI Mock Interview Coach):**
   - Path Prefix: `/09-interviewiq` (legacy `/interviewiq` 301-redirects here)
   - Local Development Port: `8085:5000`
   - EC2 Host Port: `5005:5000`
   - ECR Repository: `techtoday/09-interviewiq`
   - Technologies: Flask, Groq API (Llama 3, Whisper), ReAct tool-calling agent
10. **`10-shipment-exception-desk` (Logistics Exception Agent):**
    - Path Prefix: `/10-shipment-exception-desk` (legacy `/shipment-exception-desk` 301-redirects here)
    - Local Development Port: `8086:5000`
    - EC2 Host Port: `5006:5000`
    - ECR Repository: `techtoday/10-shipment-exception-desk`
    - Technologies: Flask, OpenAI API, Structured exception triage engine
11. **`template` (Starter Reference Implementation):**
    - Path Prefix: `/<project-name>`
    - Starter Local Port: `8090:5000`
    - Next Free Local Development Port: `8092`
    - Next Free EC2 Host Port: `5011`
    - Technologies: Standardized Flask Blueprint, UI shell, and deploy workflow template

### 5.3. Flask Runtime Architecture and `PATH_PREFIX` Convention

Because Nginx forwards the entire path to the upstream container without stripping the project URL segment (e.g. `https://app.techtoday.click/10-shipment-exception-desk/` is forwarded to `http://localhost:5006/10-shipment-exception-desk/`), the backend Flask application must natively understand its mounting prefix.

#### 5.3.1. Blueprint Registration with `PATH_PREFIX`

Every application extracts `PATH_PREFIX` from its environment (defaulting to empty for local runs), writes every route as a relative path, and applies the prefix once at registration time:

```python
import os
from pathlib import Path

from flask import Blueprint, Flask, jsonify, request

from rate_limiter import check_rate_limit

PATH_PREFIX = os.environ.get("PATH_PREFIX", "")

# app.py lives in src/python, while index.html, css/, and js/ live in src/.
STATIC_DIR = Path(__file__).resolve().parents[1]
app = Flask(__name__, static_folder=str(STATIC_DIR))

bp = Blueprint("main", __name__)


@bp.before_request
def enforce_rate_limit():
    if request.method == "POST":
        blocked, msg, retry_after = check_rate_limit(
            request, max_requests=30, window_seconds=3600
        )
        if blocked:
            resp = jsonify({"error": msg})
            resp.status_code = 429
            resp.headers["Retry-After"] = str(retry_after)
            return resp


@bp.route("/")
def index():
    with open(os.path.join(app.static_folder, "index.html"), encoding="utf-8") as f:
        html = f.read()
    # Inject the runtime prefix into the shipped placeholder.
    html = html.replace('data-api-base=""', f'data-api-base="{PATH_PREFIX}"')
    return app.response_class(html, mimetype="text/html")


@bp.route("/triage", methods=["POST"])
def triage():
    return jsonify({"result": "processed"})


# The single place where PATH_PREFIX is applied.
app.register_blueprint(bp, url_prefix=PATH_PREFIX)
```

Static assets are served through the same Blueprint (`/css/<path:filename>` and `/js/<path:filename>` calling `app.send_static_file`), so they inherit the prefix as well.

#### 5.3.2. Frontend Hydration and API Routing

1. **HTML Shell Attribute:** `src/index.html` ships with an empty placeholder that Flask rewrites at request time:
   ```html
   <body data-api-base="">
   ```
   Served locally it stays empty (relative URLs); in production it becomes `data-api-base="/10-shipment-exception-desk"`. No template engine is involved — the same file opens correctly from the filesystem during UI work.
2. **Client-Side Discovery:** In `src/js/main.js`, all asynchronous `fetch()` requests read this base attribute and handle non-2xx responses (notably `429`) before parsing:
   ```javascript
   const API = document.body.dataset.apiBase || "";

   async function callApi(endpoint, payload) {
       const res = await fetch(`${API}${endpoint}`, {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify(payload)
       });
       if (!res.ok) {
           // 429 from Nginx or from the app-tier limiter both carry a JSON
           // { error } body; fall back to a status message if parsing fails.
           let errMsg = `Request failed (${res.status})`;
           try {
               const errData = await res.json();
               if (errData && errData.error) errMsg = errData.error;
           } catch (_) { /* non-JSON error page */ }
           throw new Error(errMsg);
       }
       return await res.json();
   }
   ```
3. **Environment Parity:** This design guarantees that the exact same JavaScript code functions locally on `http://localhost:8086/` (where `PATH_PREFIX` is empty or `/`) and in production on `https://app.techtoday.click/10-shipment-exception-desk/` without conditional domain logic or environment flags in the browser bundle.

### 5.4. Application Container Topology

#### 5.4.1. Single-Container Topology (Standard Unified Model)

Used by all production AI applications (`01-ai-basics` through `10-shipment-exception-desk`, and `template`):
1. **Self-Contained Image:** A single Docker image built from the project's root `Dockerfile`.
2. **Integrated Full-Stack Runtime:** Encapsulates Python 3.11+, dependencies (`requirements.txt`), vanilla HTML/CSS/JS frontend assets (`src/`, `src/css`, `src/js`, `src/explanation`), and backend feature modules (`src/python`).
3. **Stateless Compute:** Purely stateless compute; persistent state is either stored in memory during an active session or delegated to cloud APIs and external stores (e.g., ChromaDB, Redis).
4. **Dedicated Explainer Pages (ⓘ):** Every demo card links to a companion `src/explanation/<demo>.html` explainer page served directly by Flask, containing concept theory, request-flow box diagrams, Mermaid code-flow diagrams, and syntax-highlighted source code.

---

## 6. Security, Identity, and Secrets Management

Security architecture follows the principle of least privilege, zero-trust credential isolation, and automated cryptographic identity federation.

### 6.1. IAM Identities and Permissions

Three distinct IAM principals govern the platform:

```mermaid
flowchart TD
    subgraph Identities["IAM Principals"]
        LocalAdmin["1. IAM User: techtoday (Local Developer CLI)"]
        GitHubOIDC["2. IAM Role: github-actions-deploy (CI/CD Deployments)"]
        EC2Role["3. IAM Role: ec2-techtoday-server-role (EC2 Host Runtime)"]
    end

    subgraph Targets["Target AWS Resources"]
        SM_Write["Secrets Manager: PutSecretValue (Write Access)"]
        SM_Read["Secrets Manager: GetSecretValue (Read-Only)"]
        ECR_Manage["Amazon ECR: CreateRepo, PutImage, BatchGetImage"]
        ECR_Pull["Amazon ECR: BatchGetImage, GetDownloadUrlForLayer (Pull Only)"]
        S3_CF["S3 (techtoday-click) & CloudFront (CreateInvalidation)"]
        EC2_Access["EC2 Host via SSH Port 22"]
    end

    LocalAdmin -- "Local CLI (MFA Protected)" --> SM_Write
    LocalAdmin -- "Infrastructure Setup" --> ECR_Manage

    GitHubOIDC -- "OIDC Web Identity (sts:AssumeRoleWithWebIdentity)" --> ECR_Manage
    GitHubOIDC -- "OIDC Static Deploy" --> S3_CF
    GitHubOIDC -- "appleboy/ssh-action" --> EC2_Access

    EC2Role -- "Instance Profile (AssumeRole: ec2.amazonaws.com)" --> SM_Read
    EC2Role -- "Instance Profile" --> ECR_Pull
```

#### 6.1.1. Local Admin IAM User (`techtoday`)
- Purpose: Used solely for administrative tasks from the developer's workstation CLI.
- Permissions: Manages EC2 instances, Route 53 zones, and writes API keys to AWS Secrets Manager.
- Protection: Protected by Multi-Factor Authentication (MFA); never used in CI/CD automation.

#### 6.1.2. GitHub Actions OIDC Deploy Role (`github-actions-deploy`)
- Purpose: Assumed dynamically by GitHub Actions runners during automated CI/CD builds.
- Trust Policy:
  ```json
  {
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::090232461741:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": { "token.actions.githubusercontent.com:aud": "sts.amazonaws.com" },
        "StringLike": { "token.actions.githubusercontent.com:sub": "repo:pankajspace/*" }
      }
    }]
  }
  ```
- Branch Coverage: the `repo:pankajspace/*` subject wildcard covers every branch (`refs/heads/*`), which the deploy workflows need because they run on pushes to any branch. A trust policy pinned to `ref:refs/heads/main` would make every non-`main` deploy fail at the OIDC token exchange with `Not authorized to perform sts:AssumeRoleWithWebIdentity`.
- Permissions Policies:
  - `ECRPushAndSSH` (container workflows):
    - Grants `ecr:GetAuthorizationToken` on `*`.
    - Grants `ecr:CreateRepository` and `ecr:DescribeRepositories` on `arn:aws:ecr:*:090232461741:repository/techtoday/*`.
    - Grants `ecr:PutImage`, `ecr:InitiateLayerUpload`, `ecr:UploadLayerPart`, `ecr:CompleteLayerUpload` on `arn:aws:ecr:*:090232461741:repository/techtoday/*`.
    - Grants `ecr:BatchCheckLayerAvailability`, `ecr:BatchGetImage`, `ecr:GetDownloadUrlForLayer` on `arn:aws:ecr:*:090232461741:repository/techtoday/*`.
  - `TechTodayS3CloudFrontDeploy` (`deploy-techtoday.yml` static site workflow):
    - Grants `s3:ListBucket` on `arn:aws:s3:::techtoday-click`.
    - Grants `s3:PutObject` and `s3:DeleteObject` on `arn:aws:s3:::techtoday-click/*`.
    - Grants `cloudfront:CreateInvalidation` on `arn:aws:cloudfront::090232461741:distribution/E3JHSAUJBF576`.
- Critical Design Note: Docker Buildx / BuildKit performs a `HEAD` request against the target ECR repository manifest before pushing to verify which layers can be skipped. If read permissions (`BatchGetImage`, `GetDownloadUrlForLayer`) are missing, ECR responds with `403 Forbidden` and the push aborts.

#### 6.1.3. EC2 Instance IAM Role (`ec2-techtoday-server-role`)
- Purpose: Attached to the EC2 host via instance profile `ec2-techtoday-server-profile`.
- Trust Policy: Allows `ec2.amazonaws.com` to assume the role.
- Permissions Policy (`AllowAppSecrets`):
  ```json
  {
    "Version": "2012-10-17",
    "Statement": [
      {
        "Effect": "Allow",
        "Action": ["secretsmanager:GetSecretValue"],
        "Resource": "arn:aws:secretsmanager:*:*:secret:techtoday/*"
      },
      {
        "Effect": "Allow",
        "Action": [
          "ecr:GetAuthorizationToken",
          "ecr:BatchGetImage",
          "ecr:GetDownloadUrlForLayer"
        ],
        "Resource": "*"
      }
    ]
  }
  ```
- Strict Read-Only Boundary: The EC2 instance cannot create ECR repositories, write secrets (`PutSecretValue`), or modify AWS networking. If an EC2 container is compromised, the attacker cannot tamper with AWS cloud infrastructure or secrets.

### 6.2. Secrets Lifecycle and Dynamic Injection

No plain-text credentials or API keys exist within Git repositories, Dockerfiles, container images, or GitHub Actions secrets.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Developer / Admin
    participant AWS_SM as AWS Secrets Manager (techtoday/secrets)
    participant GHA as GitHub Actions (CI/CD)
    participant EC2 as EC2 App Server
    participant Container as Docker Container (Flask App)

    Admin->>AWS_SM: Store/Update API keys (OPENAI_API_KEY, GROQ_API_KEY)
    Note over Admin,AWS_SM: Done once via AWS CLI / Console

    GHA->>EC2: SSH deployment trigger (appleboy/ssh-action)
    EC2->>AWS_SM: aws secretsmanager get-secret-value --secret-id techtoday/secrets
    Note over EC2,AWS_SM: Authenticated via EC2 Instance Profile IAM
    AWS_SM-->>EC2: Returns JSON SecretString
    EC2->>EC2: Transform JSON to key=value (.env) via python3 script
    EC2->>EC2: Write ~/secrets/<project>.env (chmod 600)
    EC2->>Container: docker compose up -d (injects env_file: ~/secrets/<project>.env)
    Container->>Container: os.environ reads API keys at runtime
```

1. **Central Store:** AWS Secrets Manager stores all project keys in a single JSON document named `techtoday/secrets` (containing `OPENAI_API_KEY`, `GROQ_API_KEY`, and future provider keys).
2. **Deployment-Time Generation:** On every deployment, the SSH deploy step on EC2 invokes the AWS CLI to fetch the latest JSON payload, transforms it into standard `.env` syntax, and writes it to `~/secrets/<project-name>.env`.
3. **Filesystem Hardening:** The generated file is locked to the `ec2-user` account with POSIX mode `600` (`chmod 600 ~/secrets/<project-name>.env`).
4. **Container Injection:** Docker Compose references this file via `env_file: - $HOME/secrets/<project-name>.env`. The variables are injected directly into the container's Linux process environment table, accessible via Python's standard `os.environ`.

---

## 7. CI/CD Deployment Pipelines

Deployments are entirely automated using GitHub Actions. Pipelines are idempotent, scoped by project directory paths, and support zero-downtime rolling updates.

### 7.1. Pipeline Matrix Overview

All workflows reside under `.github/workflows/`. Every one of them triggers on pushes to any branch that touch its own project path, runs in a per-workflow `concurrency` group so deploys of the same project never overlap, and also exposes a manual `workflow_dispatch` trigger for deploying any branch without a code change:

1. **`deploy-techtoday.yml`:** Static site pipeline. Syncs `projects/techtoday/` directly to `s3://techtoday-click/` via AWS OIDC and creates a `/*` invalidation on CloudFront distribution `E3JHSAUJBF576` (no Docker build or EC2 SSH connection).
2. **`deploy-01-ai-basics.yml` through `deploy-08-ai-mcp-evals.yml`:** Eight self-provisioning container pipelines for AI domain applications (ports 5001–5004, 5007–5010). Each builds its dedicated image with Buildx cache, auto-provisions its ECR repository, configures per-project Nginx location routing with rate limiting, and restarts its Docker Compose stack.
3. **`deploy-09-interviewiq.yml`:** Self-provisioning container pipeline for Mock Interview Coach (port 5005). Auto-provisions ECR, Nginx include/location with rate limiting, per-project Compose, and restarts `09-interviewiq`.
4. **`deploy-10-shipment-exception-desk.yml`:** Self-provisioning container pipeline for Logistics Exception Desk (port 5006). Auto-provisions ECR, Nginx include/location with rate limiting, per-project Compose, and restarts `10-shipment-exception-desk`.

### 7.2. Shared GitHub Actions Secrets

Only five shared secrets are required in GitHub (**Settings → Secrets and variables → Actions**):

1. `AWS_REGION`: The AWS region (e.g. `us-east-1`).
2. `AWS_ACCOUNT_ID`: The 12-digit AWS account identifier.
3. `AWS_DEPLOY_ROLE_ARN`: The ARN of the `github-actions-deploy` IAM role.
4. `EC2_HOST`: The Elastic IP address attached to the EC2 instance (used by `app.techtoday.click` container workflows).
5. `EC2_SSH_KEY`: The full RSA private key content (`techtoday.pem`, used by `app.techtoday.click` container workflows).

*(Optional repository variables `TECHTODAY_S3_BUCKET` and `TECHTODAY_CF_DISTRIBUTION_ID` can override the `techtoday-click` and `E3JHSAUJBF576` defaults in `deploy-techtoday.yml`.)*

### 7.3. The Self-Provisioning Deployment Architecture

Modern container applications (`01-ai-basics` through `10-shipment-exception-desk`, and projects created from `template`) use a self-provisioning CI/CD pattern. On the very first git push of a new project, the pipeline automatically creates every required server-side resource without requiring manual SSH sessions or AWS CLI setup.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer
    participant GH as GitHub Actions Runner
    participant OIDC as AWS STS (OIDC)
    participant ECR as Amazon ECR
    participant EC2 as EC2 App Server (SSH)
    participant Nginx as Host Nginx Service
    participant Docker as Docker Engine

    Dev->>GH: git push origin <any-branch> with changes in projects/<project>/**
    GH->>OIDC: Request temporary AWS credentials via OIDC
    OIDC-->>GH: Return short-lived STS tokens

    GH->>ECR: Describe repo techtoday/<project>
    alt Repo does not exist
        GH->>ECR: Create repository techtoday/<project>
    end

    GH->>GH: Build Docker image with Buildx
    GH->>GH: Tag with SHA, BuildTag (YYYYMMDD-...), latest
    GH->>ECR: Push all tags to ECR

    GH->>EC2: SSH into EC2 (appleboy/ssh-action)
    EC2->>ECR: Authenticate local Docker daemon to ECR (via instance role)

    alt Nginx include missing in /etc/nginx/conf.d/app.conf
        EC2->>Nginx: Insert include /etc/nginx/conf.d/app-locations/*.conf;
        EC2->>Nginx: Validate with nginx -t and reload
    end

    EC2->>EC2: Write /etc/nginx/conf.d/app-locations/<project>.conf
    opt Location file content changed
        EC2->>Nginx: sudo nginx -t && sudo systemctl reload nginx
    end

    EC2->>EC2: Generate ~/secrets/<project>.env from AWS Secrets Manager
    EC2->>EC2: Write ~/apps/<project>/docker-compose.yml
    EC2->>Docker: docker image prune -af (clean untagged layers)
    EC2->>Docker: docker compose -f ~/apps/<project>/docker-compose.yml pull
    EC2->>Docker: docker compose -f ~/apps/<project>/docker-compose.yml up -d
    Docker-->>EC2: Container running on port <host-port>:5000
    EC2-->>GH: Deployment complete
```

Self-Provisioning Execution Steps:

1. **Path-Scoped Trigger:** Filtered by `branches: ['**']` (any branch) and `paths: ['projects/<project-name>/**', '.github/workflows/deploy-<project-name>.yml']`. Unrelated commits do not trigger builds; a `workflow_dispatch` entry allows manual runs from the Actions tab.
2. **OIDC Authentication:** GitHub OIDC provider exchanges the runner's ephemeral JSON Web Token (JWT) for scoped AWS credentials via `aws-actions/configure-aws-credentials@v5`.
3. **Idempotent ECR Repository Creation:**
   ```bash
   aws ecr describe-repositories --repository-names "$ECR_REPOSITORY" --region "$AWS_REGION" >/dev/null 2>&1 \
     || aws ecr create-repository --repository-name "$ECR_REPOSITORY" --region "$AWS_REGION"
   ```
4. **Tri-Tagging Strategy:** Every image is tagged with:
   - Full Git commit SHA (`${{ github.sha }}`) for immutable revision tracking.
   - Human-readable sortable build tag (`YYYYMMDD-HHMMSS-<run>-<short-sha>`) for unambiguous rollbacks.
   - `latest` tag representing the current production release.
5. **Layer Caching:** Workflows utilize Docker Buildx and the GitHub Actions Cache backend (`cache-from: type=gha,scope=<project>`, `cache-to: type=gha,mode=max,scope=<project>`), allowing heavy layer dependencies (such as PyTorch, LangChain, and embedding models) to be restored in seconds rather than rebuilt from scratch.
6. **SSH Connection:** Workflow connects to `$EC2_HOST` as `ec2-user` via `appleboy/ssh-action`.
7. **ECR EC2 Login:** The EC2 host authenticates its local Docker daemon against ECR using its attached IAM instance profile:
   ```bash
   aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT.dkr.ecr.$REGION.amazonaws.com
   ```
8. **Auto-Ensuring Nginx Include:** Inspects `/etc/nginx/conf.d/app.conf`. If the directive `include /etc/nginx/conf.d/app-locations/*.conf;` is missing from the SSL server block, it automatically inserts it, validates syntax via `nginx -t`, and reloads Nginx.
9. **Idempotent Nginx Location Block:** Writes `/etc/nginx/conf.d/app-locations/<project>.conf` to a temporary file and compares it against the destination (`cmp -s`). Nginx is reloaded **only** if the location block configuration has changed.
10. **Secrets Generation:** Queries Secrets Manager, parses keys via Python, and updates `~/secrets/<project>.env` (`chmod 600`).
11. **Isolated Per-Project Docker Compose:** Writes `~/apps/<project>/docker-compose.yml` specifying the latest ECR image, `restart: unless-stopped`, host-to-container port mapping (`500x:5000`), `PATH_PREFIX`, and the env file.
12. **Prune, Pull, and Up:** Prunes dangling untagged images to prevent disk exhaustion, pulls the new image, and recreates the container in detached mode (`docker compose pull && docker compose up -d`).

### 7.4. Unified Self-Provisioning Compose Model

All container applications (`01-ai-basics` through `10-shipment-exception-desk`) operate under the unified, self-provisioning per-project compose model:

1. **Per-Project Isolation (`~/apps/<project>/`):** Each project owns its own `docker-compose.yml`, mapped to its assigned loopback port (`5001`–`5010`), running with isolated secrets (`~/secrets/<project>.env`).
2. **Automated Location Routing & Rate Limiting:** Each deploy workflow auto-ensures `/etc/nginx/conf.d/00-rate-limit.conf`, prunes legacy inline definitions, and maintains `/etc/nginx/conf.d/app-locations/<project>.conf` with POST rate limiting (`limit_req zone=ai_inputs burst=29 nodelay;`).
3. **Automated ECR Provisioning:** The pipeline ensures the Amazon ECR repository (`techtoday/<project>`) exists before pushing images, removing any manual AWS console setup.

### 7.5. Branch Deployment Strategy (Any Branch Deploys)

For complete step-by-step instructions, branch lifecycles, and rollback commands, see [DEPLOYMENT.md](DEPLOYMENT.md).

1. **Any Branch Deploys on Push:** Every deploy workflow triggers on pushes to any branch (`branches: ['**']`) that touch its project path, so a feature branch can be pushed and tested live on EC2 — reverse proxy routing, rate limiting rules, and container health — without a dedicated staging branch. `workflow_dispatch` deploys any chosen branch on demand.
2. **Single Shared Environment:** All branches deploy to the same host, URL, and container, so the most recent deploy of a project is what is live. A per-workflow `concurrency` group (`cancel-in-progress: false`) queues deploys of the same project so two branches never deploy over each other mid-run, and each run's job summary records the deployed branch.
3. **`main` Branch:** Represents the stable release. Verified branches are merged into `main`, which redeploys the project from `main`.
4. **Restoring `main`:** If a tested branch fails or is abandoned, redeploy `main` (`gh workflow run deploy-<project>.yml --ref main` or **Actions → Run workflow**) — no force-push is needed.

---

## 8. Request and Lifecycle Workflows

### 8.1. Client HTTP Request Execution Flow

The sequence below illustrates the complete path of an end-user request calling an AI feature (e.g. submitting a logistics exception report in `10-shipment-exception-desk`):

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant R53 as Route 53 DNS
    participant Nginx as EC2 Nginx (Port 443)
    participant Flask as Flask Container (Port 5000)
    participant AI as OpenAI / Bedrock / Groq API

    User->>R53: DNS Query: app.techtoday.click
    R53-->>User: Returns Elastic IP (A Record)
    User->>Nginx: TLS Handshake & HTTPS POST /10-shipment-exception-desk/triage
    Note over User,Nginx: Terminated via Let's Encrypt Cert

    Nginx->>Nginx: Match location /10-shipment-exception-desk/
    Nginx->>Flask: Reverse proxy to http://127.0.0.1:5006/10-shipment-exception-desk/triage
    Note over Nginx,Flask: Forwards Host, X-Real-IP, X-Forwarded-Proto

    Flask->>Flask: Match Blueprint route @bp.route('/triage')
    Flask->>Flask: Validate JSON payload (return 400 if empty)
    Flask->>AI: Outbound HTTPS call with os.environ['OPENAI_API_KEY']
    AI-->>Flask: Returns AI response payload
    Flask-->>Nginx: HTTP 200 JSON {"result": ...}
    Nginx-->>User: HTTP 200 JSON payload rendered in UI card
```

### 8.2. Static Asset Delivery Flow

For requests targeting `https://techtoday.click/` or `https://techtoday.click/study/ai-projects/ai-projects.html`:

1. Client resolves `techtoday.click` (or `www.techtoday.click`) via Route 53 Alias to the nearest Amazon CloudFront edge location (`dl39r0klykgz2.cloudfront.net`).
2. CloudFront terminates TLS 1.2/1.3 using the ACM certificate (`us-east-1`) and upgrades any plain HTTP request via a `301` redirect to HTTPS.
3. For `/` requests, CloudFront rewrites the target key to `DefaultRootObject` (`index.html`).
4. On an edge cache hit, CloudFront serves the Brotli/Gzip-compressed HTML, CSS, or JS directly from edge memory. On a cache miss, CloudFront signs an HTTPS `GetObject` request via Origin Access Control (OAC) to private S3 bucket `techtoday-click`, caches the response according to its `Cache-Control` header (`300s` for HTML, `86400s` for static assets), and streams it to the browser — with zero traffic hitting EC2.

---

## 9. Operations, Reliability, and Troubleshooting

### 9.1. Rollback Runbook

Every deployment workflow logs a deterministic human-readable build tag to the GitHub Actions job summary:
`YYYYMMDD-HHMMSS-<run_number>-<short_sha>` (for example: `20260907-114520-14-3a7b9c1`).

To roll back a containerized project to a previous build:

1. **Identify the Target Build Tag:**
   - In GitHub, navigate to the repository **Actions** tab.
   - Click the last known stable deployment run for the project and copy the build tag from the summary.
2. **SSH into the EC2 Server:**
   ```bash
   ssh -i techtoday.pem ec2-user@$ELASTIC_IP
   ```
3. **Update the Image Tag:**
   ```bash
   cd ~/apps/<project-name>
   # Edit docker-compose.yml to replace :latest with :<build-tag>
   sed -i 's/:latest/:20260907-114520-14-3a7b9c1/' docker-compose.yml
   docker compose pull
   docker compose up -d
   ```
4. **Verify Rollback:**
   ```bash
   curl -I https://app.techtoday.click/<project-name>/
   ```

### 9.2. Disk Space and Memory Management

Because the server runs multiple Docker containers on a single instance (currently `t3.medium`, and as small as `t2.micro` on a starter setup), strict resource stewardship is enforced:

1. **Automated Dangling Image Cleanup:**
   - Every CI/CD workflow runs `docker image prune -af` or `docker image prune -f` during the deploy step.
   - This removes unreferenced layers, intermediate build caches, and untagged parent images, keeping EBS disk utilization typically below 40%.
2. **Periodic Deep Cleanup:**
   - If disk space exceeds 80% (`df -h /`), run:
     ```bash
     docker system prune -a --volumes -f
     ```
   - Note: Do not remove named volumes containing persistent databases (`scalergpt_chroma_data`, `deskbuddy_memory`).
3. **Linux Swap Space Allocation:**
   - To prevent the Linux kernel Out-Of-Memory (OOM) killer from terminating containers during burst memory spikes on a `t2.micro` (1 GiB RAM), a 2 GB swapfile should be configured:
     ```bash
     sudo dd if=/dev/zero of=/swapfile bs=128M count=16
     sudo chmod 600 /swapfile
     sudo mkswap /swapfile
     sudo swapon /swapfile
     echo '/swapfile swap swap defaults 0 0' | sudo tee -a /etc/fstab
     ```

### 9.3. Common Failure Modes and Remediation

1. **HTTP 502 Bad Gateway:**
   - Symptom: Browser displays `502 Bad Gateway` when accessing `https://app.techtoday.click/<project>/`.
   - Cause 1: Container crashed or failed to start (e.g., Python syntax error or missing environment variable).
     - Fix: Check logs: `docker logs <container-name>` or `docker compose -f ~/apps/<project>/docker-compose.yml logs`.
   - Cause 2: Container entrypoint mismatch.
     - Fix: Ensure the compose service command is `command: python src/python/app.py`.
   - Cause 3: Port mismatch between Nginx location block (`proxy_pass http://localhost:<port>`) and Docker Compose published port.
     - Fix: Verify port in `/etc/nginx/conf.d/app-locations/<project>.conf` matches `docker ps`.
2. **HTTP 404 Not Found on App Root:**
   - Symptom: Accessing `https://app.techtoday.click/<project>` returns 404, but `https://app.techtoday.click/<project>/` works.
   - Cause: Missing trailing slash. Nginx location blocks are defined with trailing slashes (`location /<project>/`).
   - Fix: Ensure URLs include the trailing slash or add a rewrite block in Nginx: `rewrite ^/<project>$ /<project>/ permanent;`.
3. **ECR Push Fails with HTTP 403 Forbidden in GitHub Actions:**
   - Symptom: CI/CD step "Build, tag, and push image to ECR" fails with `unexpected status from HEAD request ... 403 Forbidden`.
   - Cause: The GitHub Actions OIDC deploy role lacks `ecr:BatchGetImage` or `ecr:GetDownloadUrlForLayer`.
   - Fix: Ensure the inline policy on `github-actions-deploy` includes read actions alongside push actions (see Section 6.1.2).
4. **SSH Deployment Hangs or Times Out:**
   - Symptom: GitHub Actions SSH step hangs indefinitely until timing out.
   - Cause: The EC2 security group dropped incoming packets on TCP port 22 because the rule was deleted or the instance IP changed.
   - Fix: Check `techtoday-server-sg` in AWS Console, ensure port 22 is open to `0.0.0.0/0`, and verify `EC2_HOST` in GitHub secrets matches the current Elastic IP.

---

## 10. Architectural Evolution and Scaling Triggers

The current architecture is optimized for cost efficiency, low maintenance overhead, and educational/portfolio workloads. The platform should evolve to an enterprise multi-tier architecture when specific operational thresholds are met.

### 10.1. Scaling Trigger Thresholds

Transition to AWS ECS Fargate and Application Load Balancers when:

1. **Sustained Concurrent Concurrency Exceeds Single Host Limits:** When daily active user traffic creates CPU throttling or memory exhaustion on a `t3.small` / `t3.medium` instance.
2. **Mandatory Blue/Green Zero-Downtime Releases:** When releases require canary routing (e.g. 90% traffic to v1, 10% traffic to v2) or zero dropped TCP connections during heavy WebSocket streaming.
3. **Multi-Region Geolocation Routing:** When latency requirements demand running backend containers across multiple AWS regions (e.g. `us-east-1` and `eu-west-1`) behind AWS Route 53 latency-based routing.
4. **Compliance Isolation Requirements:** When individual projects require dedicated PCI-DSS or HIPAA compliance boundaries, mandating isolated VPCs and dedicated container tasks.

### 10.2. Future Target State (ECS Fargate + ALB)

```mermaid
flowchart TD
    Client["Internet Client"]
    R53["AWS Route 53 (techtoday.click)"]
    ACM["AWS Certificate Manager (ACM)"]
    ALB["AWS Application Load Balancer (ALB)"]

    subgraph TargetGroups["ALB Target Groups (Path-Based Routing)"]
        TG_Static["Target Group: S3 / CloudFront (Static)"]
        TG_AIProjects["Target Group: ai-projects-tg"]
        TG_Interview["Target Group: 09-interviewiq-tg"]
        TG_Shipment["Target Group: 10-shipment-tg"]
    end

    subgraph ECS_Cluster["Amazon ECS Cluster (AWS Fargate)"]
        Task_AIProjects["ECS Tasks: 01-08-ai-projects (Auto-scaling)"]
        Task_Interview["ECS Task: 09-interviewiq (Auto-scaling)"]
        Task_Shipment["ECS Task: 10-shipment (Auto-scaling)"]
    end

    Client --> R53
    R53 --> ALB
    ACM -.-> ALB
    ALB -- "/01-ai-basics/* ... /08-ai-mcp-evals/*" --> TG_AIProjects --> Task_AIProjects
    ALB -- "/09-interviewiq/*" --> TG_Interview --> Task_Interview
    ALB -- "/10-shipment-exception-desk/*" --> TG_Shipment --> Task_Shipment
    ALB -- "/" --> TG_Static
```

Benefits of Future Target Architecture:
1. **True Auto-Scaling:** Fargate tasks scale out dynamically from 1 to N based on CPU or request-rate metrics.
2. **Native Health Draining:** The ALB gracefully drains connections from old container revisions before routing to new ones.
3. **Native ACM Integration:** Free automated certificates from AWS Certificate Manager directly terminated on the ALB with zero host-level Certbot management.
