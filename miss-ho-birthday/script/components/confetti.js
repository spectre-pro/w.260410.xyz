(function () {
  window.Components = window.Components || {};

  // 暖色調紙屑（配合整頁配色）
  const PRESETS = [
    { fill: "#f6b26b", left: "8vw",   top: "10vh"  },
    { fill: "#ffd88a", left: "30vw",  top: "20vh"  },
    { fill: "#f2795b", left: "55vw",  top: "15vh"  },
    { fill: "#f9a8d4", left: "75vw",  top: "30vh"  },
    { fill: "#e8a87c", left: "15vw",  top: "50vh"  },
    { fill: "#c9a7f0", left: "60vw",  top: "55vh"  },
    { fill: "#ffb37a", left: "85vw",  top: "45vh"  },
    { fill: "#fff6ec", left: "40vw",  top: "70vh"  },
    { fill: "#f7c8a3", left: "20vw",  top: "80vh"  },
  ];

  window.Components.confetti = {
    overlay: true,

    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-confetti";

      const count = Math.min(section.count || 9, PRESETS.length);
      for (let i = 0; i < count; i++) {
        const p = PRESETS[i];
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 40 40");
        svg.classList.add("confetti-dot");
        svg.style.fill = p.fill;
        svg.style.left = p.left;
        svg.style.top = p.top;

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", "20");
        circle.setAttribute("cy", "20");
        circle.setAttribute("r", "20");
        svg.appendChild(circle);
        div.appendChild(svg);
      }

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      // 收細爆炸範圍：柔和光暈而非巨型圓
      tl.to(el.querySelectorAll(".confetti-dot"), {
        duration: 1.4, visibility: "visible", opacity: 0,
        scale: 5, repeat: 1, repeatDelay: 0.9, stagger: 0.18,
      })
      .to(el, { duration: 0.3, opacity: 0 });
    },
  };
})();
