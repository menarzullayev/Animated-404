// ── Stars ─────────────────────────────────────────────────────────────────────
function initStars() {
    const el = document.getElementById('stars');
    const W  = window.innerWidth  * 1.6;
    const H  = window.innerHeight * 1.6;
    const shadows = [];
    for (let i = 0; i < 220; i++) {
        const x     = Math.floor(Math.random() * W);
        const y     = Math.floor(Math.random() * H);
        const big   = Math.random() > 0.88;
        const size  = big ? '1px' : '0px';
        const alpha = (0.25 + Math.random() * 0.75).toFixed(2);
        shadows.push(`${x}px ${y}px ${size} 1px rgba(255,255,255,${alpha})`);
    }
    el.style.boxShadow = shadows.join(',');
}

// ── Parallax ──────────────────────────────────────────────────────────────────
function initParallax() {
    const layers = document.querySelectorAll('[data-depth]');
    let tx = 0, ty = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', e => {
        tx = (e.clientX - window.innerWidth  / 2) / window.innerWidth;
        ty = (e.clientY - window.innerHeight / 2) / window.innerHeight;
    });

    function tick() {
        cx += (tx - cx) * 0.055;
        cy += (ty - cy) * 0.055;
        layers.forEach(el => {
            const d = parseFloat(el.dataset.depth) * 38;
            el.style.transform = `translate(${cx * d}px, ${cy * d}px)`;
        });
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

// ── Click particles ───────────────────────────────────────────────────────────
function initClickParticles() {
    const palette = ['#7c3aed', '#06b6d4', '#f43f5e', '#facc15', '#a78bfa', '#34d399'];

    document.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        const count = 20;
        for (let i = 0; i < count; i++) {
            const p    = document.createElement('span');
            p.className = 'particle';
            const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
            const dist  = 45 + Math.random() * 85;
            const size  = 3 + Math.random() * 5;
            const color = palette[Math.floor(Math.random() * palette.length)];
            p.style.cssText = [
                `left:${e.clientX}px`,
                `top:${e.clientY}px`,
                `--tx:${(Math.cos(angle) * dist).toFixed(1)}px`,
                `--ty:${(Math.sin(angle) * dist).toFixed(1)}px`,
                `width:${size.toFixed(1)}px`,
                `height:${size.toFixed(1)}px`,
                `background:${color}`,
                `animation-duration:${(0.5 + Math.random() * 0.4).toFixed(2)}s`,
            ].join(';');
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 900);
        }
    });
}

// ── Floating shapes ───────────────────────────────────────────────────────────
function initFloaters() {
    const container = document.getElementById('floaters');
    const colors    = [
        'rgba(124,58,237,0.35)',
        'rgba(6,182,212,0.28)',
        'rgba(244,63,94,0.22)',
        'rgba(250,204,21,0.18)',
    ];
    for (let i = 0; i < 28; i++) {
        const el    = document.createElement('div');
        el.className = 'floater';
        const size   = 3 + Math.random() * 13;
        const round  = Math.random() > 0.45;
        el.style.cssText = [
            `width:${size.toFixed(1)}px`,
            `height:${size.toFixed(1)}px`,
            `left:${(Math.random() * 100).toFixed(1)}%`,
            `top:${(Math.random() * 100).toFixed(1)}%`,
            `border-color:${colors[i % colors.length]}`,
            `border-radius:${round ? '50%' : '2px'}`,
            `animation-duration:${(11 + Math.random() * 22).toFixed(1)}s`,
            `animation-delay:${(Math.random() * -22).toFixed(1)}s`,
            `opacity:${(0.3 + Math.random() * 0.55).toFixed(2)}`,
        ].join(';');
        container.appendChild(el);
    }
}

// ── Init ──────────────────────────────────────────────────────────────────────
initStars();
initParallax();
initClickParticles();
initFloaters();
