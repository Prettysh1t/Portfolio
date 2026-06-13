/* ============================================================
   ANUJ SHARAD ROTKAR — Portfolio JavaScript
   ============================================================ */

"use strict";

/* ── Loader ── */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.style.overflow = "";
  }, 1900);
});
document.body.style.overflow = "hidden";

/* ── AOS Init ── */
document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
  });
});

/* ── Scroll Progress Bar ── */
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById("scroll-progress").style.width = progress + "%";
});

/* ── Navbar Scroll Effect ── */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ── Hamburger / Mobile Menu ── */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

// Close mobile menu on link click
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

/* ── Dark / Light Mode Toggle ── */
const themeToggle = document.getElementById("theme-toggle");
let isDark = true;

themeToggle.addEventListener("click", () => {
  isDark = !isDark;
  document.body.classList.toggle("light", !isDark);
  themeToggle.querySelector("i").className = isDark ? "fas fa-sun" : "fas fa-moon";
});

/* ── Typed.js — Custom Implementation ── */
const typedEl = document.getElementById("typed-text");
const phrases = [
  "Data Pipelines.",
  "IoT Systems.",
  "Smart Automation.",
  "Visual Dashboards.",
  "Embedded Firmware.",
  "Network Solutions.",
  "Design Systems.",
];

let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeTimeout;

function typeLoop() {
  const currentPhrase = phrases[phraseIdx];

  if (!isDeleting) {
    charIdx++;
    typedEl.textContent = currentPhrase.slice(0, charIdx);
    if (charIdx === currentPhrase.length) {
      isDeleting = true;
      typeTimeout = setTimeout(typeLoop, 2000);
      return;
    }
    typeTimeout = setTimeout(typeLoop, 80);
  } else {
    charIdx--;
    typedEl.textContent = currentPhrase.slice(0, charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeTimeout = setTimeout(typeLoop, 400);
      return;
    }
    typeTimeout = setTimeout(typeLoop, 45);
  }
}

// Start after loader
setTimeout(typeLoop, 2100);

/* ── Particle Canvas ── */
(function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animFrame;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 12000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        dx: (Math.random() - 0.5) * 0.35,
        dy: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(108,99,255,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(108,99,255,${p.opacity})`;
      ctx.fill();
    });
  }

  function update() {
    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
  }

  function loop() {
    drawParticles();
    update();
    animFrame = requestAnimationFrame(loop);
  }

  const resizeObserver = new ResizeObserver(() => {
    resize();
    createParticles();
  });
  resizeObserver.observe(canvas);

  resize();
  createParticles();
  loop();
})();

/* ── Animated Counters ── */
function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

// Trigger counters when about section enters view
const counterEls = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target, 10);
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
counterEls.forEach((el) => counterObserver.observe(el));

/* ── Skill Bar Animations ── */
const skillBars = document.querySelectorAll(".skill-bar-fill");
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;
        entry.target.style.width = width + "%";
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
skillBars.forEach((bar) => barObserver.observe(bar));

/* ── Project Filters ── */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Toggle active
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const cat = card.dataset.category;
      if (filter === "all" || cat === filter) {
        card.classList.remove("hidden");
        card.style.animation = "fadeIn 0.4s ease forwards";
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

/* ── Copy to Clipboard ── */
const copyItems = document.querySelectorAll(".contact-item[data-copy]");
const toast = document.getElementById("copy-toast");

function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

copyItems.forEach((item) => {
  const btn = item.querySelector(".copy-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const text = item.dataset.copy;
    navigator.clipboard
      .writeText(text)
      .then(showToast)
      .catch(() => {
        // Fallback for older browsers
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast();
      });
  });
});

/* ── Back to Top ── */
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ── Contact Form (mailto fallback) ── */
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please fill in all fields.";
    formStatus.className = "form-status error";
    return;
  }

  // Build mailto link
  const mailtoBody = `Hi Anuj,\n\nMy name is ${name}.\n\n${message}\n\nReach me at: ${email}`;
  const mailtoLink = `mailto:anujsharadrotkar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

  window.location.href = mailtoLink;

  formStatus.textContent = "✓ Opening your mail client...";
  formStatus.className = "form-status success";

  setTimeout(() => {
    contactForm.reset();
    formStatus.textContent = "";
    formStatus.className = "form-status";
  }, 3000);
});

/* ── Resume Download (placeholder — swap for real PDF) ── */
document.getElementById("download-resume").addEventListener("click", (e) => {
  // Point this to your actual resume PDF once hosted
  // e.g.: window.open("resume.pdf", "_blank");
  e.preventDefault();
  const toast = document.createElement("div");
  toast.textContent = "Resume PDF coming soon — drop me an email!";
  toast.style.cssText = `
    position:fixed; bottom:90px; left:50%; transform:translateX(-50%);
    background:var(--accent); color:#fff; padding:12px 24px;
    border-radius:10px; font-size:14px; z-index:9999;
    font-family:var(--font-mono, monospace);
    box-shadow:0 8px 24px rgba(108,99,255,0.4);
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
});

/* ── Smooth Active Nav Highlight on Scroll ── */
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => a.classList.remove("active"));
        const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (match) match.classList.add("active");
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => sectionObserver.observe(s));

/* ── Lazy load placeholder for images ── */
if ("IntersectionObserver" in window) {
  const lazyImages = document.querySelectorAll("img[data-src]");
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        imgObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach((img) => imgObserver.observe(img));
}

/* ── Subtle parallax on hero glows ── */
window.addEventListener("mousemove", (e) => {
  const glow1 = document.querySelector(".glow-1");
  const glow2 = document.querySelector(".glow-2");
  if (!glow1 || !glow2) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  glow1.style.transform = `translate(${x}px, ${y}px)`;
  glow2.style.transform = `translate(${-x}px, ${-y}px)`;
}, { passive: true });
