/*
 * Follex Web Solutions — site interactions
 * Before launch, set CONTACT_EMAIL to an email address you control.
 */
const CONTACT_EMAIL = "YOUR_EMAIL_ADDRESS_HERE";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    }));
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const feedback = form.querySelector(".form-feedback");
      if (!form.reportValidity()) return;
      if (!CONTACT_EMAIL || CONTACT_EMAIL === "YOUR_EMAIL_ADDRESS_HERE") {
        feedback.textContent = "Before this form can prepare an email, update CONTACT_EMAIL in script.js with your business email address.";
        feedback.classList.add("is-error");
        return;
      }
      const data = new FormData(form);
      const subject = `Project enquiry — ${data.get("service")}`;
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Service: ${data.get("service")}`,
        `Budget: ${data.get("budget") || "Not specified"}`,
        `Timeline: ${data.get("timeline") || "Not specified"}`,
        "",
        "Project details:",
        data.get("message")
      ].join("\n");
      feedback.textContent = "Opening your email application with the enquiry details…";
      feedback.classList.remove("is-error");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
});
