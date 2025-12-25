/**
 * Pure Minimal Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    initEntrance();
});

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
