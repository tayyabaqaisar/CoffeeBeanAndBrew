#!/usr/bin/env bash
set -euo pipefail

# GCP GKE Cluster Provisioning Script
PROJECT_ID="${GCP_PROJECT_ID:-your-gcp-project-id}"
REGION="${GCP_REGION:-us-central1}"
CLUSTER_NAME="${CLUSTER_NAME:-coffee-bean-brew-gke}"

echo "Creating GKE Autopilot cluster: ${CLUSTER_NAME} in ${REGION}..."
gcloud container clusters create-auto "${CLUSTER_NAME}" \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --release-channel=regular

echo "Fetching cluster credentials..."
gcloud container clusters get-credentials "${CLUSTER_NAME}" \
  --project="${PROJECT_ID}" \
  --region="${REGION}"

echo "Deploying Coffee Bean & Brew manifests..."
kubectl apply -k k8s/overlays/prod
kubectl rollout status deployment/coffee-web -n coffee-bean-brew --timeout=180s
