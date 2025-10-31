// content_script.js
if (!btn) return;
btn.classList.toggle('enabled', this.enabled);
btn.textContent = this.enabled ? 'Shuffle: ON' : 'Shuffle: OFF';
},


attachEndListener() {
if (this.listenerAdded) return;
const player = document.querySelector('video');
if (!player) {
// wait for video element
waitFor('video', 7000).then(() => this.attachEndListener()).catch(() => {});
return;
}
player.addEventListener('ended', () => this.onVideoEnded());
this.listenerAdded = true;
},


onVideoEnded() {
if (!this.enabled) return;
this.refreshPlaylist();
// If we have a playlist, pick a random video and navigate
if (this.videoIds && this.videoIds.length > 0) {
const current = getCurrentVideoId();
const idx = pickRandomIndex(this.videoIds, current);
if (idx >= 0) {
const vid = this.videoIds[idx];
const list = getListId();
// Build watch URL. Keeping list param if present helps YouTube show playlist context.
const url = list ? `https://www.youtube.com/watch?v=${vid}&list=${list}&index=${idx}` : `https://www.youtube.com/watch?v=${vid}`;
// Use replace to avoid huge history
location.href = url;
}
} else {
// No playlist parsed — fallback: pick a random suggested video from sidebar
const suggestions = Array.from(document.querySelectorAll('ytd-compact-video-renderer a#thumbnail')).map(a => {
const m = (a.href || a.getAttribute('href') || '').match(/[?&]v=([\w-]{11})/);
return m ? m[1] : null;
}).filter(Boolean);
if (suggestions.length) {
const vid = suggestions[Math.floor(Math.random() * suggestions.length)];
location.href = `https://www.youtube.com/watch?v=${vid}`;
}
}
}
};


// Helper: get current video id from url
function getCurrentVideoId() {
const m = location.search.match(/[?&]v=([\w-]{11})/);
return m ? m[1] : null;
}


// Kickoff
try {
ShuffleManager.init();
} catch (e) {
console.error('ShuffleManager init failed', e);
}
})();