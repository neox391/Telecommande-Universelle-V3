# 📱 LANCER L'APP POUR IPHONE - PowerShell
# Script pour démarrer le serveur local et accéder facilement depuis iPhone

$host.UI.RawUI.WindowTitle = "📱 Télécommande iPhone"

Write-Host ""
Write-Host "===================================================================" -ForegroundColor Cyan
Write-Host "    📱 TELECOMMANDE UNIVERSELLE - MODE IPHONE" -ForegroundColor Cyan
Write-Host "===================================================================" -ForegroundColor Cyan
Write-Host ""

# ============================================================================
# Étape 1: Trouver l'adresse IP locale
# ============================================================================

$adapters = Get-NetIPConfiguration
$ipAddress = $null

foreach ($adapter in $adapters) {
    if ($adapter.IPv4Address) {
        $ip = $adapter.IPv4Address.IPAddress
        # Chercher une IP locale (192.168, 10., ou 172.16-31)
        if ($ip -match "^(192\.168|10\.|172\.1[6-9]\.|172\.2[0-9]\.|172\.3[01]\.)") {
            $ipAddress = $ip
            Write-Host "✓ IP locale trouvée: $ipAddress" -ForegroundColor Green
            break
        }
    }
}

if (-not $ipAddress) {
    Write-Host "⚠️  Impossible de trouver votre IP locale" -ForegroundColor Yellow
    Write-Host "Vérifiez votre connexion réseau"
    Read-Host "Appuyez sur Entrée pour quitter"
    exit 1
}

Write-Host ""
Write-Host "===================================================================" -ForegroundColor Cyan
Write-Host "    📱 INSTRUCTIONS POUR iPhone" -ForegroundColor Cyan
Write-Host "===================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1️⃣  Sur votre iPhone:" -ForegroundColor Yellow
Write-Host "    • Connectez-vous au MÊME WiFi que ce PC" -ForegroundColor Gray
Write-Host "    • Ouvrez Safari" -ForegroundColor Gray
Write-Host "    • Allez à: http://$ipAddress`:8080" -ForegroundColor Cyan
Write-Host ""
Write-Host "2️⃣  Pour installer comme app:" -ForegroundColor Yellow
Write-Host "    • Appuyez sur le bouton Partager (coin bas)" -ForegroundColor Gray
Write-Host "    • Sélectionnez 'Ajouter à l'écran d'accueil'" -ForegroundColor Gray
Write-Host "    • Validez" -ForegroundColor Gray
Write-Host ""
Write-Host "3️⃣  L'app est maintenant sur votre écran d'accueil!" -ForegroundColor Cyan
Write-Host "    • Vous pouvez ajouter vos appareils" -ForegroundColor Gray
Write-Host "    • Cliquez sur '➕ Ajouter' et entrez l'IP de votre TV" -ForegroundColor Gray
Write-Host ""

# ============================================================================
# Étape 2: Copier l'URL dans le presse-papiers (optionnel)
# ============================================================================

$url = "http://$ipAddress`:8080"
$url | Set-Clipboard

Write-Host "📋 L'URL a été copiée dans le presse-papiers:" -ForegroundColor Green
Write-Host "   $url" -ForegroundColor Cyan
Write-Host ""

# ============================================================================
# Étape 3: Démarrer le serveur
# ============================================================================

Write-Host "===================================================================" -ForegroundColor Cyan
Write-Host "    🌐 DÉMARRAGE DU SERVEUR LOCAL" -ForegroundColor Cyan
Write-Host "===================================================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier Python
$pythonExists = $null -ne (Get-Command python -ErrorAction SilentlyContinue)

if ($pythonExists) {
    Write-Host "✓ Python trouvé" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Lancement du serveur HTTP..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "⏸️  Le serveur est actif. Laissez cette fenêtre ouverte pendant l'utilisation." -ForegroundColor Gray
    Write-Host ""
    
    & python -m http.server 8080
} else {
    # Vérifier Node.js
    $nodeExists = $null -ne (Get-Command node -ErrorAction SilentlyContinue)
    
    if ($nodeExists) {
        Write-Host "✓ Node.js trouvé" -ForegroundColor Green
        Write-Host ""
        Write-Host "🚀 Lancement du serveur..." -ForegroundColor Yellow
        Write-Host ""
        Write-Host "⏸️  Le serveur est actif. Laissez cette fenêtre ouverte pendant l'utilisation." -ForegroundColor Gray
        Write-Host ""
        
        & node server.js
    } else {
        Write-Host "❌ Erreur: Python ou Node.js non trouvé" -ForegroundColor Red
        Write-Host ""
        Write-Host "Solutions:" -ForegroundColor Yellow
        Write-Host "1. Installer Python: https://www.python.org/downloads/" -ForegroundColor Gray
        Write-Host "2. OU installer Node.js: https://nodejs.org/" -ForegroundColor Gray
        Write-Host ""
        Read-Host "Appuyez sur Entrée pour quitter"
        exit 1
    }
}
