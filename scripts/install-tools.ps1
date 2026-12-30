# Install Docker Desktop, kubectl, kind, and Helm on Windows via winget
# Run in an Administrator PowerShell terminal when you are ready to run clusters locally.

Write-Host "Installing DevOps tools for Coffee Bean & Brew..." -ForegroundColor Yellow

$packages = @(
    @{ Id = "Docker.DockerDesktop"; Name = "Docker Desktop" },
    @{ Id = "Kubernetes.kubectl";   Name = "kubectl" },
    @{ Id = "Kubernetes.kind";      Name = "kind (Kubernetes IN Docker)" },
    @{ Id = "Helm.Helm";            Name = "Helm" },
    @{ Id = "GitHub.cli";           Name = "GitHub CLI (gh)" }
)

foreach ($pkg in $packages) {
    Write-Host "`nInstalling $($pkg.Name) ($($pkg.Id))..." -ForegroundColor Cyan
    winget install --id $pkg.Id -e --accept-source-agreements --accept-package-agreements
}

Write-Host "`nDone! Restart your terminal (and Docker Desktop) to refresh PATH." -ForegroundColor Green
