"use strict";

// Set these values before publishing. WhatsApp must include country code, digits only.
const SITE_CONFIG = {
  whatsappNumber: "",
  facebookUrl: "",
  contactEmail: "securevision.contacto@gmail.com"
};

const menuButton = document.querySelector("#menu-button");
const mobileMenu = document.querySelector("#mobile-menu");
const contactForm = document.querySelector("#contact-form");
const serviceField = document.querySelector("#service");
const messageField = document.querySelector("#message");

// Add a lightweight, shared motion system to every page.
const siteHeader = document.querySelector(".site-header");
const revealTargets = document.querySelectorAll("main section, main article, main form, main figure");

if (siteHeader) {
  const progress = document.createElement("span");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  siteHeader.appendChild(progress);
}

revealTargets.forEach((element, index) => {
  element.classList.add("reveal-on-scroll");
  element.style.transitionDelay = `${Math.min(index % 5, 4) * 55}ms`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const updateHeader = () => {
  if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 24);
  const progress = document.querySelector(".scroll-progress");
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = `scaleX(${pageHeight > 0 ? window.scrollY / pageHeight : 0})`;
};
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const selectedPackage = new URLSearchParams(window.location.search).get("paquete");
if (selectedPackage && messageField) {
  messageField.value = `Me interesa recibir información sobre el paquete ${selectedPackage}.`;
}

function closeMobileMenu() {
  if (!menuButton || !mobileMenu) return;

  mobileMenu.classList.add("hidden");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
  menuButton.innerHTML = '<i class="fa-solid fa-bars text-lg" aria-hidden="true"></i>';
}

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    menuButton.innerHTML = isExpanded
      ? '<i class="fa-solid fa-bars text-lg" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-xmark text-lg" aria-hidden="true"></i>';
    mobileMenu.classList.toggle("hidden", isExpanded);
    document.body.classList.toggle("menu-open", !isExpanded);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  if (SITE_CONFIG.whatsappNumber) {
    link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
});

document.querySelectorAll("[data-whatsapp-floating]").forEach((link) => {
  if (SITE_CONFIG.whatsappNumber) {
    link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent("Hola, quiero información sobre Secure Vision.")}`;
  }
});

const facebookLink = document.querySelector("[data-facebook-link]");
if (facebookLink && SITE_CONFIG.facebookUrl) {
  facebookLink.href = SITE_CONFIG.facebookUrl;
  facebookLink.target = "_blank";
  facebookLink.rel = "noopener noreferrer";
} else if (facebookLink) {
  facebookLink.hidden = true;
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const message = [
      "Hola, quiero solicitar información sobre Secure Vision.",
      `Nombre: ${formData.get("name")}`,
      `Teléfono: ${formData.get("phone")}`,
      ...(serviceField ? [`Servicio: ${formData.get("service")}`] : []),
      `Mensaje: ${formData.get("message")}`
    ].join("\n");
    if (SITE_CONFIG.whatsappNumber) {
      const baseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
      window.open(`${baseUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      return;
    }

    const subject = encodeURIComponent("Consulta de servicio | Secure Vision");
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${encodeURIComponent(message)}`;
  });
}
