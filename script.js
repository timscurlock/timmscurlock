/**
 * Pure Minimal Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initEntrance();
});

function initTheme() {
    const html = document.documentElement;
    const btns = document.querySelectorAll('.switcher-btn');
    const savedTheme = localStorage.getItem('theme') || 'ink';

    html.setAttribute('data-theme', savedTheme);

    btns.forEach(btn => {
        if (btn.dataset.mode === savedTheme) btn.classList.add('active');

        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            html.setAttribute('data-theme', mode);
            localStorage.setItem('theme', mode);

            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function initEntrance() {
    const items = [
        { sel: '.narrative-title', d: 200 },
        { sel: '.narrative-tagline', d: 400 },
        { sel: '.narrative-body', d: 600 },
        { sel: '.social-links', d: 800 }
    ];

    items.forEach(item => {
        const el = document.querySelector(item.sel);
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(12px)';
            el.style.transition = 'opacity 1.5s ease-out, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)';
        }
    });

    window.addEventListener('load', () => {
        items.forEach(item => {
            setTimeout(() => {
                const el = document.querySelector(item.sel);
                if (el) {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }
            }, item.d);
        });
    });
}
