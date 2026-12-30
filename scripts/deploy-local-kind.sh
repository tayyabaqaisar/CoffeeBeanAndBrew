#!/usr/bin/env bash
set -euo pipefail

CLUSTER_NAME="${1:-coffee-cluster}"
IMAGE_TAG="${2:-ghcr.io/OWNER/coffee-bean-and-brew:latest}"

echo "1/4 Building Docker image ${IMAGE_TAG}..."
docker build -t "${IMAGE_TAG}" .

echo "2/4 Creating 3-node kind cluster '${CLUSTER_NAME}'..."
kind create cluster --name "${CLUSTER_NAME}" --config k8s/clusters/kind-cluster.yaml

echo "3/4 Loading image into kind nodes..."
kind load docker-image "${IMAGE_TAG}" --name "${CLUSTER_NAME}"

echo "4/4 Deploying Coffee Bean & Brew manifests..."
kubectl apply -k k8s/base
kubectl rollout status deployment/coffee-web -n coffee-bean-brew --timeout=180s
kubectl get nodes,pods,svc,hpa -n coffee-bean-brew -o wide

echo "Ready! Run: kubectl port-forward -n coffee-bean-brew svc/coffee-web-svc 8080:80"
