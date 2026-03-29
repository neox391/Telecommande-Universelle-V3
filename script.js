// 🎯 DÉTECTION DU TYPE D'APPAREIL
function detectDeviceType() {
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipod/.test(ua)) return 'iPhone';
  if (/ipad/.test(ua)) return 'iPad';
  if (/android/.test(ua)) return 'Android';
  if (/windows|linux|mac/.test(ua)) return 'Desktop';
  return 'Unknown';
}

const DEVICE_TYPE = detectDeviceType();
const DB_NAME = 'TelecommandeDB';
const DB_VERSION = 1;

// 💾 GESTION DE LA BASE DE DONNÉES (IndexedDB)
let db = null;

async function initDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };
    
    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      if (!database.objectStoreNames.contains('devices')) {
        database.createObjectStore('devices', { keyPath: 'id' });
      }
    };
  });
}

async function saveDevicesToDB(devices) {
  if (!db) return;
  const tx = db.transaction(['devices'], 'readwrite');
  const store = tx.objectStore('devices');
  await store.clear();
  devices.forEach(device => store.add(device));
}

async function loadDevicesFromDB() {
  if (!db) return [];
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['devices'], 'readonly');
    const store = tx.objectStore('devices');
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const fallbackDevices = [
  {
    id: "tv",
    name: "Salon TV",
    type: "Television",
    meta: "Samsung Neo QLED",
    status: "Allumee",
    ip: null,
    protocol: "androidtv",
    paired: false,
  },
  {
    id: "audio",
    name: "Barre de son",
    type: "Audio",
    meta: "Dolby Atmos",
    status: "En veille",
    ip: null,
    protocol: "generic",
    paired: false,
  },
  {
    id: "stream",
    name: "Streaming Box",
    type: "Streaming",
    meta: "4K UHD",
    status: "Connectee",
    ip: null,
    protocol: "generic",
    paired: false,
  },
  {
    id: "lights",
    name: "Lumieres",
    type: "Maison",
    meta: "Philips Hue",
    status: "Ambiance tamisee",
    ip: null,
    protocol: "generic",
    paired: false,
  },
];

const scenes = [
  {
    name: "Soiree cinema",
    description: "Allume TV + audio, baisse la lumiere, lance la page d'accueil.",
    actions: ["power", "mute-off", "home"],
  },
  {
    name: "Mode musique",
    description: "Active l'audio, augmente le volume et passe sur streaming.",
    actions: ["power", "volume-up", "volume-up", "source-stream"],
  },
  {
    name: "Nuit",
    description: "Eteint les appareils medias et coupe les lumieres principales.",
    actions: ["mute", "power", "lights-off"],
  },
];

const actionLabels = {
  power: "Marche / Arret",
  mute: "Muet",
  "mute-off": "Sortie du mode muet",
  home: "Accueil",
  up: "Navigation haut",
  down: "Navigation bas",
  left: "Navigation gauche",
  right: "Navigation droite",
  ok: "Validation",
  "volume-up": "Volume +",
  "volume-down": "Volume -",
  "channel-up": "Chaine +",
  "channel-down": "Chaine -",
  previous: "Piste precedente",
  "play-pause": "Lecture / Pause",
  next: "Piste suivante",
  rewind: "Retour rapide",
  record: "Enregistrement",
  forward: "Avance rapide",
  "lights-off": "Lumieres eteintes",
  "source-stream": "Source streaming",
};

let state = {
  devices: [...fallbackDevices],
  activeDeviceId: fallbackDevices[0].id,
  history: [],
  deviceType: DEVICE_TYPE,
};

