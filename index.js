// CSS for 100% full-screen video mode
const style = document.createElement('style');
style.textContent = `
body.tv-fullscreen video {
position: fixed !important;
top: 0 !important;
left: 0 !important;
width: 100vw !important;
height: 100vh !important;
z-index: 999999 !important;
background: #000 !important;
object-fit: contain !important;
}
`;
document.head.appendChild(style);

// Auto-click "Try anyway" on subscription popups & reset fullscreen when leaving player
setInterval(() => {
document.querySelectorAll('button').forEach(btn => {
if (btn.textContent && btn.textContent.trim() === 'Try anyway') {
btn.click();
}
});

const video = document.querySelector('video');
if (!video && document.body.classList.contains('tv-fullscreen')) {
document.body.classList.remove('tv-fullscreen');
}
}, 400);

// Remote button controls
window.addEventListener('keydown', (e) => {
const video = document.querySelector('video');

// Up Arrow (38) toggles 100% Full Screen without pausing the video
if (video && e.keyCode === 38) {
document.body.classList.toggle('tv-fullscreen');
e.preventDefault();
e.stopPropagation();
}

// Back button (10009): exits Full Screen first, or goes back to channel grid
if (e.keyCode === 10009 || e.key === 'Escape' || e.key === 'Backspace') {
if (document.body.classList.contains('tv-fullscreen')) {
document.body.classList.remove('tv-fullscreen');
e.preventDefault();
e.stopPropagation();
} else if (window.location.pathname !== '/') {
window.history.back();
e.preventDefault();
}
}
}, true);
