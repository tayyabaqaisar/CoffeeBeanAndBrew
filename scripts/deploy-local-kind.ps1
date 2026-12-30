# Build Docker image, create a 3-node kind cluster, and deploy Coffee Bean & Brew locally.
param(
    [string]$ClusterName = "coffee-cluster",
    [string]$ImageTag = "ghcr.io/OWNER/coffee-bean-and-brew:latest"
)

$ErrorActionPreference = "Stop"

foreach ($tool in @("docker", "kind", "kubectl")) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        Write-Error "$tool is not installed. Run .\scripts\install-tools.ps1 first, or push to GitHub to let GitHub Actions run everything in the cloud."
        exit 1
    }
}

Write-Host "1/4 Building Docker image $ImageTag..." -ForegroundColor Yellow
docker build -t $ImageTag .

Write-Host "2/4 Creating 3-node kind Kubernetes cluster '$ClusterName'..." -ForegroundColor Yellow
kind create cluster --name $ClusterName --config k8s/clusters/kind-cluster.yaml

Write-Host "3/4 Loading image into kind cluster nodes..." -ForegroundColor Yellow
kind load docker-image $ImageTag --name $ClusterName

Write-Host "4/4 Applying Kubernetes manifests (k8s/base)..." -ForegroundColor Yellow
kubectl apply -k k8s/base
kubectl rollout status deployment/coffee-web -n coffee-bean-brew --timeout=180s
kubectl get nodes,pods,svc,hpa -n coffee-bean-brew -o wide

Write-Host "`nReady! Run: kubectl port-forward -n coffee-bean-brew svc/coffee-web-svc 8080:80" -ForegroundColor Green
Write-Host "Then open http://localhost:8080" -ForegroundColor Green