const deviceGrid = document.querySelector("#deviceGrid");
const sceneList = document.querySelector("#sceneList");
const historyList = document.querySelector("#historyList");
const activeDeviceName = document.querySelector("#activeDeviceName");
const activeDeviceStatus = document.querySelector("#activeDeviceStatus");
const connectionState = document.querySelector("#connectionState");
const networkSummary = document.querySelector("#networkSummary");
const launchHint = document.querySelector("#launchHint");
const clearHistoryButton = document.querySelector("#clearHistory");
const installButton = document.querySelector("#installButton");
const scanButton = document.querySelector("#scanButton");
const pairingPanel = document.querySelector("#pairingPanel");
const pairingState = document.querySelector("#pairingState");
const pairingHelp = document.querySelector("#pairingHelp");
const pairingHint = document.querySelector("#pairingHint");
const pairingStartButton = document.querySelector("#pairingStartButton");
const pairingCodeInput = document.querySelector("#pairingCodeInput");
const pairingSubmitButton = document.querySelector("#pairingSubmitButton");
const deviceCardTemplate = document.querySelector("#deviceCardTemplate");
const sceneButtonTemplate = document.querySelector("#sceneButtonTemplate");
let deferredInstallPrompt = null;

function updateWelcomeMessage() {
  if (DEVICE_TYPE === 'iPhone' || DEVICE_TYPE === 'iPad') {
    launchHint.hidden = true;
    networkSummary.textContent = `📱 App iPhone/iPad - Fonctionne sans PC allumé! Ajoutez vos appareils manuellement pour les contrôler via WiFi.`;
  } else if (DEVICE_TYPE === 'Android') {
    networkSummary.textContent = `📱 App Android - Ajoutez vos appareils manuellement ou lancez un scan du réseau.`;
  } else {
    networkSummary.textContent = `🖥️ Mode Desktop - Vous pouvez ajouter et gérer vos appareils localement.`;
  }
  connectionState.textContent = `${DEVICE_TYPE} - Prêt`;
}

function getActiveDevice() {
  return (
    state.devices.find((device) => device.id === state.activeDeviceId) ??
    state.devices[0]
  );
}

function renderDevices() {
  deviceGrid.innerHTML = "";

  for (const device of state.devices) {
    const fragment = deviceCardTemplate.content.cloneNode(true);
    const button = fragment.querySelector(".device-card");

    button.classList.toggle("active", device.id === state.activeDeviceId);
    button.dataset.deviceId = device.id;
    fragment.querySelector(".device-type").textContent = device.type;
    fragment.querySelector(".device-name").textContent = device.name;
    
    let metaText = `${device.meta}`;
    if (device.ip) metaText += ` · ${device.ip}`;
    if (device.protocol && device.protocol !== 'generic') metaText += ` · ${device.protocol}`;
    
    fragment.querySelector(".device-meta").textContent = metaText;

    deviceGrid.appendChild(fragment);
  }
}

function renderScenes() {
  sceneList.innerHTML = "";

  for (const scene of scenes) {
    const fragment = sceneButtonTemplate.content.cloneNode(true);
    const button = fragment.querySelector(".scene-button");

    fragment.querySelector(".scene-name").textContent = scene.name;
    fragment.querySelector(".scene-description").textContent = scene.description;
    button.dataset.sceneName = scene.name;

    button.addEventListener("click", () => {
      runScene(scene);
    });

    sceneList.appendChild(fragment);
  }
}

function renderNumberPad() {
  const numberPad = document.querySelector("#numberPad");
  const values = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

  values.forEach((value) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = `key-${value}`;
    button.textContent = value;
    numberPad.appendChild(button);
  });
}

function renderActiveDevice() {
  const activeDevice = getActiveDevice();
  activeDeviceName.textContent = activeDevice.name;
  activeDeviceStatus.textContent = activeDevice.status;
  renderPairingPanel();
}

