
// 1. Auto-click "Try anyway" on subscription popups & auto-start playback
setInterval(() => {
document.querySelectorAll('button').forEach(btn => {
if (btn.textContent && btn.textContent.trim() === 'Try anyway') {
btn.click();
}
});

// Auto-start video immediately when channel opens
const video = document.querySelector('video');
if (video && video.paused && !video.dataset.autoStarted) {
video.dataset.autoStarted = 'true';
video.play().catch(() => {});
}
}, 400);

// 2. Custom Samsung TV Remote Controls (Directional arrows ▲▼◄► stay completely free!)
window.addEventListener('keydown', (e) => {
const video = document.querySelector('video');

// Play/Pause button (10252 / 415 / 19) toggles Full Screen without pausing playback
if (video && (e.keyCode === 10252 || e.keyCode === 415 || e.keyCode === 19)) {
if (video.paused) video.play().catch(() => {});

const fsBtn = document.querySelector(
'button[data-plyr="fullscreen"], .vjs-fullscreen-control, button[aria-label*="Fullscreen" i], button[title*="Fullscreen" i]'
);
if (fsBtn) {
fsBtn.click();
} else if (document.fullscreenElement) {
document.exitFullscreen().catch(() => {});
} else if (video.parentElement && video.parentElement.requestFullscreen) {
video.parentElement.requestFullscreen().catch(() => {});
}
e.preventDefault();
e.stopPropagation();
}

// Back button (10009): exits Full Screen first, or goes back to channel grid
if (e.keyCode === 10009 || e.key === 'Escape' || e.key === 'Backspace') {
if (document.fullscreenElement) {
document.exitFullscreen().catch(() => {});
e.preventDefault();
e.stopPropagation();
} else if (window.location.pathname !== '/') {
window.history.back();
e.preventDefault();
}
}
}, true);
