"use strict";

document.body.classList.add("js");

setTimeout(() => {
  document.querySelectorAll(".reveal:not(.on)").forEach(el => el.classList.add("on"));
  document.querySelectorAll("[data-count]").forEach(el => {
    if (el.textContent === "0") el.textContent = el.dataset.count;
  });
}, 1500);

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

(() => {
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a").forEach(a => {
    const target = (a.getAttribute("href") || "").toLowerCase();
    if (target === here || (here === "" && target === "index.html")) {
      a.classList.add("active");
    }
  });
})();

const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("on"); revObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / 1300, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const cObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateCount(e.target); cObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach(el => cObs.observe(el));

document.querySelectorAll(".faq-list details").forEach(d => {
  d.addEventListener("toggle", () => {
    if (d.open) {
      document.querySelectorAll(".faq-list details[open]").forEach(o => { if (o !== d) o.open = false; });
    }
  });
});

const upsell = document.getElementById("upsellModal");
if (upsell) {
  document.querySelectorAll("[data-open-upsell]").forEach(b => {
    b.addEventListener("click", (e) => {
      e.preventDefault();
      upsell.classList.add("open");
    });
  });
  upsell.querySelectorAll("[data-close]").forEach(b =>
    b.addEventListener("click", () => upsell.classList.remove("open"))
  );
  upsell.addEventListener("click", (e) => {
    if (e.target === upsell) upsell.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") upsell.classList.remove("open");
  });
}

function confetti(x, y) {
  const colors = ["#7c5cff", "#ff7ac3", "#ffce3c", "#2dd4bf", "#ff8a4c", "#58c7f3"];
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("i");
    const size = 6 + Math.random() * 7;
    p.style.cssText = `
      position:fixed; z-index:999; pointer-events:none;
      left:${x}px; top:${y}px; width:${size}px; height:${size}px;
      background:${colors[i % colors.length]};
      border:2px solid #211a3d; border-radius:${Math.random() > .5 ? "50%" : "3px"};
    `;
    document.body.appendChild(p);
    const ang = Math.random() * Math.PI * 2;
    const vel = 60 + Math.random() * 130;
    const dx = Math.cos(ang) * vel;
    const dy = Math.sin(ang) * vel - 90;
    p.animate([
      { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
      { transform: `translate(${dx}px, ${dy + 160}px) rotate(${Math.random() * 500 - 250}deg)`, opacity: 0 }
    ], { duration: 850 + Math.random() * 450, easing: "cubic-bezier(.2,.6,.3,1)" })
      .onfinish = () => p.remove();
  }
}
document.querySelectorAll(".btn-primary, .btn-sun, .btn-wa").forEach(b => {
  b.addEventListener("click", (e) => confetti(e.clientX, e.clientY));
});
