# ☕ Coffee Bean & Brew by Tayyaba — Specialty Coffee Website & DevOps Platform

A luxury artisan coffee website designed in a warm **espresso brown & creamy light yellow** palette with **Pakistani Rupee (`Rs.`) pricing** and Lahore flagship café details, paired with a complete, production-grade **DevOps suite**: **Docker**, **GitHub Actions CI/CD**, **Trivy security scanning**, **Kubernetes (Kustomize + Helm)**, and **multi-node cluster blueprints** (`kind`, Minikube, AWS EKS, GCP GKE, Azure AKS).

> **Don't have Docker installed on your system?** Everything works automatically in the cloud! Pushing this repository to GitHub triggers GitHub Actions to build the Docker image, scan it with Trivy, push it to **GitHub Container Registry (`ghcr.io`)**, validate all Kubernetes/Helm manifests, and spin up a real **3-node `kind` Kubernetes cluster** to verify live `/healthz` and `/readyz` probes.

---

## ✨ Website Features (Brown & Light Yellow UI/UX)
- **Editorial Hero Section** with custom specialty coffee photography, golden tasting badges, and brand highlights.
- **Interactive Menu & Roastery Shop** with category filters (`Espresso & Lattes`, `Cold Brews`, `Pour Over`, `Whole Beans`), roast-level pills (`Light`, `Medium`, `Dark`), live search, size selectors, and Quick View modal.
- **Slide-Over Shopping Bag** persisted in `localStorage` with quantity controls, free-shipping progress bar, promo code (`BREW15` for 15% off), and demo order confirmation.
- **Single-Origin Bean Atlas** (`Ethiopia`, `Colombia`, `Brazil`, `Indonesia`) with altitude, process, harvest season, and cupping profile bars.
- **Interactive Brew Ratio Calculator & Live Timer** for Pour Over, French Press, Espresso, AeroPress, and Cold Brew.
- **Our Roastery Story & Craft Timeline**, Testimonials, Flagship Café Details, and Roast Club Newsletter signup.
- **Built-in DevOps Stack Modal** (`DevOps Stack` button in navbar) showcasing the container, CI/CD, and cluster commands directly inside the app — ideal for project demos & vivas!

---

## 🛠️ DevOps Project Structure

```text
coffee-bean-and-brew/
├── .github/workflows/
│   └── ci-cd.yml                   # Full CI/CD: Lint, Test, Build, K8s Validate, Docker/GHCR, Trivy, kind Cluster Test
├── docker/
│   └── nginx.conf                  # SPA fallback, gzip, caching, security headers, /healthz & /readyz
├── Dockerfile                      # Multi-stage build (node:22-alpine -> non-root nginx:1.27-alpine on :8080)
├── docker-compose.yml              # Production container compose
├── docker-compose.dev.yml          # Hot-reload dev compose
├── k8s/
│   ├── base/                       # Namespace, ConfigMap, Deployment, Service, Ingress, HPA, PDB, NetworkPolicy
│   ├── overlays/
│   │   ├── dev/                    # Dev overlay (1 replica, dev.coffee.local)
│   │   └── prod/                   # Prod overlay (3 replicas, autoscaling up to 10)
│   └── clusters/
│       ├── kind-cluster.yaml       # 3-node local cluster (1 control-plane + 2 workers)
│       ├── minikube-setup.md       # Minikube 2-node guide
│       ├── eks-cluster.yaml        # AWS EKS (eksctl) blueprint
│       ├── gke-setup.sh            # GCP GKE Autopilot script
│       └── aks-setup.sh            # Azure AKS script
├── helm/coffee-bean-brew/          # Complete Helm chart with values-dev.yaml & values-prod.yaml
├── scripts/
│   ├── install-tools.ps1           # One-click Windows winget installer for Docker, kubectl, kind, helm, gh
│   ├── deploy-local-kind.ps1       # PowerShell deploy script for local 3-node kind cluster
│   └── deploy-local-kind.sh        # Bash deploy script for local 3-node kind cluster
├── docs/ARCHITECTURE.md            # Mermaid CI/CD & cluster topology diagrams
└── src/                            # React 19 + Vite 6 + Tailwind CSS v4 + Vitest
```

---

## 🚀 Quick Start

### 1. Run Locally (Node.js only — no Docker required!)
```bash
npm install
npm run dev      # Start dev server at http://localhost:5173
npm run lint     # Run ESLint
npm test         # Run Vitest unit & component tests
npm run build    # Build production bundle to dist/
```

### 2. Push to GitHub & Trigger Full CI/CD + Cloud Kubernetes Cluster
```bash
git remote add origin https://github.com/<YOUR-USERNAME>/coffee-bean-and-brew.git
git push -u origin main
```
Then open the **Actions** tab on GitHub to watch all 5 jobs run automatically:
1. **Lint, Test & Build** (ESLint, Vitest, Vite)
2. **Validate K8s & Helm** (`kubeconform -strict`, `helm lint`)
3. **Docker Build, Scan & Push (GHCR)** (multi-arch `amd64`/`arm64` + Trivy scan)
4. **Multi-Node K8s Cluster Smoke Test (`kind`)** (boots 1 control-plane + 2 worker nodes, deploys manifests, curls `/healthz` & `/readyz`)
5. **Deploy to Production Cluster** (automatically runs if you add a `KUBECONFIG` repository secret!)

### 3. Optional: Run Docker & Kubernetes Locally on Windows
When you're ready to run containers and clusters on your own machine:
```powershell
.\scripts\install-tools.ps1
# Restart PowerShell and start Docker Desktop, then:
.\scripts\deploy-local-kind.ps1
```

---

## 📐 Architecture Diagrams
See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for Mermaid diagrams covering the CI/CD pipeline, cluster topology, security context, probes, autoscaling, and PodDisruptionBudget.

## 📄 License
MIT License — crafted for specialty coffee lovers and DevOps learners.

---
**Author:** Tayyaba Qaisar
