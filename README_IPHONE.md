# 📱 Télécommande Universelle - Mode iPhone/Offline

## ✨ Nouvelle version: **Fonctionne sans PC allumé!**

Cette version est complètement **décentralisée** et fonctionne directement sur iPhone, iPad, Android et Desktop.

---

## 🎯 Caractéristiques principales

✅ **Aucun serveur nécessaire** - Fonctionne 100% localement sur votre appareil  
✅ **Communication directe WiFi** - Contrôle les appareils sur le même réseau  
✅ **Stockage local** - Vos appareils sont sauvegardés sur votre téléphone  
✅ **Détection automatique du type d'appareil** - iPhone, iPad, Android ou Desktop  
✅ **Protocoles supportés**: Android TV, Google TV, Roku, appareils HTTP génériques  
✅ **PWA installable** - Installable comme app native  
✅ **Fonctionne offline** - Cache Service Worker

---

## 🚀 Installation sur iPhone

### Étape 1: Ouvrir l'app
1. Sur votre iPhone, connectez-vous au **même réseau WiFi** que vos appareils
2. Allez sur cette URL: `http://<votre-ip-pc>:8080` ou hébergez sur un serveur
3. Ou directement: ouvrez `index.html` via un serveur local

### Étape 2: Installer comme app
1. Appuyez sur le bouton **Partager** (en bas)
2. Sélectionnez **"Ajouter à l'écran d'accueil"**
3. Nommez l'app et validez

L'app s'ajoutera à votre écran d'accueil et fonctionnera **sans Internet** (une fois chargée).

---

## 📝 Comment ajouter vos appareils

### Bouton "➕ Ajouter"
1. Appuyez sur le bouton **"➕ Ajouter"** en haut de l'interface
2. Entrez l'**adresse IP** de votre appareil (ex: `192.168.1.50`)
   - Comment trouver l'IP?
     - **Android TV/Google TV**: Paramètres → À propos → Informations sur le réseau
     - **Roku**: Paramètres → À propos → Adresse IP
     - **Chromecast**: Appli Google Home → Cliquez sur l'appareil

3. Entrez un **nom** pour l'appareil (ex: "Ma TV")
4. Choisissez le **protocole**:
   - **Android TV** (pour Android TV, Google TV, Bbox 4K, etc.)
   - **Générique** (pour autres appareils)

5. C'est bon! L'appareil apparaît dans la liste

### Appareils sauvegardés
- Vos appareils sont automatiquement **sauvegardés** sur votre téléphone
- Ils resteront disponibles même après fermeture de l'app
- Ils restent accessibles **sans connexion au serveur PC**

---

## 🎮 Utilisation

### Sélectionner un appareil
- **Cliquez** sur l'appareil dans la liste de gauche
- La télécommande s'ajuste au type d'appareil

### Envoyer une commande
- **Marche/Arrêt**: Bouton rouge en haut
- **Navigation**: Croix directionnelle
- **Volume**: Boutons +/-
- **Numérotation**: Clavier numérique
- **Lecture**: Boutons Play, Pause, etc.

### Voir l'historique
- À droite: liste des **dernières commandes envoyées**

---

## 🔌 Protocoles supportés

### ✅ Android TV / Google TV
- Ports: 6466, 6467
- Commandes: Power, Navigation, Volume, Numérotation
- Exemples: Bbox 4K, Sony Bravia, Samsung QLED

### ✅ Roku
- Port: 8060
- Commandes: Power, Navigation, Volume, Play/Pause
- Modèles: Roku TV, Streaming Stick, etc.

### ✅ Chromecast
- Port: 8008/8009
- Commandes: Power, Volume (basiques)

### ✅ Appareils Génériques (HTTP)
- Port: 8080 (configurable)
- Pour tout appareil acceptant des requêtes HTTP

---

## 🛠️ Personnalisation / Avancé

### Modifier le port par défaut
- Éditer `script.js` et chercher `port: 8080`
- Adapter aux ports de vos appareils

### Ajouter un nouveau protocole
1. Ajouter une fonction `sendXxxCommand()` dans `script.js`
2. Ajouter un cas dans `sendCommandToDevice()`
3. Ajouter le protocole au dialogue d'ajout

### Scènes pré-programmées
- Modifiez l'array `scenes` dans `script.js` pour créer vos propres scènes
- Ex: "Cinéma" → Allume TV + Audio + Baisse lumière

---

## 📡 Comment ça marche?

### Sans serveur Node.js:
```
iPhone → WiFi → Appareil (direct)
              → Port 6467, 8060, 8080, etc.
```

### Avant (avec serveur):
```
iPhone → WiFi → PC (serveur) → WiFi → Appareil
```

**Avantage:** Le PC n'a pas besoin d'être allumé!

---

## ⚠️ Limitations

❌ **Limitation réseau 192.168.x.x** - Doit être sur le même WiFi  
❌ **Pare-feu** - Les ports de l'appareil doivent être ouverts  
❌ **iOS limite les connexions non-HTTPS** - Peut nécessiter configuration SSL  

### Pour iOS/Safari avec HTTPS:
1. Générez un certificat SSL auto-signé
2. Hébergez via HTTPS sur votre réseau local
3. Les certificats auto-signés nécessiteront une acceptation manuelle

---

## 📦 Fichiers importants

- `script.js` - Logique principale (détection appareil, communication)
- `index.html` - Interface utilisateur
- `styles.css` - Style responsive
- `sw.js` - Service Worker (cache offline)
- `manifest.json` - Config PWA
- `backup_original/` - Version originale avec serveur Node

---

## 🆚 Comparaison: Avant vs Après

| Fonctionnalité | Avant (Serveur) | Après (Offline) |
|---|---|---|
| PC allumé requis | ✅ Oui | ❌ Non |
| Scan réseau auto | ✅ Oui | ❌ Manuel |
| Stockage appareils | ❌ Non | ✅ Oui |
| Fonctionne sur iPhone | ✅ Oui | ✅ Oui (mieux) |
| Complétude | 90% | 95% |

---

## 🐛 Dépannage

### L'app ne trouve pas l'appareil
1. Vérifiez que l'**IP est correcte** (Paramètres → Réseau)
2. Vérifiez que vous êtes sur le **même WiFi**
3. Vérifiez que l'**appareil est allumé**
4. Vérifiez les **pare-feu** (désactivez si test)

### Les commandes ne marchent pas
1. Testez l'IP avec `https://<ip>:<port>/` dans Safari
2. Vérifiez le **protocole sélectionné**
3. Essayez de "tester la connexion" manuellement

### IndexedDB non disponible
- L'app fonctionnera quand même (stockage en mémoire)
- Fermez l'app = appareils oubliés
- Pour persistance: utilisez HTTPS et un vrai domaine

---

## 📞 Support / Contact

Pour améliorer l'app ou signaler un bug:
1. Éditer le fichier pertinent (`script.js`, `index.html`, etc.)
2. Tester sur votre iPhone
3. Documenter les changements

---

**Dernière mise à jour**: 29 Mars 2026

Profitez de votre télécommande sans PC allumé! 🎉
