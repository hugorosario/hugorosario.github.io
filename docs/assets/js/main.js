(() => {
  "use strict";

  const I18N = {
    pt: {
      // Navigation & Footer
      "nav.home": "Início",
      "nav.sueca": "Sueca",
      "nav.updown": "Sobe e Desce",
      "nav.menu_label": "Abrir menu de navegação",
      "nav.skip": "Saltar para o conteúdo principal",
      "footer.privacy": "Política de Privacidade",
      "common.back_all": "← Todos os jogos",
      "common.view_page": "Ver página →",
      "common.play_store": "Google Play ↗",
      "common.download_play": "Transferir no Google Play ↗",
      "common.prev": "Anterior",
      "common.next": "Seguinte",
      "common.close": "Fechar",

      // Home
      "home.title": "Jogos de cartas para Android",
      "home.lead": "Projetos pessoais de Hugo Rosário disponíveis na Google Play Store — adaptações dos clássicos portugueses Sueca e Sobe e Desce.",
      "home.sueca_meta": "1M+ transferências · 3,9 ★ · Android",
      "home.sueca_desc": "O clássico jogo de cartas em duplas. Joga offline contra Inteligência Artificial ou online com amigos, com corte e distribuição configuráveis.",
      "home.sd_title": "Sobe e Desce",
      "home.sd_meta": "100K+ transferências · 3,9 ★ · Android",
      "home.sd_desc": "Jogo individual para 4 jogadores, cada um por si. Enfrenta 3 adversários de IA, desbloqueia conquistas e compara pontuações nas classificações online.",

      // Sueca page
      "sueca.meta": "1M+ transferências · 3,9 ★ (18 mil críticas) · PEGI 3 · Gratuito · Android 4.4+",
      "sueca.gallery_title": "Capturas de ecrã",
      "sueca.shot_1": "Mesa de jogo com trunfo e marcador Nós/Eles",
      "sueca.shot_2": "Menu multiplayer online",
      "sueca.shot_3": "Histórico de vazas jogadas",
      "sueca.shot_4": "Menu principal",
      "sueca.shot_5": "Seleção de dificuldade da IA",
      "sueca.shot_6": "Virar trunfo de cima ou de baixo",
      "sueca.about_title": "Sobre o jogo",
      "sueca.about_body": "A Sueca é o tradicional jogo de cartas português para 4 jogadores divididos em duas duplas. Esta adaptação permite jogar a solo contra Inteligência Artificial ou online com amigos e outros jogadores.",
      "sueca.feat_1_t": "Multiplayer online",
      "sueca.feat_1_d": "Modos Jogo rápido, Convidar amigos e Ver convites, com pontuação progressiva acumulada por vitórias.",
      "sueca.feat_2_t": "Solo contra Inteligência Artificial",
      "sueca.feat_2_d": "Partidas offline a qualquer hora com dificuldade Fácil ou Difícil.",
      "sueca.feat_3_t": "Corte e distribuição do baralho",
      "sueca.feat_3_d": "Escolhe onde cortar o baralho e se distribuis as cartas por cima ou por baixo.",
      "sueca.feat_4_t": "Rondas e revisão de vazas",
      "sueca.feat_4_d": "No modo singleplayer, define o número de rondas por jogo e consulta as vazas já jogadas.",
      "sueca.feat_5_t": "Missões e recompensas",
      "sueca.feat_5_d": "Missões regulares com recompensas durante o progresso.",
      "sueca.feat_6_t": "Conquistas e classificações",
      "sueca.feat_6_d": "Historial competitivo de pontuações e conquistas desbloqueáveis.",
      "sueca.rules_title": "Regras rápidas",
      "sueca.rule_1": "<strong>4 jogadores em 2 duplas:</strong> usa-se um baralho de 40 cartas (sem 8, 9 e 10).",
      "sueca.rule_2": "<strong>Trunfo:</strong> a carta virada ao distribuir define o naipe de trunfo, que ganha aos outros naipes quando não há assistir.",
      "sueca.rule_3": "<strong>Pontuação:</strong> vence a dupla que somar mais de 60 dos 120 pontos possíveis na ronda.",
      "sueca.table_caption": "Valor das cartas (120 pontos no total)",
      "sueca.th_card": "Carta",
      "sueca.th_pts": "Pontos",
      "sueca.card_ace": "Ás (A)",
      "sueca.card_seven": "Sete (7)",
      "sueca.card_king": "Rei (K)",
      "sueca.card_jack": "Valete (J)",
      "sueca.card_queen": "Dama (Q)",
      "sueca.card_others": "6, 5, 4, 3 e 2",
      "sueca.specs_title": "Ficha técnica",
      "sueca.spec_pkg": "Pacote",
      "sueca.spec_ver": "Versão",
      "sueca.spec_release": "Lançamento",
      "sueca.spec_release_val": "7 de dezembro de 2013",
      "sueca.spec_updated": "Atualização",
      "sueca.spec_updated_val": "1 de março de 2024",
      "sueca.spec_platform": "Plataforma",
      "sueca.spec_price": "Modelo",
      "sueca.spec_price_val": "Gratuito (com anúncios)",
      "sueca.spec_support": "Suporte",
      "sueca.spec_privacy": "Privacidade",
      "sueca.spec_privacy_val": "Política de Privacidade",
      "sueca.other_label": "Outro jogo",
      "sueca.other_title": "Sobe e Desce",
      "sueca.other_desc": "Jogo individual para 4 jogadores contra 3 adversários de IA.",

      // Sobe e Desce / Up and Down page
      "sd.title": "Sobe e Desce",
      "sd.alt_name": "Up and Down",
      "sd.meta": "100K+ transferências · 3,9 ★ (2,6 mil críticas) · PEGI 3 · Gratuito · Android 4.4+",
      "sd.gallery_title": "Capturas de ecrã",
      "sd.shot_1": "Menu principal",
      "sd.shot_2": "Escolha das cartas a trocar",
      "sd.shot_3": "Seleção do naipe de trunfo",
      "sd.shot_4": "Mesa de jogo com cartas jogáveis em destaque",
      "sd.shot_5": "Folha de classificação",
      "sd.shot_6": "Cortar o baralho",
      "sd.about_title": "Sobre o jogo",
      "sd.about_body": "O Sobe e Desce é um jogo de cartas muito popular em Portugal. Disputado por quatro jogadores sem equipas, cada jogador joga apenas para si com o objetivo de fazer vazas.",
      "sd.feat_1_t": "4 jogadores individuais",
      "sd.feat_1_d": "Sem parcerias nem equipas: cada decisão conta apenas para a tua pontuação.",
      "sd.feat_2_t": "3 adversários de IA",
      "sd.feat_2_d": "Joga offline em qualquer altura contra três jogadores controlados por Inteligência Artificial.",
      "sd.feat_3_t": "Foco nas vazas",
      "sd.feat_3_d": "As cartas não valem pontos individuais — o objetivo é simplesmente fazer vazas.",
      "sd.feat_4_t": "Trunfo e troca de cartas",
      "sd.feat_4_d": "Escolhe o naipe de trunfo (Copas a dobrar) e decide que cartas trocar antes da ronda.",
      "sd.feat_5_t": "Conquistas",
      "sd.feat_5_d": "Desbloqueia conquistas à medida que jogas e dominas as partidas.",
      "sd.feat_6_t": "Classificações online",
      "sd.feat_6_d": "Partilha a tua pontuação nas tabelas online para desafiar amigos.",
      "sd.rules_title": "Como funciona",
      "sd.rule_1": "<strong>Baralho reduzido:</strong> joga-se individualmente com 4 jogadores e um baralho tradicional de 40 cartas.",
      "sd.rule_2": "<strong>Vazas, não pontos de carta:</strong> ao contrário da Sueca, não existe contagem de 120 pontos; importa apenas ganhar vazas.",
      "sd.rule_3": "<strong>Trunfo e troca:</strong> após o corte do baralho e escolha do trunfo, cada jogador pode trocar cartas antes de iniciar as vazas.",
      "sd.specs_title": "Ficha técnica",
      "sd.spec_pkg": "Pacote",
      "sd.spec_ver": "Versão",
      "sd.spec_release": "Lançamento",
      "sd.spec_release_val": "24 de março de 2014",
      "sd.spec_updated": "Atualização",
      "sd.spec_updated_val": "10 de setembro de 2024",
      "sd.spec_platform": "Plataformas",
      "sd.spec_platform_val": "Android (4.4+), Windows",
      "sd.spec_price": "Modelo",
      "sd.spec_price_val": "Gratuito (com anúncios)",
      "sd.spec_support": "Suporte",
      "sd.spec_privacy": "Privacidade",
      "sd.spec_privacy_val": "Política de Privacidade",
      "sd.other_label": "Outro jogo",
      "sd.other_title": "Sueca",
      "sd.other_desc": "O clássico português em duplas, com modo offline e multiplayer online."
    },

    en: {
      // Navigation & Footer
      "nav.home": "Home",
      "nav.sueca": "Sueca",
      "nav.updown": "Up and Down",
      "nav.menu_label": "Toggle navigation menu",
      "nav.skip": "Skip to main content",
      "footer.privacy": "Privacy Policy",
      "common.back_all": "← All games",
      "common.view_page": "View page →",
      "common.play_store": "Google Play ↗",
      "common.download_play": "Get it on Google Play ↗",
      "common.prev": "Previous",
      "common.next": "Next",
      "common.close": "Close",

      // Home
      "home.title": "Card games for Android",
      "home.lead": "Personal projects by Hugo Rosário on Google Play — adaptations of the classic Portuguese card games Sueca and Up and Down (Sobe e Desce).",
      "home.sueca_meta": "1M+ downloads · 3.9 ★ · Android",
      "home.sueca_desc": "The classic 4-player partnership card game. Play offline against AI or online with friends, with configurable deck cutting and dealing.",
      "home.sd_title": "Up and Down",
      "home.sd_meta": "100K+ downloads · 3.9 ★ · Android",
      "home.sd_desc": "An individual 4-player trick-taking game where everyone plays for themselves. Face 3 AI opponents, unlock achievements, and compete on online leaderboards.",

      // Sueca page
      "sueca.meta": "1M+ downloads · 3.9 ★ (18K reviews) · PEGI 3 · Free · Android 4.4+",
      "sueca.gallery_title": "Screenshots",
      "sueca.shot_1": "Game table with trump suit and team score",
      "sueca.shot_2": "Online multiplayer menu",
      "sueca.shot_3": "Played tricks history",
      "sueca.shot_4": "Main menu",
      "sueca.shot_5": "AI difficulty selection",
      "sueca.shot_6": "Flip trump from top or bottom",
      "sueca.about_title": "About the game",
      "sueca.about_body": "Sueca is the traditional Portuguese card game for 4 players in two partnerships. This adaptation lets you play solo against Artificial Intelligence or online with friends and other players.",
      "sueca.feat_1_t": "Online multiplayer",
      "sueca.feat_1_d": "Quick match, Invite friends, and View invites modes, with progressive scoring across wins.",
      "sueca.feat_2_t": "Solo against AI",
      "sueca.feat_2_d": "Play offline anytime with Easy or Hard difficulty settings.",
      "sueca.feat_3_t": "Deck cut & deal options",
      "sueca.feat_3_d": "Choose where to cut the deck and whether to deal from the top or bottom.",
      "sueca.feat_4_t": "Rounds & trick review",
      "sueca.feat_4_d": "In single-player mode, configure rounds per game and review previously played tricks.",
      "sueca.feat_5_t": "Missions & rewards",
      "sueca.feat_5_d": "Regular missions offering rewards as you progress.",
      "sueca.feat_6_t": "Achievements & leaderboards",
      "sueca.feat_6_d": "Competitive score history and unlockable achievements.",
      "sueca.rules_title": "Quick rules",
      "sueca.rule_1": "<strong>4 players in 2 teams:</strong> played with a 40-card deck (8s, 9s, and 10s removed).",
      "sueca.rule_2": "<strong>Trump suit:</strong> the flipped card sets the trump suit, beating other suits when a player cannot follow suit.",
      "sueca.rule_3": "<strong>Scoring:</strong> the team capturing more than 60 out of 120 points wins the round.",
      "sueca.table_caption": "Card point values (120 points total)",
      "sueca.th_card": "Card",
      "sueca.th_pts": "Points",
      "sueca.card_ace": "Ace (A)",
      "sueca.card_seven": "Seven (7)",
      "sueca.card_king": "King (K)",
      "sueca.card_jack": "Jack (J)",
      "sueca.card_queen": "Queen (Q)",
      "sueca.card_others": "6, 5, 4, 3 and 2",
      "sueca.specs_title": "App info",
      "sueca.spec_pkg": "Package ID",
      "sueca.spec_ver": "Version",
      "sueca.spec_release": "Released",
      "sueca.spec_release_val": "December 7, 2013",
      "sueca.spec_updated": "Last updated",
      "sueca.spec_updated_val": "March 1, 2024",
      "sueca.spec_platform": "Platform",
      "sueca.spec_price": "Pricing",
      "sueca.spec_price_val": "Free (contains ads)",
      "sueca.spec_support": "Support",
      "sueca.spec_privacy": "Privacy",
      "sueca.spec_privacy_val": "Privacy Policy",
      "sueca.other_label": "Other game",
      "sueca.other_title": "Up and Down",
      "sueca.other_desc": "Individual 4-player card game against 3 AI opponents.",

      // Sobe e Desce / Up and Down page
      "sd.title": "Up and Down",
      "sd.alt_name": "Sobe e Desce",
      "sd.meta": "100K+ downloads · 3.9 ★ (2.6K reviews) · PEGI 3 · Free · Android 4.4+",
      "sd.gallery_title": "Screenshots",
      "sd.shot_1": "Main menu",
      "sd.shot_2": "Card exchange screen",
      "sd.shot_3": "Trump suit selection",
      "sd.shot_4": "Game table with playable cards highlighted",
      "sd.shot_5": "Score sheet",
      "sd.shot_6": "Cut the deck dialog",
      "sd.about_title": "About the game",
      "sd.about_body": "Up and Down (Sobe e Desce) is a very popular card game in Portugal. Played by four players with no teams, each player plays individually with the goal of winning tricks.",
      "sd.feat_1_t": "4 individual players",
      "sd.feat_1_d": "No partnerships or teams: every decision affects only your own score.",
      "sd.feat_2_t": "3 AI opponents",
      "sd.feat_2_d": "Play offline anytime against three Artificial Intelligence players.",
      "sd.feat_3_t": "Trick-taking focus",
      "sd.feat_3_d": "Cards carry no individual point values — the goal is simply winning tricks.",
      "sd.feat_4_t": "Trump & card swap",
      "sd.feat_4_d": "Pick the trump suit (Hearts counts double) and choose which cards to exchange.",
      "sd.feat_5_t": "Achievements",
      "sd.feat_5_d": "Unlock achievements as you play and master each round.",
      "sd.feat_6_t": "Online leaderboards",
      "sd.feat_6_d": "Publish your scores to online leaderboards to challenge friends.",
      "sd.rules_title": "How it works",
      "sd.rule_1": "<strong>Reduced deck:</strong> played individually by 4 players using a traditional 40-card deck.",
      "sd.rule_2": "<strong>Tricks, not card points:</strong> unlike Sueca, there is no 120-point count; only winning tricks matters.",
      "sd.rule_3": "<strong>Trump & exchange:</strong> after cutting the deck and choosing trump, players can swap cards before tricks begin.",
      "sd.specs_title": "App info",
      "sd.spec_pkg": "Package ID",
      "sd.spec_ver": "Version",
      "sd.spec_release": "Released",
      "sd.spec_release_val": "March 24, 2014",
      "sd.spec_updated": "Last updated",
      "sd.spec_updated_val": "September 10, 2024",
      "sd.spec_platform": "Platforms",
      "sd.spec_platform_val": "Android (4.4+), Windows",
      "sd.spec_price": "Pricing",
      "sd.spec_price_val": "Free (contains ads)",
      "sd.spec_support": "Support",
      "sd.spec_privacy": "Privacy",
      "sd.spec_privacy_val": "Privacy Policy",
      "sd.other_label": "Other game",
      "sd.other_title": "Sueca",
      "sd.other_desc": "The classic Portuguese partnership game, offline and online."
    }
  };

  /* Language switcher */
  const STORAGE_KEY = "hr_site_lang";
  const langButtons = document.querySelectorAll(".lang-btn[data-lang]");

  function applyLanguage(lang) {
    const valid = lang === "en" ? "en" : "pt";
    const dict = I18N[valid];
    document.documentElement.lang = valid === "en" ? "en" : "pt-PT";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        if (dict[key].includes("<")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && dict[key] !== undefined) {
        el.setAttribute("alt", dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === valid;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch (_) {
      // Ignore storage errors
    }
  }

  let initialLang = "pt";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "pt") initialLang = saved;
  } catch (_) {
    // Default to pt
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  if (initialLang !== "pt") {
    applyLanguage(initialLang);
  } else {
    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === "pt";
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  /* Mobile navigation */
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");

  function closeMenu() {
    if (!menuToggle || !siteNav) return;
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* Gallery scroll controls */
  const track = document.querySelector(".gallery-track");
  const prevBtn = document.querySelector("[data-gallery-prev]");
  const nextBtn = document.querySelector("[data-gallery-next]");

  function updateGalleryButtons() {
    if (!track || !prevBtn || !nextBtn) return;
    const maxScroll = track.scrollWidth - track.clientWidth - 4;
    prevBtn.disabled = track.scrollLeft <= 4;
    nextBtn.disabled = maxScroll <= 0 || track.scrollLeft >= maxScroll;
  }

  if (track && prevBtn && nextBtn) {
    const step = () => Math.max(220, Math.round(track.clientWidth * 0.72));
    prevBtn.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    nextBtn.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", updateGalleryButtons, { passive: true });
    window.addEventListener("resize", updateGalleryButtons);
    updateGalleryButtons();
  }

  /* Lightbox */
  const lightbox = document.getElementById("lightbox");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  if (lightbox && galleryItems.length > 0) {
    const lbImg = lightbox.querySelector(".lightbox-img");
    const lbCap = lightbox.querySelector(".lightbox-caption");
    const lbClose = lightbox.querySelector(".lightbox-close");
    const lbPrev = lightbox.querySelector(".lightbox-prev");
    const lbNext = lightbox.querySelector(".lightbox-next");
    let currentIndex = 0;
    let lastTrigger = null;

    function showSlide(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[currentIndex];
      const img = item.querySelector("img");
      const cap = item.querySelector(".gallery-caption");
      if (lbImg && img) {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
      }
      if (lbCap) lbCap.textContent = cap ? cap.textContent : "";
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger || null;
      showSlide(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    }

    galleryItems.forEach((item, idx) => {
      item.addEventListener("click", () => openLightbox(idx, item));
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => showSlide(currentIndex - 1));
    if (lbNext) lbNext.addEventListener("click", () => showSlide(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
      if (e.key === "ArrowRight") showSlide(currentIndex + 1);
    });
  }
})();
