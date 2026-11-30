'use strict';

const navToggle = document.querySelector('[data-nav-toggle]');
const navigation = document.getElementById('site-navigation');
navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') !== 'true';
    navToggle.setAttribute('aria-expanded', String(expanded));
    navToggle.setAttribute('aria-label', expanded ? '關閉導覽選單' : '開啟導覽選單');
    navigation?.classList.toggle('is-open', expanded);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') {
        navigation?.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', '開啟導覽選單');
        navToggle.focus();
    }
});

const entryForm = document.getElementById('trade-entry');
const sideSelect = entryForm?.querySelector('select[name="side"]');
const shortcuts = document.querySelectorAll('[data-trade-side]');
function reflectTradeSide() {
    shortcuts.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tradeSide === sideSelect?.value)));
}
shortcuts.forEach(button => button.addEventListener('click', () => {
    if (!sideSelect) return;
    sideSelect.value = button.dataset.tradeSide;
    sideSelect.dispatchEvent(new Event('change', { bubbles: true }));
    entryForm.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    sideSelect.focus({ preventScroll: true });
}));
sideSelect?.addEventListener('change', reflectTradeSide);
reflectTradeSide();
