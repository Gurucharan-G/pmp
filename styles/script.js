// Set year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle logic
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('cv-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    themeToggle.textContent = '☀️';
} else {
    document.documentElement.classList.remove('dark');
    themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('cv-theme', isDark ? 'dark' : 'light');
});

// Background motion
const blob1 = document.getElementById('blob1');
const blob2 = document.getElementById('blob2');
const blob3 = document.getElementById('blob3');
const fc1 = document.getElementById('fc1');
const fc2 = document.getElementById('fc2');
const fc3 = document.getElementById('fc3');

window.addEventListener('pointermove', (e) => {
    const w = window.innerWidth, h = window.innerHeight;
    const nx = (e.clientX / w) - 0.5;
    const ny = (e.clientY / h) - 0.5;

    blob1.style.transform = `translate3d(${(-nx * 20)}px, ${(-ny * 20)}px, 0)`;
    blob2.style.transform = `translate3d(${(nx * 18)}px, ${(ny * 18)}px, 0)`;
    blob3.style.transform = `translate3d(${(-nx * 12)}px, ${(ny * 10)}px, 0)`;
    fc1.style.transform = `translate3d(${(nx * 28)}px, ${(-ny * 14)}px, 0)`;
    fc2.style.transform = `translate3d(${(-nx * 22)}px, ${(ny * 10)}px, 0)`;
    fc3.style.transform = `translate3d(${(nx * 12)}px, ${(-ny * 8)}px, 0)`;
});

// Gentle idle animation for touch devices
let angle = 0;
function sway() {
    angle += 0.012;
    const s = Math.sin(angle);
    blob1.style.transform = `translate3d(${(s * 8)}px, ${(s * -10)}px, 0)`;
    blob2.style.transform = `translate3d(${(s * -6)}px, ${(s * 8)}px, 0)`;
    blob3.style.transform = `translate3d(${(s * 4)}px, ${(s * -6)}px, 0)`;
    fc1.style.transform = `translate3d(${(s * 10)}px, ${(s * -6)}px, 0)`;
    fc2.style.transform = `translate3d(${(s * -8)}px, ${(s * 5)}px, 0)`;
    fc3.style.transform = `translate3d(${(s * 6)}px, ${(s * -4)}px, 0)`;
    requestAnimationFrame(sway);
}
sway();

// Button links
document.getElementById('signupBtn').onclick = () => window.location.href = '/accounts/register';
document.getElementById('trendingBtn').onclick = () => window.location.href = '/posts';
document.getElementById('postBtn').onclick = () => alert('Open post creation modal (connect backend)');
