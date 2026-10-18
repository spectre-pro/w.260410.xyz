(function () {
  window.Components = window.Components || {};

  window.Components.stars = {
    overlay: true,

    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-stars";

      const count = section.count || 40;
      for (let i = 0; i < count; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
        star.style.width = star.style.height =
          (Math.random() * 4 + 2).toFixed(1) + "px";
        div.appendChild(star);
      }

      // 兩顆流星劃過
      const shots = [
        { top: "14%", delay: "1.2s", w: "150px", dur: "6.5s" },
        { top: "34%", delay: "4.4s", w: "110px", dur: "8s" },
      ];
      shots.forEach((s) => {
        const el = document.createElement("span");
        el.className = "shooting-star";
        el.style.top = s.top;
        el.style.width = s.w;
        el.style.animationDelay = s.delay;
        el.style.animationDuration = s.dur;
        div.appendChild(el);
      });

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      tl.fromTo(
        el,
        { opacity: 0 },
        { opacity: 1, duration: 1 }
      )
      .to(el, { opacity: 0, duration: 1 }, "+=4");
    },
  };
})();
