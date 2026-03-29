# 🚀 DÉMARRAGE RAPIDE - iPhone sans PC

## Scénarios d'utilisation

### Scénario 1: L'app est sur votre PC (Windows)
```powershell
# Lancez le serveur (optionnel)
node server.js

# Puis accédez via:
# http://192.168.1.XXX:8080
```

Ou lancez simplement `launch.bat`

---

### Scénario 2: L'app est sur un serveur/NAS en ligne
```
https://votre-domaine.com/telecommande
```

Installez-la normalement comme PWA sur iPhone

---

### Scénario 3: Utilisation 100% locale (recommandé)
1. **Utilisez un hébergement local** (serveur HTTP simple)
2. **Google Chrome**: Allez sur `file:///path/to/index.html`
3. **Safari iPhone**: Utilisez un serveur Python/Node simple

```bash
# Démarrer un serveur Python simple
python -m http.server 8000

# Puis allez sur http://192.168.1.XXX:8000
```

---

## Configuration iPhone (Étapes faciles)

### 1️⃣ Sur le même WiFi
- iPhone **doit** être sur le **même WiFi** que les appareils
- Exemple: WiFi "Maison" (pas LTE/5G)

### 2️⃣ Ouvrir l'URL
```
http://192.168.1.X:8080
```

### 3️⃣ Ajouter un appareil
- Appuyez sur **"➕ Ajouter"**
- Entrez l'IP de votre TV (ex: `192.168.1.50`)
- Nommez-la

### 4️⃣ Dès que vous voyez l'appareil
- **Cliquez dessus**
- Essayez une commande (ex: "Marche/Arrêt")

---

## Trouver les IP de vos appareils

### Android TV / Google TV
```
Paramètres → À propos du système → Informations légales
                              → Adresse IP
```

### Roku
```
Paramètres → Système → À propos
         → Adresse IP
```

### Chromecast
```
App Google Home → Cliquez sur l'appareil
          → Paramètres → Informations → Adresse IP
```

### Autres
```
Commande terminal (Windows):
arp -a | findstr /I "gateway"

ou

ipconfig /all (cherchez vos appareils dans les entrées)
```

---

## Comment ça marche? (Explication simple)

**Avant:**
```
iPhone → (demande au PC) → PC Node.js → (commande à) → TV
```

**Après (NOUVEAU):**
```
iPhone → (commande directe sur WiFi) → TV
(Pas besoin du PC!)
```

L'app parle **directement** à votre TV sur le WiFi. C'est plus rapide et ça marche même si le PC est éteint.

---

## Les 3 façons d'utiliser l'app

### Option A: Fichier local
- Ouvrez `index.html` dans votre navigateur
- ⚠️ Limité: Pas de commandes sans serveur

### Option B: Serveur Node.js
```bash
npm install
node server.js
```
- Va sur `http://localhost:8080`
- Permet le scan automatique du réseau
- **Dépend du PC allumé**

### Option C: PWA + Hébergement ✅ (RECOMMANDÉ)
```bash
# Unifier tout sur un serveur HTTP simple
python -m http.server 8080

# URL: http://192.168.1.XXX:8080
```
- Installez comme app sur iPhone
- Fonctionne **sans le PC** après installation
- **L'app reste en mémoire** et les appareils sont sauvegardés

---

## Installation complète sur iPhone (Option C)

### Étape 1: Démarrer le serveur une fois
```bash
cd d:\telecommande universelle
python -m http.server 8080
```

### Étape 2: Sur l'iPad
1. Allez sur `http://192.168.1.XXX:8080`
2. Safari → Partager → **"Ajouter à l'écran d'accueil"**
3. L'app s'installe

### Étape 3: Ensuite
- **Vous pouvez arrêter le serveur Python**
- L'app reste installée et fonctionne localement
- Vous pouvez ajouter vos appareils

### Étape 4: Contrôle permanent
- App reste sur l'écran d'accueil
- Accès rapide en un clic
- **Les appareils sont sauvegardés** (IndexedDB)

---

## Vérification rapide

| Test | Pas bien | Bien | Excellent |
|------|---------|------|-----------|
| AP WiFi | Pas de WiFi | WiFi connecté | Même réseau |
| App accès | Erreur 404 | Page charge | Page + boutons |
| Ajout appareil | Erreur | Ajouté | Sauvegardé |
| Commandes | Aucune | Essai | Connexion OK |

---

## Troubleshooting Rapide

### "Impossible de rejoindre l'app"
→ Vérifiez: `ipconfig` sur le PC, utilisez l'IP correcte

### "Appareil nicht réactif"
→ L'IP du TV/Roku est incorrecte? Testez: ping l'IP depuis CMD

### "Les commandes marchent 1 fois puis plus rien"
→ IndexedDB plein? Effacez les données de Safari

### "Pas de WiFi 192.168.x"
→ Connectez votre iPhone au **même WiFi** que la Télé!

---

## Utilisation au quotidien

Une **fois installée sur iPhone**, voici comment l'utiliser:

1. **Ouvre l'app** depuis l'écran d'accueil
2. **Tes appareils** s'affichent (ils sont mémorisés)
3. **Clique** sur l'appareil à contrôler
4. **Utilise** les boutons de la télécommande
5. **C'est tout!** 🎉

---

**Profitez sans PC allumé!** 📱✨
