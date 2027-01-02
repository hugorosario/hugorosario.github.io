(() => {
  "use strict";

  const I18N = {
    pt: {
      // Navigation & Footer
      "nav.home": "Início",
      "nav.sueca": "Sueca",
      "nav.updown": "Sobe e Desce",
      "nav.lerpa": "Lerpa",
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
      "home.lead": "Projetos pessoais de Hugo Rosário para Android — adaptações dos clássicos portugueses Sueca, Sobe e Desce e Lerpa.",
      "home.sueca_meta": "v4.4.5 · 1M+ transferências · 4,2\u00a0★ · Android\u00a07.0+",
      "home.sueca_desc": "O clássico jogo em duplas com visual Clube de Cartas, 6 temas de mesa, 8 idiomas, solo contra IA, multiplayer online, ranking e desafios diários.",
      "home.sd_title": "Sobe e Desce",
      "home.sd_meta": "v2.2.10 · 100K+ transferências · 3,8\u00a0★ · Android\u00a07.0+",
      "home.sd_desc": "Jogo individual para 4 jogadores na v2.2.10: baralho vetorial, IA justa sem batota, multi-jogador local por Bluetooth/Wi-Fi, desafios e ranking diários, 6 temas e 8 idiomas.",
      "home.lerpa_meta": "v1.0.11 · 100+ transferências · 3–6 jogadores · Android\u00a07.0+",
      "home.lerpa_desc": "O clássico português de 3 vazas: Ir a Jogo ou Desistir, IA justa, multi-jogador local por Nearby, 3 temas ilustrados, marcadores tradicionais e 8 idiomas.",

      // Sueca page
      "sueca.meta": "v4.4.5 · 1M+ transferências · 4,2 ★ (18 mil críticas) · PEGI 3 · Gratuito · Android 7.0+",
      "sueca.gallery_title": "Capturas de ecrã",
      "sueca.shot_1": "Menu principal da Sueca v4.0",
      "sueca.shot_2": "Mesa de jogo no tema Clube Clássico",
      "sueca.shot_3": "Resumo de vazas com pontos e acumulado",
      "sueca.shot_4": "Seleção entre 6 temas completos de mesa",
      "sueca.shot_5": "Tema Taberna Portuguesa com verso Azulejo",
      "sueca.shot_6": "Guia visual de instruções e ordem das cartas",
      "sueca.about_title": "Sobre o jogo",
      "sueca.about_body": "O clássico jogo de cartas português, agora na versão 4.4.5 com desafios diários e ranking diário. A Sueca é jogada por 4 jogadores em 2 duplas, com baralho de 40 cartas e 120 pontos por ronda — offline contra Inteligência Artificial ou online com amigos e jogadores de todo o mundo.",
      "sueca.feat_1_t": "Visual Clube de Cartas",
      "sueca.feat_1_d": "Baralho vetorial nítido, animações fluidas, seletor dourado de jogadas válidas e modo de ecrã inteiro.",
      "sueca.feat_2_t": "Modo Solo (Offline)",
      "sueca.feat_2_d": "IA em dificuldade Fácil ou Difícil, corte manual, distribuição por cima ou por baixo e jogos por partida configuráveis.",
      "sueca.feat_3_t": "6 temas completos de mesa",
      "sueca.feat_3_d": "Clube Clássico, Taberna Portuguesa (verso Azulejo), Safira Real e Torneio Esmeralda (4 cores), Veludo Bordô e Natal.",
      "sueca.feat_4_t": "Multiplayer online renovado",
      "sueca.feat_4_d": "Salas públicas para jogo rápido, salas privadas com links de convite partilháveis e estatísticas do lobby em direto.",
      "sueca.feat_5_t": "Resumo de vazas e guia visual",
      "sueca.feat_5_d": "Consulta cada vaza jogada com pontos e acumulado, e aprende as regras num guia visual interativo.",
      "sueca.feat_6_t": "8 idiomas, Ranking e Desafios Diários",
      "sueca.feat_6_d": "Seletor integrado (PT, EN, ES, FR, DE, IT, 中文 e हिन्दी), Leaderboard Diário (Top 3 Hoje), 3 desafios diários com Daily Streak e Google Play Games opcional.",
      "sueca.news_title": "Novidades (v4.4.5)",
      "sueca.news_1": "Mais estabilidade com o Google Play Jogos: proteção contra crashes no carregamento do Top 3 Hoje, pontuações e perfil de jogador.",
      "sueca.news_2": "Abertura mais segura das classificações e conquistas no menu e no fim das partidas.",
      "sueca.news_3": "Mantém o indicador de Streak e Desafios centrado no menu e as proteções anti-farming.",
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
      "sueca.spec_updated_val": "1 de janeiro de 2027",
      "sueca.spec_platform": "Plataforma",
      "sueca.spec_langs": "Idiomas",
      "sueca.spec_langs_val": "8 (PT, EN, ES, FR, DE, IT, 中文, हिन्दी)",
      "sueca.spec_price": "Modelo",
      "sueca.spec_price_val": "Gratuito (com anúncios)",
      "sueca.spec_support": "Suporte",
      "sueca.spec_privacy": "Privacidade",
      "sueca.spec_privacy_val": "Política de Privacidade",
      "sueca.other_label": "Outro jogo",
      "sueca.other_title": "Sobe e Desce",
      "sueca.other_desc": "Versão 2.2.10 — jogo individual para 4 jogadores, offline a solo ou em multi-jogador local.",
      "sueca.other_lerpa_label": "Novo jogo",
      "sueca.other_lerpa_title": "Lerpa",
      "sueca.other_lerpa_desc": "Versão 1.0.11 — o clássico de 3 vazas para 3–6 jogadores, IA justa e Nearby local.",

      // Sobe e Desce / Up and Down page
      "sd.title": "Sobe e Desce",
      "sd.alt_name": "Up and Down",
      "sd.meta": "v2.2.10 · 100K+ transferências · 3,8 ★ (2,6 mil críticas) · PEGI 3 · Gratuito · Android 7.0+",
      "sd.gallery_title": "Capturas de ecrã",
      "sd.shot_1": "Menu principal v2.2 — Multi-Jogador, Top 3 Hoje e perfil",
      "sd.shot_2": "Multi-Jogador Local por Bluetooth/Wi-Fi (até 4 jogadores)",
      "sd.shot_3": "Mesa de jogo com baralho vetorial e destaque dourado",
      "sd.shot_4": "Guia visual de cortes e trunfos",
      "sd.shot_5": "Regras visuais e ordem das cartas",
      "sd.shot_6": "Opções: regras, 6 temas de mesa e 8 idiomas",
      "sd.about_title": "Sobre o jogo",
      "sd.about_body": "O clássico jogo de cartas português, agora na versão 2.2.10 com Multi-Jogador Local, desafios diários e ranking diário. Jogado por 4 jogadores sem equipas — cada um por si — com um baralho de 40 cartas, o objetivo é ganhar vazas para baixar a pontuação até zero antes dos adversários.",
      "sd.feat_1_t": "Multi-Jogador Local (sem internet)",
      "sd.feat_1_d": "Joga presencialmente com até 4 amigos por Bluetooth/Wi-Fi (Google Nearby), com PIN opcional, bots nos lugares livres, reconexão automática e desforra imediata.",
      "sd.feat_2_t": "Visual Clube de Cartas e rotação total",
      "sd.feat_2_d": "Baralho vetorial 5:7, animações a 60fps, destaque dourado e suporte completo a portrait e landscape em telemóvel e tablet.",
      "sd.feat_3_t": "IA justa e sem batota",
      "sd.feat_3_d": "Decide com as 5 cartas iniciais, escolhe Copas no Escuro às cegas e raciocina apenas com informação pública das vazas jogadas.",
      "sd.feat_4_t": "Regras autênticas e configuráveis",
      "sd.feat_4_d": "Pontuação inicial (15 a 100), trunfos especiais (Copas ou Paus), Virar Trunfo, Copas no Escuro (4×) e corte manual do baralho.",
      "sd.feat_5_t": "6 temas de mesa, vazas e guia visual",
      "sd.feat_5_d": "Clube Clássico, Taberna Portuguesa (verso Azulejo), Safira Real, Torneio Esmeralda, Veludo Bordô e Natal, além de placar em pergaminho e guia em 4 abas.",
      "sd.feat_6_t": "Offline, 8 idiomas e Desafios Diários",
      "sd.feat_6_d": "100% offline sem conta obrigatória, seletor de 8 idiomas, Top 3 Hoje com Desafios Diários e conquistas/classificações opcionais no Google Play Games.",
      "sd.news_title": "Novidades (v2.2.10)",
      "sd.news_1": "Novo ranking diário (Top 3 Hoje) renovado para garantir uma competição justa para todos os jogadores.",
      "sd.news_2": "Proteções anti-farming reforçadas, incluindo validação de duração/cadência de partidas e proteção contra restauro de saves.",
      "sd.news_3": "Suporte a atualizações integradas do Google Play (In-App Updates) para manter o jogo sempre atualizado.",
      "sd.news_4": "Corrigida a exibição da pontuação global no marcador após derrota (deixou de mostrar 0).",
      "sd.rules_title": "Como funciona",
      "sd.rule_1": "<strong>4 jogadores individuais, 40 cartas:</strong> não há equipas e retiram-se os 8, 9 e 10 do baralho.",
      "sd.rule_2": "<strong>Baixar até zero:</strong> o objetivo é ganhar vazas para descer a pontuação (o 7 vence Rei, Valete e Dama); perder todas as vazas faz a pontuação subir.",
      "sd.rule_3": "<strong>Trunfos especiais e trocas:</strong> inclui Copas ou Paus a dobrar ou obrigar a jogar, Virar Trunfo, Copas no Escuro (4×) e corte manual do baralho.",
      "sd.specs_title": "Ficha técnica",
      "sd.spec_pkg": "Pacote",
      "sd.spec_ver": "Versão",
      "sd.spec_release": "Lançamento",
      "sd.spec_release_val": "24 de março de 2014",
      "sd.spec_updated": "Atualização",
      "sd.spec_updated_val": "30 de dezembro de 2026",
      "sd.spec_platform": "Plataformas",
      "sd.spec_platform_val": "Android (7.0+), Windows",
      "sd.spec_langs": "Idiomas",
      "sd.spec_langs_val": "8 (PT, EN, ES, FR, DE, IT, 中文, हिन्दी)",
      "sd.spec_price": "Modelo",
      "sd.spec_price_val": "Gratuito (com anúncios)",
      "sd.spec_support": "Suporte",
      "sd.spec_privacy": "Privacidade",
      "sd.spec_privacy_val": "Política de Privacidade",
      "sd.other_label": "Outro jogo",
      "sd.other_title": "Sueca",
      "sd.other_desc": "Versão 4.4.5 — o clássico português em duplas, offline, online e com desafios e ranking diários.",
      "sd.other_lerpa_label": "Novo jogo",
      "sd.other_lerpa_title": "Lerpa",
      "sd.other_lerpa_desc": "Versão 1.0.11 — o clássico de 3 vazas para 3–6 jogadores, IA justa e Nearby local.",

      // Lerpa page
      "lerpa.alt_name": "Jogo de Cartas",
      "lerpa.meta": "v1.0.11 · 100+ transferências · 3–6 jogadores · PEGI 3 · Gratuito · Android 7.0+",
      "lerpa.gallery_title": "Capturas de ecrã",
      "lerpa.shot_1": "Menu principal no tema Esplanada & Azulejo",
      "lerpa.shot_2": "Decisão na mesa: Ir a Jogo ou Desistir (6 jogadores)",
      "lerpa.shot_3": "Vaza em curso com destaque dourado na carta válida",
      "lerpa.shot_4": "Mesa no tema Taberna Moderna com taça de cerâmica",
      "lerpa.shot_5": "Definições com seleção do Tema da Mesa",
      "lerpa.about_title": "Sobre o jogo",
      "lerpa.about_body": "A Lerpa é o clássico jogo de cartas português de vazas e decisão tática, pensado para rondas rápidas com 3 a 6 jogadores, baralho de 40 cartas e apenas 3 vazas por mão. Pontuação 100% em pontos neutros, apenas para entretenimento — sem dinheiro real nem prémios.",
      "lerpa.feat_1_t": "Modo Solo com IA justa",
      "lerpa.feat_1_d": "Zero acesso às cartas ocultas dos adversários, nos níveis Fácil e Difícil, com ritmo natural de mesa.",
      "lerpa.feat_2_t": "Multi-Jogador Local (3–6 jogadores)",
      "lerpa.feat_2_d": "Joga presencialmente offline via Google Nearby Connections com PIN opcional, lugares para bots e reconexão automática.",
      "lerpa.feat_3_t": "Marcadores tradicionais personalizáveis",
      "lerpa.feat_3_d": "Escolhe entre feijões, caricas, berlindes, tremoços, botões ou pontos, cada um com ícone próprio e zero valor monetário.",
      "lerpa.feat_4_t": "Regras configuráveis",
      "lerpa.feat_4_d": "Hierarquia Portuguesa ou Numérica, corte manual, Mão Morta (Banca), corte obrigatório e teto do pote com Reserva exata.",
      "lerpa.feat_5_t": "3 temas ilustrados e rotação total",
      "lerpa.feat_5_d": "Esplanada & Azulejo, Taberna Moderna e Papel & Tinta Pop, com retratos ilustrados, taça física do pote e suporte vertical/horizontal.",
      "lerpa.feat_6_t": "8 idiomas e Desafios Diários",
      "lerpa.feat_6_d": "Disponível em PT, EN, ES, FR, DE, IT, 中文 e हिन्दी, com Desafios Diários e sequência progressiva.",
      "lerpa.news_title": "Novidades (v1.0.11)",
      "lerpa.news_1": "Adversários virtuais mais arrojados na decisão de ir a jogo, tornando as rondas mais disputadas e emocionantes.",
      "lerpa.news_2": "Baralho 100% aleatório e força tática nas vazas totalmente preservados.",
      "lerpa.rules_title": "Como funciona",
      "lerpa.rule_1": "<strong>3 a 6 jogadores, 40 cartas e 3 vazas:</strong> cada jogador recebe apenas 3 cartas (sem 8, 9 e 10) para uma ronda rápida e tática.",
      "lerpa.rule_2": "<strong>Ir a Jogo ou Desistir:</strong> após veres as tuas cartas e o trunfo virado, decides se arriscas a entrar na mão ou se desistes em segurança.",
      "lerpa.rule_3": "<strong>Evitar a Lerpa:</strong> cada vaza ganha vale 1/3 do pote em marcadores neutros; quem vai a jogo e não faz nenhuma vaza leva Lerpa e duplica o pote seguinte.",
      "lerpa.specs_title": "Ficha técnica",
      "lerpa.spec_pkg": "Pacote",
      "lerpa.spec_ver": "Versão",
      "lerpa.spec_release": "Lançamento",
      "lerpa.spec_release_val": "26 de dezembro de 2026",
      "lerpa.spec_updated": "Atualização",
      "lerpa.spec_updated_val": "1 de janeiro de 2027",
      "lerpa.spec_platform": "Plataforma",
      "lerpa.spec_langs": "Idiomas",
      "lerpa.spec_langs_val": "8 (PT, EN, ES, FR, DE, IT, 中文, हिन्दी)",
      "lerpa.spec_price": "Modelo",
      "lerpa.spec_price_val": "Gratuito (com anúncios)",
      "lerpa.spec_support": "Suporte",
      "lerpa.spec_privacy": "Privacidade",
      "lerpa.spec_privacy_val": "Política de Privacidade",
      "lerpa.other_sueca_label": "Outro jogo",
      "lerpa.other_sueca_title": "Sueca",
      "lerpa.other_sueca_desc": "Versão 4.4.5 — o clássico português em duplas, offline, online e com desafios diários.",
      "lerpa.other_sd_label": "Outro jogo",
      "lerpa.other_sd_title": "Sobe e Desce",
      "lerpa.other_sd_desc": "Versão 2.2.10 — jogo individual para 4 jogadores, offline ou em multi-jogador local."
    },

    en: {
      // Navigation & Footer
      "nav.home": "Home",
      "nav.sueca": "Sueca",
      "nav.updown": "Up and Down",
      "nav.lerpa": "Lerpa",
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
      "home.lead": "Personal projects by Hugo Rosário for Android — adaptations of the classic Portuguese card games Sueca, Up and Down (Sobe e Desce), and Lerpa.",
      "home.sueca_meta": "v4.4.5 · 1M+ downloads · 4.2\u00a0★ · Android\u00a07.0+",
      "home.sueca_desc": "The classic partnership game with Card Club visuals, 6 full-table themes, 8 languages, solo vs AI, online multiplayer, daily leaderboard, and daily challenges.",
      "home.sd_title": "Up and Down",
      "home.sd_meta": "v2.2.10 · 100K+ downloads · 3.8\u00a0★ · Android\u00a07.0+",
      "home.sd_desc": "Individual 4-player trick-taking game in v2.2.10: vector deck, fair non-cheating AI, local Bluetooth/Wi-Fi multiplayer, daily challenges & scores, 6 themes, and 8 languages.",
      "home.lerpa_meta": "v1.0.11 · 100+ downloads · 3–6 players · Android\u00a07.0+",
      "home.lerpa_desc": "The classic Portuguese 3-trick game: Play or Fold, fair AI, offline Nearby multiplayer, 3 illustrated themes, traditional counters, and 8 languages.",

      // Sueca page
      "sueca.meta": "v4.4.5 · 1M+ downloads · 4.2 ★ (18K reviews) · PEGI 3 · Free · Android 7.0+",
      "sueca.gallery_title": "Screenshots",
      "sueca.shot_1": "Sueca v4.0 main menu",
      "sueca.shot_2": "Game table in Classic Club theme",
      "sueca.shot_3": "Detailed rounds & tricks summary",
      "sueca.shot_4": "Selector with 6 full-table themes",
      "sueca.shot_5": "Portuguese Tavern theme with Azulejo backs",
      "sueca.shot_6": "Interactive visual rules & card ranking guide",
      "sueca.about_title": "About the game",
      "sueca.about_body": "The beloved classic 4-player partnership card game, now in version 4.4.5 with daily challenges and daily scores. Played in 2 teams of 2 with a 40-card deck (120 points per hand) — offline against AI or online with friends and players worldwide.",
      "sueca.feat_1_t": "Card Club design",
      "sueca.feat_1_d": "Crisp vector cards, smooth animations, golden highlights for valid plays, and full-screen tables.",
      "sueca.feat_2_t": "Solo Mode (Offline)",
      "sueca.feat_2_d": "Challenge Easy or Hard AI, cut the deck manually, deal from top or bottom, and customize games per match.",
      "sueca.feat_3_t": "6 full-table themes",
      "sueca.feat_3_d": "Classic Club, Portuguese Tavern (Azulejo backs), Royal Sapphire and Tournament Emerald (4-color decks), Burgundy Velvet, and Christmas.",
      "sueca.feat_4_t": "Upgraded online multiplayer",
      "sueca.feat_4_d": "Public rooms for quick matchmaking, private rooms with shareable invite links, and live lobby statistics.",
      "sueca.feat_5_t": "Tricks summary & visual guide",
      "sueca.feat_5_d": "Review every trick with points earned and running totals, and learn the rules in an interactive guide.",
      "sueca.feat_6_t": "8 languages, Daily Scores & Challenges",
      "sueca.feat_6_d": "Built-in selector (EN, PT, ES, FR, DE, IT, 中文, हिन्दी), weighted Daily Leaderboard (Top 3 Today), 3 daily challenges with Daily Streak, and optional Google Play Games.",
      "sueca.news_title": "What’s new (v4.4.5)",
      "sueca.news_1": "Improved stability with Google Play Games: prevents crashes when loading Top 3 Today, leaderboard scores, or player profiles.",
      "sueca.news_2": "Safer leaderboard and achievement launches from the main menu and post-match screens.",
      "sueca.news_3": "Includes the centered Daily Streak & Challenges pill and anti-farming scoring protections.",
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
      "sueca.spec_updated_val": "January 1, 2027",
      "sueca.spec_platform": "Platform",
      "sueca.spec_langs": "Languages",
      "sueca.spec_langs_val": "8 (EN, PT, ES, FR, DE, IT, 中文, हिन्दी)",
      "sueca.spec_price": "Pricing",
      "sueca.spec_price_val": "Free (contains ads)",
      "sueca.spec_support": "Support",
      "sueca.spec_privacy": "Privacy",
      "sueca.spec_privacy_val": "Privacy Policy",
      "sueca.other_label": "Other game",
      "sueca.other_title": "Up and Down: Sobe e Desce",
      "sueca.other_desc": "Version 2.2.10 — individual 4-player card game, solo offline or local multiplayer.",
      "sueca.other_lerpa_label": "New game",
      "sueca.other_lerpa_title": "Lerpa",
      "sueca.other_lerpa_desc": "Version 1.0.11 — the classic 3-trick game for 3–6 players, fair AI & local Nearby.",

      // Sobe e Desce / Up and Down page
      "sd.title": "Up and Down: Sobe e Desce",
      "sd.alt_name": "Sobe e Desce",
      "sd.meta": "v2.2.10 · 100K+ downloads · 3.8 ★ (2.6K reviews) · PEGI 3 · Free · Android 7.0+",
      "sd.gallery_title": "Screenshots",
      "sd.shot_1": "v2.2 main menu — Multiplayer, Top 3 Today & profile",
      "sd.shot_2": "Local Multiplayer over Bluetooth/Wi-Fi (up to 4 players)",
      "sd.shot_3": "Game table with vector deck & golden highlights",
      "sd.shot_4": "Visual guide to cuts and trumps",
      "sd.shot_5": "Visual rules & card ranking",
      "sd.shot_6": "Settings: rules, 6 table themes & 8 languages",
      "sd.about_title": "About the game",
      "sd.about_body": "The classic solo 4-player Portuguese trick-taking card game, now in version 2.2.10 with Local Multiplayer, Daily Challenges, and Daily Scores. Played individually with a 40-card deck, every hand is about winning tricks to lower your score to zero before your opponents.",
      "sd.feat_1_t": "Local Multiplayer (no internet)",
      "sd.feat_1_d": "Play face-to-face with up to 4 friends over Bluetooth/Wi-Fi (Google Nearby) with optional PIN, bots in open seats, auto-reconnect, and instant rematch.",
      "sd.feat_2_t": "Card Club UI & full rotation",
      "sd.feat_2_d": "Crisp 5:7 vector deck, smooth 60fps animations, golden highlights, and full portrait & landscape support on phones and tablets.",
      "sd.feat_3_t": "Fair, smart AI",
      "sd.feat_3_d": "Zero cheating: decides Play/Fold on its initial 5 cards, rolls Hearts in the Dark blindly, and tracks only publicly played tricks.",
      "sd.feat_4_t": "Authentic, customizable rules",
      "sd.feat_4_d": "Starting score (15–100), special trumps (Hearts/Clubs), Flip Trump, Hearts in the Dark (4×), and manual deck cut.",
      "sd.feat_5_t": "6 table themes, tricks & visual guide",
      "sd.feat_5_d": "Classic Club, Portuguese Tavern (Azulejo backs), Royal Sapphire, Tournament Emerald, Burgundy Velvet, and Christmas, plus parchment scorecard and 4-tab guide.",
      "sd.feat_6_t": "Offline, 8 languages & Daily Challenges",
      "sd.feat_6_d": "100% offline with no account required, 8-language selector, Top 3 Today with Daily Challenges, and optional Google Play Games achievements & leaderboards.",
      "sd.news_title": "What’s new (v2.2.10)",
      "sd.news_1": "Refreshed daily leaderboard (Top 3 Today) to ensure fair competition for all players.",
      "sd.news_2": "Strengthened anti-farming protections, including match duration/cadence validation and save-restore hardening.",
      "sd.news_3": "Added Google Play In-App Update support to keep everyone on the latest fair-play version.",
      "sd.news_4": "Fixed the global leaderboard score pill showing 0 after a match loss.",
      "sd.rules_title": "How it works",
      "sd.rule_1": "<strong>4 individual players, 40 cards:</strong> no teams, played with 8s, 9s, and 10s removed from the deck.",
      "sd.rule_2": "<strong>Lower your score to zero:</strong> win tricks to drop your score (remember the 7 beats King, Jack, and Queen); lose all tricks and your score goes up.",
      "sd.rule_3": "<strong>Special trumps & card swaps:</strong> includes Hearts/Clubs double or force-all rules, Flip Trump, Hearts in the Dark (4×), and manual deck cutting.",
      "sd.specs_title": "App info",
      "sd.spec_pkg": "Package ID",
      "sd.spec_ver": "Version",
      "sd.spec_release": "Released",
      "sd.spec_release_val": "March 24, 2014",
      "sd.spec_updated": "Last updated",
      "sd.spec_updated_val": "December 30, 2026",
      "sd.spec_platform": "Platforms",
      "sd.spec_platform_val": "Android (7.0+), Windows",
      "sd.spec_langs": "Languages",
      "sd.spec_langs_val": "8 (EN, PT, ES, FR, DE, IT, 中文, हिन्दी)",
      "sd.spec_price": "Pricing",
      "sd.spec_price_val": "Free (contains ads)",
      "sd.spec_support": "Support",
      "sd.spec_privacy": "Privacy",
      "sd.spec_privacy_val": "Privacy Policy",
      "sd.other_label": "Other game",
      "sd.other_title": "Sueca",
      "sd.other_desc": "Version 4.4.5 — the classic Portuguese partnership game, offline, online, and with daily challenges & scores.",
      "sd.other_lerpa_label": "New game",
      "sd.other_lerpa_title": "Lerpa",
      "sd.other_lerpa_desc": "Version 1.0.11 — the classic 3-trick game for 3–6 players, fair AI & local Nearby.",

      // Lerpa page
      "lerpa.alt_name": "Classic Card Game",
      "lerpa.meta": "v1.0.11 · 100+ downloads · 3–6 players · PEGI 3 · Free · Android 7.0+",
      "lerpa.gallery_title": "Screenshots",
      "lerpa.shot_1": "Main menu in the Esplanada & Azulejo theme",
      "lerpa.shot_2": "Table decision: Play or Fold (6 players)",
      "lerpa.shot_3": "Trick in progress with golden valid-card highlight",
      "lerpa.shot_4": "Taberna Moderna table with ceramic pot bowl",
      "lerpa.shot_5": "Settings with Table Theme selector",
      "lerpa.about_title": "About the game",
      "lerpa.about_body": "Lerpa is the classic Portuguese trick-taking card game of crisp decisions, built for quick rounds with 3 to 6 players, a 40-card deck, and just 3 tricks per hand. Uses strictly neutral game points for entertainment only — no real money or prizes.",
      "lerpa.feat_1_t": "Fair Solo AI",
      "lerpa.feat_1_d": "Zero access to hidden opponent cards, with Easy and Hard difficulties and natural table pacing.",
      "lerpa.feat_2_t": "Local Multiplayer (3–6 players)",
      "lerpa.feat_2_d": "Play offline in person over Google Nearby Connections with optional PIN, Bot seats, and automatic reconnect.",
      "lerpa.feat_3_t": "Customizable traditional counters",
      "lerpa.feat_3_d": "Choose between beans, bottle caps, marbles, lupins, buttons, or points — each with its own icon and zero monetary value.",
      "lerpa.feat_4_t": "Customizable rules",
      "lerpa.feat_4_d": "Portuguese or Numeric ranking, manual deck cut, House Hand (solo), mandatory trump cut, and pot cap with exact Reserve.",
      "lerpa.feat_5_t": "3 illustrated themes & full rotation",
      "lerpa.feat_5_d": "Esplanada & Azulejo, Taberna Moderna, and Papel & Tinta Pop, with illustrated portraits, physical pot bowls, and portrait/landscape layouts.",
      "lerpa.feat_6_t": "8 languages & Daily Challenges",
      "lerpa.feat_6_d": "Available in EN, PT, ES, FR, DE, IT, 中文, and हिन्दी, with Daily Challenges and progressive streak.",
      "lerpa.news_title": "What’s new (v1.0.11)",
      "lerpa.news_1": "Bolder virtual opponents when deciding whether to play, making rounds more contested and exciting.",
      "lerpa.news_2": "Fair 100% random dealing and strong trick-play tactics remain unchanged.",
      "lerpa.rules_title": "How it works",
      "lerpa.rule_1": "<strong>3 to 6 players, 40 cards, 3 tricks:</strong> each player receives just 3 cards (8s, 9s, and 10s removed) for fast, tactical rounds.",
      "lerpa.rule_2": "<strong>Play or Fold:</strong> after inspecting your hand and the flipped trump card, decide whether to enter the round or fold safely.",
      "lerpa.rule_3": "<strong>Avoid Lerpa:</strong> each trick wins 1/3 of the pot in neutral counters; going in and winning zero tricks means Lerpa and doubles the next pot.",
      "lerpa.specs_title": "App info",
      "lerpa.spec_pkg": "Package ID",
      "lerpa.spec_ver": "Version",
      "lerpa.spec_release": "Released",
      "lerpa.spec_release_val": "December 26, 2026",
      "lerpa.spec_updated": "Last updated",
      "lerpa.spec_updated_val": "January 1, 2027",
      "lerpa.spec_platform": "Platform",
      "lerpa.spec_langs": "Languages",
      "lerpa.spec_langs_val": "8 (EN, PT, ES, FR, DE, IT, 中文, हिन्दी)",
      "lerpa.spec_price": "Pricing",
      "lerpa.spec_price_val": "Free (contains ads)",
      "lerpa.spec_support": "Support",
      "lerpa.spec_privacy": "Privacy",
      "lerpa.spec_privacy_val": "Privacy Policy",
      "lerpa.other_sueca_label": "Other game",
      "lerpa.other_sueca_title": "Sueca",
      "lerpa.other_sueca_desc": "Version 4.4.5 — the classic Portuguese partnership game, offline, online, and with daily challenges.",
      "lerpa.other_sd_label": "Other game",
      "lerpa.other_sd_title": "Up and Down: Sobe e Desce",
      "lerpa.other_sd_desc": "Version 2.2.10 — individual 4-player card game, solo offline or local multiplayer."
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
