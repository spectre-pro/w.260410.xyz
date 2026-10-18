/**
 * wishes 分鏡：把幾個心願／祝福做成卡片，逐一彈入。
 * config: { type: "wishes", title, cards: [{ icon, title, text }] }
 * icon 可用：heart / star / clover / moon / cake
 */
(function () {
  const ICONS = {
    heart:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.3-9A5.3 5.3 0 0 1 12 6.3 5.3 5.3 0 0 1 21.3 12c-1.8 4.4-9.3 9-9.3 9z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9L12 2.6z"/></svg>',
    clover:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c-3.6 0-6.5-2.4-6.5-5.3A3.2 3.2 0 0 1 12 6.1a3.2 3.2 0 0 1 6.5.6c0 2.9-2.9 5.3-6.5 5.3zm0 0c0 3.6-2.4 6.5-5.3 6.5A3.2 3.2 0 0 1 6.1 12c2.9-3.6 5.9-3.6 5.9 0zm0 0c0-3.6 2.4-6.5 5.3-6.5A3.2 3.2 0 0 1 17.9 12c-2.9 3.6-5.9 3.6-5.9 0z" opacity=".9"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.2A8.6 8.6 0 0 1 9.8 4a8.7 8.7 0 1 0 10.2 10.2z"/></svg>',
    cake:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2c.9 1.1 1.4 1.9 1.4 2.7 0 .8-.6 1.4-1.4 1.4s-1.4-.6-1.4-1.4c0-.8.5-1.6 1.4-2.7zM4.6 20.8a1.6 1.6 0 0 1-1.6-1.6v-4.4c0-.9.7-1.6 1.6-1.6h14.8c.9 0 1.6.7 1.6 1.6v4.4a1.6 1.6 0 0 1-1.6 1.6H4.6zM3 12.1c1.6 0 1.6-1.2 3.2-1.2s1.6 1.2 3.2 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2V9.6H3v2.5z"/></svg>',
  };

  window.Components = window.Components || {};

  window.Components.wishes = {
    render(container, section) {
      const div = document.createElement("div");
      div.className = "section section-wishes";
      const cards = section.cards || [];
      div.innerHTML =
        `<h2 class="wishes-title">${section.title || ""}</h2>` +
        `<div class="wish-cards">` +
        cards
          .map(
            (c) => `
        <div class="wish-card">
          <span class="wish-icon">${ICONS[c.icon] || ICONS.star}</span>
          <h3 class="wish-card-title">${c.title || ""}</h3>
          <p class="wish-card-text">${c.text || ""}</p>
        </div>`
          )
          .join("") +
        `</div>`;
      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const cards = el.querySelectorAll(".wish-card");
      const icons = el.querySelectorAll(".wish-icon");

      tl.fromTo(el.querySelector(".wishes-title"),
        { opacity: 0, y: -16, letterSpacing: "0.4em" },
        { opacity: 1, y: 0, letterSpacing: "0.18em", duration: 0.8, ease: "power2.out" })
        .fromTo(cards,
          { opacity: 0, y: 42, scale: 0.8, rotation: -5 },
          { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.75, stagger: 0.38, ease: "back.out(1.5)" },
          "-=0.3")
        .to(icons, { scale: 1.18, duration: 0.28, yoyo: true, repeat: 1, stagger: 0.14 }, "-=0.5")
        .to(cards, { y: -6, duration: 1.6, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.12 }, "-=0.2");
    },

    exit(tl, el) {
      tl.to(el, { duration: 0.6, opacity: 0, y: 20 });
    },
  };
})();
