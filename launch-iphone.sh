#!/bin/bash
# 📱 LANCER L'APP POUR IPHONE - macOS/Linux
# Script pour démarrer le serveur local et accéder facilement depuis iPhone

echo ""
echo "==================================================================="
echo "    📱 TELECOMMANDE UNIVERSELLE - MODE IPHONE"
echo "==================================================================="
echo ""

# ============================================================================
# Étape 1: Trouver l'adresse IP locale
# ============================================================================

# macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    IP_ADDRESS=$(ifconfig | grep -E "inet " | grep -v 127.0.0.1 | grep -E "192\.168|10\.|172\.(1[6-9]|2[0-9]|3[01])" | awk '{print $2}' | head -n 1)
# Linux
else
    IP_ADDRESS=$(hostname -I | awk '{print $1}')
fi

if [ -z "$IP_ADDRESS" ]; then
    echo "⚠️  Impossible de trouver votre IP locale"
    echo "Vérifiez votre connexion réseau"
    exit 1
fi

echo "✓ IP locale trouvée: $IP_ADDRESS"

echo ""
echo "==================================================================="
echo "    📱 INSTRUCTIONS POUR iPhone"
echo "==================================================================="
echo ""
echo "1️⃣  Sur votre iPhone:"
echo "    • Connectez-vous au MÊME WiFi que ce Mac/PC"
echo "    • Ouvrez Safari"
echo "    • Allez à: http://$IP_ADDRESS:8080"
echo ""
echo "2️⃣  Pour installer comme app:"
echo "    • Appuyez sur le bouton Partager (coin bas)"
echo "    • Sélectionnez 'Ajouter à l'écran d'accueil'"
echo "    • Validez"
echo ""
echo "3️⃣  L'app est maintenant sur votre écran d'accueil!"
echo "    • Vous pouvez ajouter vos appareils"
echo "    • Cliquez sur '➕ Ajouter' et entrez l'IP de votre TV"
echo ""

# ============================================================================
# Étape 2: Démarrer le serveur
# ============================================================================

echo "==================================================================="
echo "    🌐 DÉMARRAGE DU SERVEUR LOCAL"
echo "==================================================================="
echo ""

# Vérifier Python
if command -v python3 &> /dev/null; then
    echo "✓ Python3 trouvé"
    echo ""
    echo "🚀 Lancement du serveur HTTP..."
    echo ""
    echo "⏸️  Le serveur est actif. Laissez cette fenêtre ouverte."
    echo ""
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "✓ Python trouvé"
    echo ""
    echo "🚀 Lancement du serveur HTTP..."
    echo ""
    echo "⏸️  Le serveur est actif. Laissez cette fenêtre ouverte."
    echo ""
    python -m http.server 8080
elif command -v node &> /dev/null; then
    echo "✓ Node.js trouvé"
    echo ""
    echo "🚀 Lancement du serveur..."
    echo ""
    echo "⏸️  Le serveur est actif. Laissez cette fenêtre ouverte."
    echo ""
    node server.js
else
    echo "❌ Erreur: Python ou Node.js non trouvé"
    echo ""
    echo "Solutions:"
    echo "1. Installer Python: brew install python3"
    echo "2. OU installer Node.js: brew install node"
    exit 1
fi
