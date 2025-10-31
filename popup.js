// popup.js
const STORAGE_KEY = 'yt_shuffle_enabled';
const status = document.getElementById('status');
const btn = document.getElementById('toggle');


async function refresh() {
const result = await chrome.storage.local.get(STORAGE_KEY);
const enabled = Boolean(result[STORAGE_KEY]);
status.textContent = enabled ? 'ON' : 'OFF';
btn.textContent = enabled ? 'Disable' : 'Enable';
}


btn.addEventListener('click', async () => {
const result = await chrome.storage.local.get(STORAGE_KEY);
const enabled = Boolean(result[STORAGE_KEY]);
await chrome.storage.local.set({ [STORAGE_KEY]: !enabled });
refresh();
});


refresh();