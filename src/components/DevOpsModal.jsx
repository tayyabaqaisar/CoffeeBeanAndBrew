import { useState } from 'react';
import { X, Box, GitBranch, Server, ShieldCheck, Copy, Check, Layers } from 'lucide-react';

const STACK_LAYERS = [
  {
    icon: GitBranch,
    title: 'GitHub Actions CI/CD',
    badge: '.github/workflows/ci-cd.yml',
    points: [
      'ESLint + Vitest unit tests + Vite production build',
      'Kustomize, kubeconform & Helm chart validation',
      'Multi-arch Docker Buildx pushed to GHCR (no local Docker needed)',
      'Trivy vulnerability scan + live kind K8s cluster smoke test',
    ],
  },
  {
    icon: Box,
    title: 'Docker Multi-Stage Image',
    badge: 'Dockerfile + nginx.conf',
    points: [
      'Stage 1: node:22-alpine compiles optimized static assets',
      'Stage 2: non-root nginx:1.27-alpine runtime on port 8080',
      'Built-in /healthz and /readyz JSON endpoints for probes',
      'docker-compose.yml & docker-compose.dev.yml included',
    ],
  },
  {
    icon: Server,
    title: 'Kubernetes & Clusters',
    badge: 'k8s/ + helm/ + clusters/',
    points: [
      'Namespace, ConfigMap, Deployment (2–3 replicas), Service, Ingress',
      'HPA autoscaling (CPU 70%), PodDisruptionBudget & NetworkPolicy',
      'Multi-node kind cluster (1 control-plane + 2 workers)',
      'Cloud blueprints ready for AWS EKS, GCP GKE & Azure AKS',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Helm & Kustomize Overlays',
    badge: 'dev & prod environments',
    points: [
      'Kustomize base + dev & prod environment overlays',
      'Complete Helm chart with environment values files',
      'Hardened SecurityContext (readOnlyRootFilesystem-ready)',
      'Automated rollout status verification after deploy',
    ],
  },
];

const COMMAND_SNIPPETS = [
  {
    label: 'Run with Docker Compose',
    cmd: 'docker compose up --build -d',
  },
  {
    label: 'Create 3-node kind K8s Cluster',
    cmd: 'kind create cluster --name coffee-cluster --config k8s/clusters/kind-cluster.yaml',
  },
  {
    label: 'Deploy with Kustomize (Prod)',
    cmd: 'kubectl apply -k k8s/overlays/prod',
  },
  {
    label: 'Deploy with Helm Chart',
    cmd: 'helm upgrade --install coffee-brew ./helm/coffee-bean-brew -n coffee-bean-brew --create-namespace',
  },
];

export default function DevOpsModal({ isOpen, onClose }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  if (!isOpen) return null;

  const copyCommand = async (cmd, idx) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1400);
    } catch {
      setCopiedIdx(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D100A]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="devops-modal-title"
    >
      <div
        className="animate-modal-in w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FFFDF5] border border-[#E5B84B]/50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 px-6 sm:px-8 py-5 bg-[#2B1810] text-[#FFF9DB] flex items-center justify-between border-b border-[#F9E79F]/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F9E79F]/15 text-[#F9E79F] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 id="devops-modal-title" className="font-serif text-2xl font-bold leading-tight">
                DevOps Delivery Architecture
              </h2>
              <p className="text-xs text-[#F2D06B]">
                Coffee Bean &amp; Brew by Tayyaba — CI/CD, Docker, Kubernetes &amp; Clusters
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close DevOps modal"
            className="p-2 rounded-full hover:bg-[#4E342E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="rounded-2xl bg-[#FFF9DB] border border-[#E5B84B]/50 p-4 text-sm text-[#4E342E]">
            <strong className="text-[#2B1810]">No local Docker? No problem.</strong> Pushing this
            repo to GitHub automatically triggers GitHub Actions to build &amp; push the Docker
            image to <code className="px-1.5 py-0.5 rounded bg-white">ghcr.io</code>, validate all
            Kubernetes manifests, scan for CVEs with Trivy, and test deployment inside a real
            multi-node <code className="px-1.5 py-0.5 rounded bg-white">kind</code> cluster in the
            cloud.
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {STACK_LAYERS.map((layer) => {
              const LayerIcon = layer.icon;
              return (
              <div
                key={layer.title}
                className="rounded-2xl bg-white border border-[#E5B84B]/35 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#2B1810] text-[#F9E79F] flex items-center justify-center shrink-0">
                      <LayerIcon className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#2B1810]">{layer.title}</h3>
                  </div>
                </div>
                <span className="inline-block mb-3 px-2.5 py-0.5 rounded-full bg-[#FFF9DB] text-[#6F4E37] text-[11px] font-semibold font-mono">
                  {layer.badge}
                </span>
                <ul className="space-y-1.5 text-xs text-[#4E342E]">
                  {layer.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5B84B] mt-1.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-xl font-bold text-[#2B1810]">Quick Cluster Commands</h3>
            <div className="space-y-2">
              {COMMAND_SNIPPETS.map((item, idx) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#2B1810] text-[#FFF9DB] px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-[#F2D06B] font-semibold">
                      {item.label}
                    </p>
                    <code className="text-xs sm:text-[13px] font-mono text-[#FFFDF5] break-all">
                      {item.cmd}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCommand(item.cmd, idx)}
                    className="p-2 rounded-lg bg-[#4E342E] hover:bg-[#F9E79F] hover:text-[#2B1810] transition-colors shrink-0 cursor-pointer"
                    aria-label={`Copy ${item.label}`}
                  >
                    {copiedIdx === idx ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
