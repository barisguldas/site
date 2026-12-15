(() => {
  "use strict";

  // E-posta altında çıkan "Kopyala" butonu işlevi
  const copyBtn = document.querySelector(".email-copy-btn");
  const emailMenu = document.querySelector(".email-hover-menu");
  if (copyBtn instanceof HTMLButtonElement) {
    let resetTimer = 0;
    const labelEl = copyBtn.querySelector(".copy-btn-text");

    const copyToClipboard = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      // Yerel dosya (file://) açılışları için yedek kopyalama yöntemi
      const tempInput = document.createElement("textarea");
      tempInput.value = text;
      tempInput.setAttribute("readonly", "");
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
    };

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      if (!email) return;

      try {
        await copyToClipboard(email);
        copyBtn.classList.add("is-copied");
        emailMenu?.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "Kopyalandı";

        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          emailMenu?.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = "Kopyala";
        }, 1800);
      } catch {
        // Kopyalama başarısız olursa sessizce geç
      }
    });
  }

  // Koyu Aurora Dalgaları & İnce Işık Parçacıkları (İmleç takibi olmadan doğal akış)
  const canvas = document.getElementById("aurora-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let lastTimestamp = 0;
  let elapsed = 0;

  // Üç katmanlı aurora ışık şeridi tanımı
  const ribbons = [
    {
      yRatio: 0.34,
      amplitude: 58,
      thickness: 230,
      speed: 0.00042,
      freq1: 0.0022,
      freq2: 0.0041,
      phase: 0.4,
      colorInner: "rgba(52, 211, 153, 0.16)", // Zümrüt / Turkuaz
      colorMid: "rgba(6, 182, 212, 0.09)",
    },
    {
      yRatio: 0.52,
      amplitude: 68,
      thickness: 270,
      speed: 0.00034,
      freq1: 0.0018,
      freq2: 0.0035,
      phase: 2.1,
      colorInner: "rgba(99, 102, 241, 0.19)", // İndigo / Mor
      colorMid: "rgba(139, 92, 246, 0.1)",
    },
    {
      yRatio: 0.66,
      amplitude: 52,
      thickness: 220,
      speed: 0.00048,
      freq1: 0.0025,
      freq2: 0.0038,
      phase: 4.2,
      colorInner: "rgba(236, 72, 153, 0.12)", // Pembe / Mavi geçişi
      colorMid: "rgba(59, 130, 246, 0.08)",
    },
  ];

  // Yavaşça süzülen ince ışık zerreleri
  const PARTICLE_COUNT = 34;
  const particles = [];

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.5,
        speedY: -(Math.random() * 0.18 + 0.05),
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.0012 + 0.0004,
        baseAlpha: Math.random() * 0.38 + 0.12,
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
    if (reducedMotionQuery.matches) {
      drawFrame(12000, 0);
    }
  }

  function drawRibbon(ribbon, time) {
    const step = 36;
    const baseY = height * ribbon.yRatio;
    const t = time * ribbon.speed + ribbon.phase;

    ctx.beginPath();
    const topPoints = [];
    const bottomPoints = [];

    for (let x = -step; x <= width + step; x += step) {
      const wave =
        Math.sin(x * ribbon.freq1 + t) * ribbon.amplitude +
        Math.cos(x * ribbon.freq2 - t * 0.75) * (ribbon.amplitude * 0.55);
      const cy = baseY + wave;
      topPoints.push({ x, y: cy - ribbon.thickness * 0.5 });
      bottomPoints.push({ x, y: cy + ribbon.thickness * 0.5 });
    }

    ctx.moveTo(topPoints[0].x, topPoints[0].y);
    for (let i = 1; i < topPoints.length; i++) {
      ctx.lineTo(topPoints[i].x, topPoints[i].y);
    }
    for (let i = bottomPoints.length - 1; i >= 0; i--) {
      ctx.lineTo(bottomPoints[i].x, bottomPoints[i].y);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(
      0,
      baseY - ribbon.thickness * 0.75,
      0,
      baseY + ribbon.thickness * 0.75
    );
    grad.addColorStop(0, "rgba(0, 0, 0, 0)");
    grad.addColorStop(0.28, ribbon.colorMid);
    grad.addColorStop(0.5, ribbon.colorInner);
    grad.addColorStop(0.72, ribbon.colorMid);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = grad;
    ctx.fill();
  }

  function drawParticles(time, dtScale) {
    for (const p of particles) {
      if (dtScale > 0) {
        p.y += p.speedY * dtScale;
        p.x += Math.sin(time * p.driftSpeed + p.driftPhase) * 0.16 * dtScale;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
      }

      const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0018 + p.driftPhase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(226, 232, 240, ${(p.baseAlpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }
  }

  function drawFrame(time, dt) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "screen";

    for (const ribbon of ribbons) {
      drawRibbon(ribbon, time);
    }

    const dtScale = Math.min(dt / 16.67, 2.5);
    drawParticles(time, dtScale);
  }

  function tick(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min(timestamp - lastTimestamp, 64);
    lastTimestamp = timestamp;
    elapsed += dt;

    drawFrame(elapsed, dt);
    rafId = window.requestAnimationFrame(tick);
  }

  function startAnimation() {
    if (rafId || document.hidden || reducedMotionQuery.matches) return;
    lastTimestamp = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  function stopAnimation() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  // Sekme arka plandayken pil ve işlemci tasarrufu için animasyonu duraklat
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });

  reducedMotionQuery.addEventListener("change", () => {
    if (reducedMotionQuery.matches) {
      stopAnimation();
      drawFrame(12000, 0);
    } else {
      startAnimation();
    }
  });

  window.addEventListener("resize", resize, { passive: true });

  resize();
  startAnimation();
})();
