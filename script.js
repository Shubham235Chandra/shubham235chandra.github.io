/* Shubham Chandra — portfolio interactions
   1. Constellation sky (hero + contact) — the astrophile signature
   2. Sticky nav state + mobile menu
   3. Scroll-triggered reveals
*/

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- constellation sky ---------- */

  function startSky(canvas, density) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let w = 0, h = 0;
    let pointer = { x: -9999, y: -9999 };
    const LINK_DIST = 130;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((w * h) / density);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.08,
        tw: Math.random() * Math.PI * 2
      }));
    }

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(196, 216, 240, 0.3)";
        ctx.fill();
      }
    }

    function frame(t) {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w; else if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h; else if (s.y > h) s.y = 0;

        const twinkle = 0.55 + 0.45 * Math.sin(t / 1600 + s.tw);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(196, 216, 240," + (0.35 * twinkle) + ")";
        ctx.fill();
      }

      // constellation lines only near the pointer — quiet by default
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dp > 170) continue;
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * (1 - dp / 170) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(79, 214, 255," + alpha + ")";
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }

    canvas.parentElement.addEventListener("pointermove", function (e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("pointerleave", function () {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    resize();

    if (reducedMotion) {
      drawStatic();
      window.addEventListener("resize", function () { resize(); drawStatic(); });
    } else {
      window.addEventListener("resize", resize);
      requestAnimationFrame(frame);
    }
  }

  startSky(document.getElementById("sky"), 11000);
  startSky(document.getElementById("sky2"), 16000);

  /* ---------- nav ---------- */

  const nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }, { passive: true });

  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  toggle.addEventListener("click", function () {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    menu.hidden = open;
    menu.classList.toggle("open", !open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
      menu.classList.remove("open");
    }
  });

  /* ---------- credentials carousel ---------- */

  const track = document.getElementById("credTrack");
  const prev = document.getElementById("credPrev");
  const next = document.getElementById("credNext");
  if (track && prev && next) {
    function step() {
      const card = track.querySelector(".cred");
      return card ? card.getBoundingClientRect().width + 19 : 320;
    }
    function updateButtons() {
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    }
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    updateButtons();
  }

  /* ---------- scroll reveals ---------- */

  const revealTargets = document.querySelectorAll(
    ".section-inner > *, .principle, .pillar, .build-card, .project, .cred"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("visible"); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  }
})();
