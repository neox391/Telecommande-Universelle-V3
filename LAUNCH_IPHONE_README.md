# 🚀 SCRIPTS DE LANCEMENT POUR iPHONE

Trois scripts différents pour lancer l'app selon votre système:

---

## 🪟 **Windows - Batch**

### 📄 Fichier: `launch-iphone.bat`

Double-cliquez sur le fichier ou lancez:
```cmd
launch-iphone.bat
```

**Ce qu'il fait:**
- ✅ Trouve votre IP locale automatiquement
- ✅ Lance le serveur Python (ou Node.js)
- ✅ Affiche l'URL pour votre iPhone

---

## 🪟 **Windows - PowerShell (Recommandé)**

### 📄 Fichier: `launch-iphone.ps1`

Lancez dans PowerShell:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\launch-iphone.ps1
```

Ou clic-droit → Exécuter avec PowerShell

**Avantages:**
- ✅ Détection IP plus précise
- ✅ Copie automatique de l'URL
- ✅ Affichage coloré
- ✅ Meille gestion d'erreurs

---

## 🍎 **macOS / 🐧 Linux**

### 📄 Fichier: `launch-iphone.sh`

Lancez dans le Terminal:
```bash
chmod +x launch-iphone.sh
./launch-iphone.sh
```

**Ou copy-paste direct:**
```bash
cd /path/to/telecommande
python3 -m http.server 8080
```

---

## 🎯 **Utilisation**

### Étape 1: Lancer le script
```bash
# Windows Batch
launch-iphone.bat

# Windows PowerShell
.\launch-iphone.ps1

# macOS/Linux
./launch-iphone.sh
```

### Étape 2: Noter l'IP
L'écran affiche:
```
✓ IP locale trouvée: 192.168.1.100
```

### Étape 3: Sur l'iPhone
1. Connectez-vous au **même WiFi**
2. Ouvrez Safari
3. Allez à: `http://192.168.1.100:8080`
4. Partager → Ajouter à l'écran d'accueil

### Étape 4: C'est fini!
L'app est installée. Vous pouvez fermer le navigateur.

---

## ⚙️ **Configuration avancée**

### Changer le port
Modifiez `8080` dans le script:
```bash
python -m http.server 9000   # Port 9000
```

### Utiliser un serveur plus rapide
```bash
# Python simple
python -m http.server 8080

# Node.js avec Express (plus puissant)
node server.js
```

### Accès depuis l'extérieur (avec VPN)
```bash
# Créer un tunnel SSH
ssh -R 80:localhost:8080 ngrok.io
```

---

## 🔍 **Dépannage**

### "Python not found"
```bash
# Installer Python
winget install Python.Python.3.11    # Windows

brew install python3                 # macOS

apt install python3                  # Linux
```

### "Node.js not found"
```bash
# Installer Node.js
winget install OpenJS.NodeJS         # Windows

brew install node                    # macOS

apt install nodejs                   # Linux
```

### "IP not found"
```bash
# Vérifier manuellement
ipconfig /all                        # Windows
ifconfig                             # macOS/Linux

# Cherchez une adresse 192.168.x.x ou 10.x.x.x
```

### Le navigateur n'accède pas à l'adresse
- ✅ Vérifiez que vous êtes sur le **même WiFi**
- ✅ Vérifiez l'**adresse IP** (doit être 192.168.x.x)
- ✅ Essayez **localhost:8080 sur PC** d'abord
- ✅ Désactivez le **firewall** (test)

---

## 📋 **Résumé des 3 scripts**

| Script | OS | Commande | Avantages |
|--------|-----|----------|-----------|
| `launch-iphone.bat` | Windows | Double-clic | Simple, pas admin |
| `launch-iphone.ps1` | Windows | PowerShell | Coloré, détection précise |
| `launch-iphone.sh` | macOS/Linux | Terminal | Universel, portable |

---

## 🚀 **Workflow complet**

```bash
# 1. Double-cliquez sur launch-iphone.bat (ou .ps1)
# 2. Voyez l'IP s'afficher (ex: 192.168.1.100)
# 3. Sur iPhone: Safari → http://192.168.1.100:8080
# 4. Partager → Ajouter à l'écran d'accueil
# 5. L'app s'installe!
# 6. Cliquez sur ➕ Ajouter pour vos appareils
# 7. Laissez le script actif en arrière-plan
# 8. L'app fonctionne ensuite sans le serveur!
```

---

**🎉 C'est prêt à utiliser sur iPhone!**
