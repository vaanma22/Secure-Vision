"use strict";

const SITE_CONFIG = { whatsappNumber: '', contactEmail: 'securevision.contacto@gmail.com' };
const byId = id => document.getElementById(id);

if (window.AOS) AOS.init({ duration: 750, once: true, offset: 80, easing: 'ease-out-cubic' });
if (byId('year')) byId('year').textContent = new Date().getFullYear();

const themeToggle = byId('theme-toggle');
const themeIcon = byId('theme-icon');
const readTheme = () => { try { return localStorage.getItem('secure-vision-theme'); } catch (error) { return null; } };
const saveTheme = value => { try { localStorage.setItem('secure-vision-theme', value); } catch (error) {} };
const setTheme = dark => { document.body.classList.toggle('dark-mode', dark); if (themeIcon) themeIcon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'; if (themeToggle) themeToggle.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro'); saveTheme(dark ? 'dark' : 'light'); };
const savedTheme = readTheme();
if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) setTheme(true);
if (themeToggle) themeToggle.addEventListener('click', () => setTheme(!document.body.classList.contains('dark-mode')));

const menuButton = byId('menu-button');
const mobileMenu = byId('mobile-menu');
if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); menuButton.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú'); menuButton.innerHTML = open ? '<i class="fa-solid fa-bars" aria-hidden="true"></i>' : '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'; mobileMenu.classList.toggle('hidden', open); });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mobileMenu.classList.add('hidden'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>'; }));
}

const hero = byId('inicio');
let parallaxTicking = false;
window.addEventListener('scroll', () => { const navbar = byId('navbar'); if (navbar) navbar.classList.toggle('bg-navy/95', window.scrollY > 30); if (hero && !parallaxTicking) { window.requestAnimationFrame(() => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) hero.style.setProperty('--parallax-y', `${50 + Math.min(window.scrollY * .035, 12)}%`); parallaxTicking = false; }); parallaxTicking = true; } }, { passive: true });

const typingTarget = byId('typing-text');
if (typingTarget && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const typingWords = ['cada segundo.', 'sin preocupaciones.', 'con total confianza.']; let typingWord = 0;
  const typeWord = () => { const word = typingWords[typingWord % typingWords.length]; typingTarget.textContent = ''; let char = 0; const erase = () => { typingTarget.textContent = word.slice(0, --char); if (char > 0) return window.setTimeout(erase, 42); typingWord++; window.setTimeout(typeWord, 350); }; const write = () => { typingTarget.textContent = word.slice(0, char++); if (char <= word.length) return window.setTimeout(write, 78); window.setTimeout(erase, 2200); }; write(); };
  window.setTimeout(typeWord, 1200);
}

const whatsapp = byId('whatsapp-float');
if (whatsapp) {
  if (SITE_CONFIG.whatsappNumber) {
    whatsapp.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hola, quiero información sobre Secure Vision.')}`;
  } else {
    whatsapp.hidden = true;
  }
}

document.querySelectorAll('a[href^="https://wa.me/"]:not(#whatsapp-float)').forEach(link => {
  if (SITE_CONFIG.whatsappNumber) {
    link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  } else {
    link.hidden = true;
  }
});

const selectedPackage = new URLSearchParams(window.location.search).get('paquete');
const messageField = byId('message');
if (selectedPackage && messageField) {
  messageField.value = `Me interesa recibir información sobre el paquete ${selectedPackage}.`;
}

const formNote = byId('form-note');
if (formNote) {
  formNote.textContent = SITE_CONFIG.whatsappNumber
    ? 'Se abrirá WhatsApp para enviar tu consulta.'
    : 'Se abrirá tu correo para enviar la consulta. Tus datos no se almacenan en esta página.';
}

const form = byId('contact-form');
if (form) form.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(event.currentTarget); const message = ['Hola, quiero solicitar información sobre Secure Vision.', `Nombre: ${data.get('name')}`, `Teléfono: ${data.get('phone')}`, `Servicio: ${data.get('service')}`, `Mensaje: ${data.get('message')}`].join('\n'); if (SITE_CONFIG.whatsappNumber) window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer'); else window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('Consulta de servicio | Secure Vision')}&body=${encodeURIComponent(message)}`; });

document.querySelectorAll('.counter').forEach(counter => {
  const target = Number(counter.dataset.target);
  if (!Number.isFinite(target)) {
    return;
  }
  if (!('IntersectionObserver' in window)) {
    counter.textContent = `+${target}`;
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const tick = () => {
        current = Math.min(current + step, target);
        counter.textContent = `+${current}`;
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
      observer.disconnect();
    });
  }, { threshold: .6 });
  observer.observe(counter);
});