function renderHistory() {
  historyList.innerHTML = "";

  if (state.history.length === 0) {
    const item = document.createElement("li");
    item.innerHTML = "<strong>Aucune action</strong><span class='history-meta'>Les commandes effectuees apparaissent ici.</span>";
    historyList.appendChild(item);
    return;
  }

  state.history.forEach((entry) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${entry.label}</strong><span class="history-meta">${entry.device} · ${entry.time}</span>`;
    historyList.appendChild(item);
  });
}

function addHistory(actionKey, triggerLabel = null, deviceOverride = null) {
  const activeDevice = getActiveDevice();
  const timestamp = new Date().toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const label = triggerLabel
    ? `${triggerLabel} · ${actionLabels[actionKey] ?? actionKey}`
    : actionLabels[actionKey] ?? `Commande ${actionKey}`;

  state.history.unshift({
    label,
    device: deviceOverride ?? activeDevice.name,
    time: timestamp,
  });

  state.history = state.history.slice(0, 8);
  connectionState.textContent = `Commande envoyee a ${activeDevice.name}`;
  renderHistory();
}

async function sendCommand(actionKey, device = getActiveDevice(), source = null) {
  const success = await sendCommandToDevice(device, actionKey);
  
  if (success) {
    addHistory(actionKey, source, device.name);
    connectionState.textContent = `✅ Commande envoyée à ${device.name}`;
  } else {
    addHistory(actionKey, source ? `${source} (essai)` : 'essai', device.name);
    connectionState.textContent = `⚠️ ${device.name} peut ne pas répondre`;
  }
}

// 📡 COMMUNICATION DIRECTE AVEC LES APPAREILS
async function sendCommandToDevice(device, action) {
  if (!device.ip) {
    connectionState.textContent = `❌ ${device.name}: IP manquante`;
    return false;
  }

  try {
    if (device.protocol === 'androidtv' || device.protocol === 'chromecast') {
      return await sendAndroidTVCommand(device, action);
    } else if (device.protocol === 'roku') {
      return await sendRokuCommand(device, action);
    } else {
      return await sendGenericCommand(device, action);
    }
  } catch (error) {
    connectionState.textContent = `⚠️ ${device.name}: ${error.message}`;
    return false;
  }
}

async function sendAndroidTVCommand(device, action) {
  const keyMap = {
    power: 26,
    mute: 91,
    home: 3,
    up: 19,
    down: 20,
    left: 21,
    right: 22,
    ok: 23,
    "volume-up": 24,
    "volume-down": 25,
    "channel-up": 166,
    "channel-down": 167,
    previous: 88,
    "play-pause": 85,
    next: 87,
    rewind: 89,
    record: 130,
    forward: 90,
  };

  // Code numérique
  if (action.startsWith('key-')) {
    const digit = action.slice(4);
    if (/^[0-9]/.test(digit)) {
      const keyCode = 7 + parseInt(digit);
      return await makeRequest(`http://${device.ip}:6467/remote/key/${keyCode}`);
    }
    if (digit === '#') return await makeRequest(`http://${device.ip}:6467/remote/key/237`);
    if (digit === '*') return await makeRequest(`http://${device.ip}:6467/remote/key/236`);
  }

  const keyCode = keyMap[action];
  if (keyCode) {
    return await makeRequest(`http://${device.ip}:6467/remote/key/${keyCode}`);
  }
  
  return false;
}

async function sendRokuCommand(device, action) {
  const rokuActions = {
    home: 'Home',
    up: 'Up',
    down: 'Down',
    left: 'Left',
    right: 'Right',
    ok: 'Select',
    rewind: 'Rev',
    forward: 'Fwd',
    previous: 'InstantReplay',
    'play-pause': 'Play',
    mute: 'VolumeMute',
    'volume-up': 'VolumeUp',
    'volume-down': 'VolumeDown',
    'channel-up': 'ChannelUp',
    'channel-down': 'ChannelDown',
    power: 'Power',
  };

  const rokuKey = rokuActions[action];
  if (rokuKey) {
    return await makeRequest(`http://${device.ip}:8060/keypress/${rokuKey}`);
  }
  return false;
}

async function sendGenericCommand(device, action) {
  // Pour les appareils HTTP génériques
  try {
    const response = await fetch(`http://${device.ip}:8080/command/${action}`, {
      method: 'GET',
      mode: 'no-cors',
    });
    return true;
  } catch {
    return false;
  }
}

async function makeRequest(url, method = 'POST', timeout = 3000) {
  return Promise.race([
    fetch(url, { method, mode: 'no-cors' }).then(() => true).catch(() => false),
    new Promise(resolve => setTimeout(() => resolve(false), timeout))
  ]);
}

