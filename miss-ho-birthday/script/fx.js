/**
 * fx.js — 全頁動態效果層
 * 1) 背景千鳥格／花瓣持續飄落（環境粒子）
 * 2) 任何位置按下／點擊 → 心形與星火爆發
 * 3) 底部提示文字，首次互動後淡出
 * 純 canvas，pointer-events: none，不會阻擋頁面操作。
 */
(function () {
  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = ["#f6b26b", "#f2795b", "#ffd88a", "#e8a87c", "#f9a8d4", "#fff6ec", "#c9a7f0"];

  function heartPath(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.32);
    ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.32);
    ctx.bezierCurveTo(x - size * 0.5, y + size * 0.68, x, y + size * 0.92, x, y + size * 1.18);
    ctx.bezierCurveTo(x, y + size * 0.92, x + size * 0.5, y + size * 0.68, x + size * 0.5, y + size * 0.32);
    ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.32);
    ctx.closePath();
  }

  function init() {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.floor(window.innerWidth);
      h = Math.floor(window.innerHeight);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const ambient = [];
    const sparks = [];

    function makeAmbient(anywhere) {
      const kind = Math.random() < 0.45 ? "petal" : "dot";
      return {
        kind,
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -20 - Math.random() * h * 0.4,
        r: kind === "petal" ? 3 + Math.random() * 3.4 : 1 + Math.random() * 1.8,
        vy: 12 + Math.random() * 24,
        vx: -6 + Math.random() * 12,
        rot: Math.random() * Math.PI * 2,
        vr: -1.2 + Math.random() * 2.4,
        sway: 0.4 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        alpha: kind === "petal" ? 0.35 + Math.random() * 0.35 : 0.25 + Math.random() * 0.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }

    const ambientCount = REDUCED ? 8 : 26;
    for (let i = 0; i < ambientCount; i++) ambient.push(makeAmbient(true));

    function burst(x, y, n) {
      const count = REDUCED ? 10 : n;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 60 + Math.random() * 210;
        sparks.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 40,
          life: 0.7 + Math.random() * 0.75,
          age: 0,
          size: 3 + Math.random() * 6,
          heart: Math.random() < 0.4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    }

    let hint = null;
    let hintTimer = null;
    function showHint() {
      hint = document.createElement("div");
      hint.className = "fx-hint";
      hint.textContent = "按一下畫面，會有驚喜 / Tap anywhere";
      document.body.appendChild(hint);
      hintTimer = window.setTimeout(hideHint, 11000);
    }
    function hideHint() {
      if (hintTimer) window.clearTimeout(hintTimer);
      if (!hint) return;
      hint.classList.add("fx-hint-off");
      const el = hint;
      hint = null;
      window.setTimeout(() => el.remove(), 900);
    }

    window.addEventListener("pointerdown", (e) => {
      burst(e.clientX, e.clientY, 30);
      if (hint) hideHint();
    }, { passive: true });

    let last = performance.now();
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);

      // 環境粒子
      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        p.phase += dt * p.sway;
        p.x += (p.vx + Math.sin(p.phase) * 16) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 30 || p.x < -60 || p.x > w + 60) ambient[i] = makeAmbient(false);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === "petal") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.7, p.r * 0.8, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 爆發粒子
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) { sparks.splice(i, 1); continue; }
        s.vy += 210 * dt;
        s.vx *= 1 - 1.4 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const t = 1 - s.age / s.life;
        ctx.save();
        ctx.globalAlpha = Math.max(t, 0) * 0.95;
        ctx.fillStyle = s.color;
        if (s.heart) {
          ctx.translate(s.x, s.y - s.size);
          heartPath(ctx, 0, 0, s.size * (0.6 + t * 0.7));
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * (0.5 + t * 0.6), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    window.svFx = { burst, hideHint };
    if (!REDUCED) showHint();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
