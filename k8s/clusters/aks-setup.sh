#!/usr/bin/env bash
set -euo pipefail

# Azure AKS Cluster Provisioning Script
RESOURCE_GROUP="${AZ_RG:-rg-coffee-bean-brew}"
LOCATION="${AZ_LOCATION:-eastus}"
CLUSTER_NAME="${CLUSTER_NAME:-coffee-bean-brew-aks}"

echo "Creating Azure resource group: ${RESOURCE_GROUP}..."
az group create --name "${RESOURCE_GROUP}" --location "${LOCATION}"

echo "Creating AKS cluster with 2 worker nodes..."
az aks create \
  --resource-group "${RESOURCE_GROUP}" \
  --name "${CLUSTER_NAME}" \
  --node-count 2 \
  --node-vm-size Standard_B2s \
  --enable-cluster-autoscaler \
  --min-count 2 \
  --max-count 5 \
  --generate-ssh-keys

echo "Fetching kubeconfig credentials..."
az aks get-credentials --resource-group "${RESOURCE_GROUP}" --name "${CLUSTER_NAME}" --overwrite-existing

echo "Deploying Coffee Bean & Brew manifests..."
kubectl apply -k k8s/overlays/prod
kubectl rollout status deployment/coffee-web -n coffee-bean-brew --timeout=180s
