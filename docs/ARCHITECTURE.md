# DevOps Architecture — Coffee Bean & Brew

This document illustrates the end-to-end CI/CD, containerization, and multi-node Kubernetes cluster architecture for **Coffee Bean & Brew**.

## Pipeline Flow

```mermaid
flowchart LR
    A["Developer Push / PR\n(GitHub)"] --> B["GitHub Actions\nLint, Test & Build"]
    A --> C["Validate K8s & Helm\n(kubeconform)"]
    B --> D["Docker Buildx\nMulti-Stage Image"]
    C --> D
    D --> E["Trivy Security Scan\n(HIGH/CRITICAL)"]
    E --> F["Push to GHCR\nghcr.io/OWNER/repo"]
    F --> G["Multi-Node kind Cluster\nSmoke Test (/healthz)"]
    G --> H["Prod Cluster Deploy\n(EKS / GKE / AKS)"]
```

## Runtime Cluster Topology

```mermaid
flowchart TD
    U["Users / Browser"] --> I["NGINX Ingress Controller\ncoffee.local / HTTPS"]
    I --> S["ClusterIP Service\ncoffee-web-svc :80 → :8080"]
    S --> P1["Pod 1 (Worker: roast-a)\nnon-root nginx:1.27-alpine"]
    S --> P2["Pod 2 (Worker: roast-b)\nnon-root nginx:1.27-alpine"]
    HPA["HorizontalPodAutoscaler\nmin 2–3 / max 6–10 @ 70% CPU"] -. scales .-> P1
    HPA -. scales .-> P2
    CM["ConfigMap\ncoffee-web-config"] -. injects env .-> P1
    CM -. injects env .-> P2
```

## Security & Reliability Hardening
- **Multi-stage Docker image** (`node:22-alpine` → `nginx:1.27-alpine`) with minimal attack surface.
- **Non-root container execution** (`USER nginx`, UID/GID `101`, `allowPrivilegeEscalation: false`, `capabilities.drop: ["ALL"]`).
- **Health probes**: Dedicated JSON endpoints `/healthz` (liveness) and `/readyz` (readiness).
- **Zero-downtime rollouts**: `RollingUpdate` (`maxSurge: 1`, `maxUnavailable: 0`) + `PodDisruptionBudget` (`minAvailable: 1`).
- **Pod Anti-Affinity**: Spreads replicas across distinct worker nodes (`roast-a` & `roast-b`).
- **NetworkPolicy**: Restricts pod ingress strictly to TCP port `8080`.
- **Vulnerability scanning**: Automated Trivy scan on every CI build before deployment.

## No Local Docker? No Problem!
Because Docker is **not required on your local machine**, the entire container lifecycle happens inside GitHub Actions:
1. GitHub-hosted Ubuntu runners build the Docker image using Buildx.
2. Trivy scans the image layers.
3. Images are published directly to **GitHub Container Registry (`ghcr.io`)**.
4. A real **3-node `kind` Kubernetes cluster** (`1 control-plane + 2 workers`) runs inside GitHub Actions to deploy and verify `/healthz` and `/readyz` automatically.
