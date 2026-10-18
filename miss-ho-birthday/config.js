/**
 * Happy Birthday, Miss Ho — 17/10/2026
 * 基於開源模板 fajarghifar/happybirthday (MIT)，文案與配色已改。
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Miss Ho",
  photo: "./img/cake.svg",
  music: "./music/happy-birthday-musicbox.mp3",

  // ── Theme Colors ──────────────────────────────────────────────
  colors: {
    primary: "#f6b26b",           // 暖金 — 蛋糕燭光
    accent: "#f2795b",            // 珊瑚橘 — 按鈕與強調
    dark: {
      background: "#1c1633",      // 深紫夜
      text: "#fdf6ee",
    },
    light: {
      background: "#fff8f1",      // 奶油白
      text: "#3a2f4a",
    },
  },

  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  sections: [
    {
      type: "greeting",
      title: "Happy Birthday,",
      subtitle: "With love, from your students — 17/10/2026",
    },
    {
      type: "countdown",
      from: 3,
      goText: "🎂",
    },
    {
      type: "announcement",
      text: "Today is Miss Ho's birthday! 今天是何老師的生日！",
    },
    {
      type: "chatbox",
      message:
        "Happy birthday, Miss Ho! Thank you for your patience, your warmth, and for making every lesson easier than it looked. 祝您生日快樂，身體健康，萬事順心！",
      buttonText: "Send",
    },
    {
      type: "ideas",
      lines: [
        "We wanted to write you a card.",
        "But a card felt too small.",
        "So we made you a little <strong>web page</strong> instead.",
        "Because,",
        "You are the kind of teacher we will always remember <span>:)</span>",
      ],
      bigLetters: "HBD",
    },
    {
      type: "wishes",
      title: "給您三個心願 · Three wishes",
      cards: [
        {
          icon: "heart",
          title: "身體健康",
          text: "日日精神飽滿，少病少勞，行山都不覺累。",
        },
        {
          icon: "star",
          title: "事事順心",
          text: "教書順手，學生聽話，煩心的事一件件變小。",
        },
        {
          icon: "clover",
          title: "笑口常開",
          text: "天天有好心情，遇到的小確幸比預期多。",
        },
      ],
    },
    {
      type: "quote",
      text: "A teacher affects eternity; he can never tell where his influence stops.",
      author: "Henry Adams",
    },
    {
      type: "stars",
      count: 40,
    },
    {
      type: "balloons",
      count: 25,
    },
    {
      type: "profile",
      wishTitle: "Happy Birthday!",
      wishText: "May this year bring you good health, easy days, and everything you wish for.",
      blowText: "願望已收到，等它慢慢實現。Your wish is on its way.",
    },
    {
      type: "fireworks",
      count: 24,
    },
    {
      type: "confetti",
      count: 9,
    },
    {
      type: "closing",
      text: "再講一次：何老師，生日快樂！ Thank you for everything, Miss Ho.",
      replayText: "Click here if you want to watch it again.",
    },
  ],
};
