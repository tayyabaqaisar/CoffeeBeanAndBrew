# Local Minikube Cluster Setup

Once Docker Desktop (or Hyper-V/WSL2) and Minikube are installed, launch a 2-node Kubernetes cluster:

```bash
# Start a 2-node local cluster
minikube start --profile coffee-cluster --nodes 2 --cpus 2 --memory 4096

# Enable ingress and metrics server addons
minikube addons enable ingress -p coffee-cluster
minikube addons enable metrics-server -p coffee-cluster

# Deploy Coffee Bean & Brew (Dev overlay)
kubectl apply -k k8s/overlays/dev

# Verify pods and autoscaler
kubectl get pods,svc,ingress,hpa -n coffee-bean-brew-dev

# Forward service locally
kubectl port-forward -n coffee-bean-brew-dev svc/dev-coffee-web-svc 8080:80
```

Then open **http://localhost:8080** in your browser.