function renderPairingPanel() {
  const activeDevice = getActiveDevice();
  const supportsPairing = activeDevice.protocol === "androidtv" || activeDevice.protocol === "chromecast";

  pairingPanel.hidden = !supportsPairing;
  if (!supportsPairing) {
    return;
  }

  if (activeDevice.paired) {
    pairingState.textContent = "✅ Pairee";
    pairingHelp.textContent = "Cette TV est configurée. Vous pouvez envoyer des commandes.";
  } else {
    pairingState.textContent = "🔐 Non pairee";
    pairingHelp.textContent = "Pour Android TV, entrez l'IP et essayez de vous connecter.";
  }
}

async function runScene(scene) {
  const activeDevice = getActiveDevice();

  for (const action of scene.actions) {
    await sendCommand(action, activeDevice, scene.name);
  }
}

async function runScene(scene) {
  const activeDevice = getActiveDevice();

  for (const action of scene.actions) {
    await sendCommand(action, activeDevice, scene.name);
    await new Promise(r => setTimeout(r, 200));
  }
}

// 🎯 AJOUT MANUEL D'APPAREIL
function showAddDeviceDialog() {
  const ip = prompt("📍 Entrez l'IP de l'appareil (ex: 192.168.1.50):");
  if (!ip) return;

  const name = prompt("📛 Nom de l'appareil (ex: Ma TV):");
  if (!name) return;

  const dialog = confirm(`Choisir le protocole:\nOK = Android TV\nAnnuler = Générique`);
  const protocol = dialog ? 'androidtv' : 'generic';

  const newDevice = {
    id: `manual-${Date.now()}`,
    name,
    type: "Appareil IP",
    meta: ip,
    status: "En ligne",
    ip,
    protocol,
    paired: false,
  };

  state.devices.push(newDevice);
  saveDevicesToDB(state.devices);
  renderDevices();
  connectionState.textContent = `✅ ${name} ajouté`;
}

function handleDeviceSelection(event) {
  const target = event.target.closest("[data-device-id]");
  if (!target) {
    return;
  }

  state.activeDeviceId = target.dataset.deviceId;
  renderDevices();
  renderActiveDevice();
  connectionState.textContent = `${getActiveDevice().name} sélectionné`;
}

function handleCommand(event) {
  const target = event.target.closest("[data-action]");
  if (!target) {
    return;
  }

  sendCommand(target.dataset.action);
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
      try {
        const registration = await navigator.serviceWorker.register("sw.js");
        await registration.update();
      } catch (error) {
        console.log("Service Worker non disponible");
      }
    });
  }
}

function createAddDeviceButton() {
  const btn = document.createElement('button');
  btn.className = 'install-button';
  btn.textContent = '➕ Ajouter';
  btn.style.marginLeft = '12px';
  btn.addEventListener('click', showAddDeviceDialog);
  document.querySelector('.hero-actions').appendChild(btn);
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    return;
  }

  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

clearHistoryButton.addEventListener("click", () => {
  state.history = [];
  connectionState.textContent = "Historique effacé";
  renderHistory();
});

scanButton.addEventListener("click", showAddDeviceDialog);
pairingStartButton.addEventListener("click", renderPairingPanel);
pairingSubmitButton.addEventListener("click", renderPairingPanel);
deviceGrid.addEventListener("click", handleDeviceSelection);
document.body.addEventListener("click", handleCommand);

// 🚀 INITIALISATION
async function init() {
  try {
    await initDatabase();
    const savedDevices = await loadDevicesFromDB();
    
    if (savedDevices.length > 0) {
      state.devices = savedDevices;
    } else {
      state.devices = [...fallbackDevices];
      await saveDevicesToDB(state.devices);
    }
  } catch (error) {
    console.log("IndexedDB non disponible, utilisation de la mémoire");
    state.devices = [...fallbackDevices];
  }

  updateWelcomeMessage();
  renderDevices();
  renderScenes();
  renderNumberPad();
  renderActiveDevice();
  renderHistory();
  createAddDeviceButton();
  registerServiceWorker();
}

init();
