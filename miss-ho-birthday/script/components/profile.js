(function () {
  window.Components = window.Components || {};

  window.Components.profile = {
    render(container, section, config) {
      const div = document.createElement("div");
      div.className = "section section-profile";
      div.innerHTML = `
        <div class="profile-wrapper">
          <img src="${config.photo}" alt="birthday cake" class="profile-picture" title="Tap to blow out the candles" />
        </div>
        <p class="cake-hint">點一下蛋糕，吹熄蠟燭 · Tap the cake</p>
        <div class="wish">
          <h3 class="wish-hbd">${section.wishTitle || "Happy Birthday!"}</h3>
          <h5 class="wish-text">${section.wishText || ""}</h5>
        </div>
      `;
      // Split wish title into spans for stagger animation
      const hbd = div.querySelector(".wish-hbd");
      hbd.innerHTML = hbd.textContent
        .split("")
        .map((ch) => `<span>${ch}</span>`)
        .join("");

      // 互動：點蛋糕 → 吹熄蠟燭 + 粒子爆發
      const pic = div.querySelector(".profile-picture");
      const cakeHint = div.querySelector(".cake-hint");
      pic.style.cursor = "pointer";
      pic.addEventListener("click", () => {
        if (pic.dataset.blown === "1") return;
        pic.dataset.blown = "1";
        pic.src = "./img/cake-blown.svg";
        if (cakeHint) cakeHint.classList.add("cake-hint-off");
        const wishText = div.querySelector(".wish-text");
        if (wishText) {
          wishText.textContent = section.blowText || "願望已收到，等它慢慢實現。";
          wishText.classList.add("wish-text-pop");
        }
        const r = pic.getBoundingClientRect();
        if (window.svFx) {
          window.svFx.burst(r.left + r.width / 2, r.top + r.height * 0.3, 70);
          window.svFx.hideHint();
        }
      });

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      // Photo appears with gentle scale
      tl.from(el.querySelector(".profile-picture"), {
        duration: 0.8, scale: 0.5, opacity: 0, ease: "back.out(1.4)",
      }, "-=2")
      // Wish title letters stagger in
      .from(el.querySelectorAll(".wish-hbd span"), {
        duration: 0.5, opacity: 0, y: -30,
        ease: "back.out(1.7)", stagger: 0.06,
      })
      // Color each letter
      .to(el.querySelectorAll(".wish-hbd span"), {
        color: "var(--primary)", duration: 0.4,
        stagger: 0.04, ease: "none",
      }, "-=0.3")
      // Wish text fades in（用 fromTo 指定結束值，避免 from() 捕捉成 0）
      tl.fromTo(el.querySelector(".wish-text"),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")
      // 提示：點蛋糕吹蠟燭
      .fromTo(el.querySelector(".cake-hint"),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5 }, "+=0.4");
    },

    exit(tl, el) {
      tl.to(el, {
        duration: 0.6, opacity: 0, y: 20,
      });
    },
  };
})();
