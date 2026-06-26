const translations = {
  zh: {
    brand: "洪健洲",
    navAbout: "關於我",
    navHighlights: "亮點",
    navContact: "聯絡我",
    eyebrow: "個人電子名片",
    heroTitle: "洪健洲",
    heroIntro: "性格外向，歡迎找我聊天。",
    heroNote: "The one who saw this page was gay",
    interestBaseball: "棒球",
    interestVolleyball: "排球",
    interestSoccer: "足球",
    contactAction: "聯絡我",
    learnAction: "認識更多",
    sportsLabel: "熱愛運動",
    buildLabel: "完成名片",
    quickRoleLabel: "身份",
    quickRole: "開朗的數位探索者",
    quickCityLabel: "城市",
    quickCity: "台中 / 台北皆可出沒",
    quickVibeLabel: "個性",
    quickVibe: "好聊、愛笑、行動派",
    aboutEyebrow: "About",
    aboutTitle: "關於我",
    aboutText: "我花了十分鐘完成這個名片。雖然速度很快，但我相信好印象可以從清楚的自我介紹開始。",
    aboutMore: "平常喜歡用運動認識新朋友，也喜歡研究 AI 工具、拍生活短片、整理有趣的點子。我的目標是把每次聊天都變成下一個好玩的開始。",
    timelineOneTitle: "快速上手",
    timelineOneText: "遇到新工具會先動手玩，再把流程整理成簡單筆記。",
    timelineTwoTitle: "團隊感強",
    timelineTwoText: "在球場上學會溝通，也把這份默契帶進生活與專案。",
    timelineThreeTitle: "保持好奇",
    timelineThreeText: "喜歡把普通日常做得更有質感，從版面、照片到一句話介紹都想試試看。",
    highlightEyebrow: "Highlights",
    highlightTitle: "小小亮點",
    cardOneTitle: "運動雷達",
    cardOneText: "棒球、排球、足球都能聊，週末常出現在球場或轉播聊天室。",
    cardTwoTitle: "AI 筆記控",
    cardTwoText: "正在練習用 AI 做行程規劃、內容草稿與個人品牌小工具。",
    cardThreeTitle: "開場不冷場",
    cardThreeText: "擅長把陌生場合變輕鬆，從一句球賽心得就能聊到宵夜清單。",
    contactEyebrow: "Contact",
    contactTitle: "歡迎找我聊天",
    contactText: "想聊運動、AI、校園生活或一起打球，都可以傳訊息給我。",
    phoneLabel: "電話"
  },
  en: {
    brand: "Ian Hung",
    navAbout: "About",
    navHighlights: "Highlights",
    navContact: "Contact",
    eyebrow: "Digital Name Card",
    heroTitle: "Ian Hung",
    heroIntro: "Outgoing, easy to talk to, and always happy to start a conversation.",
    heroNote: "The one who saw this page was gay",
    interestBaseball: "Baseball",
    interestVolleyball: "Volleyball",
    interestSoccer: "Soccer",
    contactAction: "Contact Me",
    learnAction: "Learn More",
    sportsLabel: "Sports I Love",
    buildLabel: "Card Built",
    quickRoleLabel: "Role",
    quickRole: "Cheerful Digital Explorer",
    quickCityLabel: "City",
    quickCity: "Taichung / Taipei",
    quickVibeLabel: "Personality",
    quickVibe: "Talkative, bright, proactive",
    aboutEyebrow: "About",
    aboutTitle: "About Me",
    aboutText: "I spent ten minutes finishing this name card. It was quick, but I believe a good first impression starts with a clear introduction.",
    aboutMore: "I enjoy meeting people through sports, exploring AI tools, filming short daily clips, and collecting useful ideas. My goal is to turn every conversation into a fun next step.",
    timelineOneTitle: "Fast Learner",
    timelineOneText: "When I meet a new tool, I try it first and turn the workflow into simple notes.",
    timelineTwoTitle: "Team Minded",
    timelineTwoText: "Sports taught me communication, and I bring that rhythm into life and projects.",
    timelineThreeTitle: "Curious by Default",
    timelineThreeText: "I like making everyday things feel more polished, from layouts and photos to one-line introductions.",
    highlightEyebrow: "Highlights",
    highlightTitle: "Personal Highlights",
    cardOneTitle: "Sports Radar",
    cardOneText: "Baseball, volleyball, and soccer are all fair game. Weekends usually mean courts, fields, or live chats.",
    cardTwoTitle: "AI Note Taker",
    cardTwoText: "I am practicing AI workflows for planning, drafting, and small personal branding tools.",
    cardThreeTitle: "Easy Icebreaker",
    cardThreeText: "I am good at making new settings feel relaxed, from sports takes to late-night food lists.",
    contactEyebrow: "Contact",
    contactTitle: "Let's Talk",
    contactText: "Message me about sports, AI, campus life, or a casual game together.",
    phoneLabel: "Phone"
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const translatable = document.querySelectorAll("[data-i18n]");

let currentLang = localStorage.getItem("nameCardLang") || "zh";
let currentTheme = localStorage.getItem("nameCardTheme") || "light";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  translatable.forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[lang][key] || element.textContent;
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  localStorage.setItem("nameCardLang", lang);

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.72 }, {
      y: 0,
      opacity: 1,
      duration: 0.32,
      stagger: 0.012,
      ease: "power2.out"
    });
  }
}

function setTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("nameCardTheme", theme);
}

function revealOnScroll() {
  const revealItems = document.querySelectorAll(".info-strip article, .story-panel, .timeline article, .highlight-card, .contact-panel");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(24px)";
    item.style.transition = "opacity 0.55s ease, transform 0.55s ease";
    observer.observe(item);
  });
}

function bootAnimations() {
  if (!window.gsap) {
    return;
  }

  gsap.set(".hero-copy > *, .hero-visual", { opacity: 0, y: 28 });
  gsap.to(".hero-copy > *, .hero-visual", {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.08,
    ease: "power3.out"
  });

  gsap.to(".profile-card", {
    y: -12,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".floating-stat", {
    y: 10,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    stagger: 0.35,
    ease: "sine.inOut"
  });

  gsap.to(".ambient-one", {
    x: -28,
    y: 18,
    duration: 7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".ambient-two", {
    x: 34,
    y: -16,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setTheme(currentTheme);
  setLanguage(currentLang);
  revealOnScroll();
  bootAnimations();

  langToggle.addEventListener("click", () => {
    setLanguage(currentLang === "zh" ? "en" : "zh");
  });

  themeToggle.addEventListener("click", () => {
    setTheme(currentTheme === "light" ? "dark" : "light");
  });
});

document.addEventListener("transitionend", (event) => {
  if (event.target.classList.contains("is-visible")) {
    event.target.style.willChange = "auto";
  }
});
