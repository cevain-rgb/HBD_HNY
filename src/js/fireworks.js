const canvas = document.querySelector('#fireworks');
const context = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const colors = ['#ff4d8d', '#ffd166', '#67e8f9', '#b794f6', '#9cff6e'];
const particles = [];
let width = 0;
let height = 0;
let nextBurst = 0;
let animationStarted = false;

function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createBurst() {
    const x = width * (0.12 + Math.random() * 0.76);
    const y = height * (0.12 + Math.random() * 0.48);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const count = 42 + Math.floor(Math.random() * 20);

    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1 + Math.random() * 3;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color,
            size: 1 + Math.random() * 1.5
        });
    }

}

function animate(timestamp) {
    context.clearRect(0, 0, width, height);

    if (timestamp >= nextBurst) {
        createBurst();
        nextBurst = timestamp + 1200 + Math.random() * 800;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.025;
        particle.alpha -= 0.009;

        if (particle.alpha <= 0) {
            particles.splice(i, 1);
            continue;
        }

        context.globalAlpha = particle.alpha;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
    }

    context.globalAlpha = 1;
    window.requestAnimationFrame(animate);
}

function startFireworks() {
    if (reducedMotion.matches || animationStarted) return;

    animationStarted = true;
    document.querySelector('#year').classList.add('zooming');
    createBurst();
    nextBurst = performance.now() + 1200 + Math.random() * 800;
    window.requestAnimationFrame(animate);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
window.addEventListener('fireworks:start', startFireworks);
