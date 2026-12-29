(() => {
  const I18N = {
    ru: {
      "nav.features": "Возможности",
      "nav.quickstart": "Установка",
      "nav.docs": "Документация",
      "nav.faq": "FAQ",
      "nav.releases": "Релизы",
      "hero.title": "Свой сервер WoT&nbsp;Blitz<br>на твоём компьютере",
      "hero.lead": "Все танки, 1078 камуфляжей и 56 обвесов открыты с первого запуска. Играй 7×7 с ботами или друзьями, тестируй песочницу с полётами и ставь моды <code>.sbpack</code> — обычный Blitz останется нетронутым.",
      "hero.download": "Скачать 0.9.1",
      "hero.install": "Как установить",
      "hero.disk": "~25 ГБ на диске",
      "shot.launcher": "Лаунчер Solbreaker",
      "features.kicker": "ВОЗМОЖНОСТИ",
      "features.title": "Всё, что нужно для своего сервера",
      "f1.tag": "КОНТЕНТ",
      "f1.title": "Все танки, камуфляжи и обвесы открыты",
      "f1.desc": "Полный парк техники Blitz 11.22, 1078 камуфляжей, 56 обвесов, 4 встроенных ангара и локальный магазин с режимом «нулёвки» и контейнерами. Без доната и ограничений.",
      "f2.tag": "РЕЖИМЫ",
      "f2.title": "Боты, друзья и футбол",
      "f2.desc": "Бои 7×7 с настраиваемыми ботами, тренировочные комнаты по LAN/VPN, танковый футбол и Испытательный полигон.",
      "f3.tag": "ПЕСОЧНИЦА",
      "f3.title": "Полёты, телепорт и стоп-время",
      "f3.desc": "Пресеты характеристик, полёт танка, мишени, двойной залп и остановка времени работают прямо в бою — клавиши переназначаются в настройках игры.",
      "f4.tag": "МОДДИНГ",
      "f4.title": "Танки из WoT PC и паки с откатом",
      "f4.desc": "Опциональные 6 веток техники из World of Tanks PC и менеджер пользовательских паков <code>.sbpack</code> со скинами, озвучкой и новой техникой.",
      "f5.tag": "ИНЖЕНЕРИЯ",
      "f5.title": "Нативная физика арены и чистая установка",
      "f5.desc": "Серверная физика вынесена в нативный модуль на Rust (Rapier3D), а прокси <code>d3d11.dll</code> патчит клиент только в памяти. Основной клиент Steam остаётся нетронутым, весь код открыт под AGPL-3.0.",
      "qs.kicker": "БЫСТРЫЙ СТАРТ",
      "qs.title": "Запуск за 4 шага",
      "w1.title": "Скачай Solbreaker.exe",
      "w1.desc": "Запусти установщик из последнего релиза на GitHub и выбери папку на диске с ~25 ГБ свободного места.",
      "w2.title": "Загрузи Blitz 11.22 из Steam",
      "w2.desc": "В лаунчере выбери <strong>Скачать игру через Steam</strong> (по QR Steam Guard или через консоль Steam). Пароль не запрашивается.",
      "w3.title": "Нажми «Подготовить»",
      "w3.desc": "Мастер сам проверит сборку, настроит локальный сервер и подготовит отдельный клиент. Для игры одному больше ничего менять не нужно.",
      "w4.title": "Создай аккаунт и играй",
      "w4.desc": "Нажми <strong>Играть</strong>, создай любой локальный профиль в окне входа и заходи в бой. Для полёта нажми <code>Num 2</code> (на ноутбуке — <code>F2</code>).",
      "l1.title": "Клонируй репозиторий",
      "l1.desc": "Понадобится Python 3.11+ и зависимости из <code>requirements/</code>. Подробная подготовка окружения описана в гайде по установке.",
      "l2.title": "Запусти setup.sh",
      "l2.desc": "Скрипт развернёт виртуальное окружение и установит зависимости сервера, GUI-лаунчера или консольного TUI.",
      "l3.title": "Сборка клиента под Proton / Wine",
      "l3.desc": "Скачай сборку Blitz 11.22 через Steam и укажи папку в лаунчере (<code>./launch-gui.sh</code>) или подними выделенный сервер через <code>./start-server.sh</code>.",
      "l4.title": "Подключи друзей",
      "l4.desc": "Сервер работает по LAN, Tailscale/VPN или прямому IP. Настройка портов и прав описана в <code>docs/SERVER.ru.md</code>.",
      "docs.kicker": "ДОКУМЕНТАЦИЯ",
      "docs.title": "Гайды и устройство под капотом",
      "d1.title": "Установка, Linux и ангары",
      "d1.sub": "Переход с 11.21, WSL2, ручная установка из .zip и свои сцены",
      "d2.title": "Настройка сервера для друзей",
      "d2.sub": "LAN, Tailscale/VPN, выделенный хостинг и сетевые порты",
      "d3.title": "Гайд по моддингу и .sbpack",
      "d3.sub": "Сборка паков со скинами, озвучкой, техникой и документация для ИИ-агентов",
      "d4.title": "Движок Blitz и физика на Rust",
      "d4.sub": "Разбор клиента, патчи d3d11.dll и серверная физика Rapier3D",
      "faq.kicker": "ЧАСТЫЕ ВОПРОСЫ",
      "faq.title": "Коротко о главном",
      "q1.q": "Есть ли версия на телефон (Android / iOS)?",
      "q1.a": "Нет, Solbreaker работает только на ПК — Windows 10/11 и Linux (через Proton/Wine). Мобильного клиента нет и не планируется.",
      "q2.q": "Забанят ли основной аккаунт Steam или WoT Blitz?",
      "q2.a": "Нет. Лаунчер разворачивает отдельную изолированную копию клиента (и свой префикс на Linux), а трафик идёт только на локальный сервер и никогда не уходит в Wargaming.",
      "q3.q": "Откуда брать сборку Blitz 11.22?",
      "q3.a": "Встроенный мастер в лаунчере сам скачивает нужную сборку из Steam по QR Steam Guard или через консоль Steam. Пароль от аккаунта не запрашивается.",
      "q4.q": "Где брать моды .sbpack и куда писать по багам?",
      "q4.a": "Сборки модов, паки и обсуждения — в группе <a href=\"https://t.me/solbreaker_dev\" target=\"_blank\" rel=\"noopener\">@solbreaker_dev</a>, а багрепорты и предложения удобнее кидать в <a href=\"https://github.com/unisequence/Solbreaker/issues\" target=\"_blank\" rel=\"noopener\">GitHub Issues</a>.",
      "footer.disclaimer": "Независимый открытый проект, не связан с Wargaming",
      "footer.releases": "Все релизы",
      "footer.changelog": "История изменений",
      "footer.bug": "Сообщить об ошибке",
      "footer.support": "Поддержать автора"
    },
    en: {
      "nav.features": "Features",
      "nav.quickstart": "Quickstart",
      "nav.docs": "Docs",
      "nav.faq": "FAQ",
      "nav.releases": "Releases",
      "hero.title": "Run your own WoT Blitz<br>server locally",
      "hero.lead": "Every tank, 1,078 camouflages, and 56 attachments unlocked out of the box. Play 7v7 with bots or friends, try flight & sandbox tools, and install <code>.sbpack</code> mods without touching your Steam Blitz install.",
      "hero.download": "Download 0.9.1",
      "hero.install": "How to install",
      "hero.disk": "~25 GB disk space",
      "shot.launcher": "Solbreaker Launcher",
      "features.kicker": "FEATURES",
      "features.title": "Everything built in from day one",
      "f1.tag": "CONTENT",
      "f1.title": "All tanks, camos, and attachments",
      "f1.desc": "Full Blitz 11.22 roster, 1,078 camouflages, 56 attachments, 4 built-in hangars, plus a local shop with Tier I starter mode and containers. No paywalls.",
      "f2.tag": "MODES",
      "f2.title": "Bots, friends, and tank football",
      "f2.desc": "7v7 matches with configurable bots, training rooms over LAN/VPN, tank football, and the Proving Ground test arena.",
      "f3.tag": "SANDBOX",
      "f3.title": "Flight, teleport, and time-stop",
      "f3.desc": "Stat presets, tank flight, spawnable targets, double-shot, and time-stop right inside battle — all hotkeys are rebindable in-game.",
      "f4.tag": "MODDING",
      "f4.title": "WoT PC branches & .sbpack mods",
      "f4.desc": "Optional 6 tech-tree lines ported from World of Tanks PC plus a <code>.sbpack</code> mod manager with clean automatic rollback.",
      "f5.tag": "ENGINEERING",
      "f5.title": "Native Rust physics & memory-only patches",
      "f5.desc": "Arena physics runs in a native Rust module (Rapier3D), while <code>d3d11.dll</code> patches the client in memory only. Your stock Steam install stays clean, and the source is AGPL-3.0.",
      "qs.kicker": "QUICKSTART",
      "qs.title": "Up and running in 4 steps",
      "w1.title": "Download Solbreaker.exe",
      "w1.desc": "Run the installer from the latest GitHub release and pick a drive with ~25 GB of free space.",
      "w2.title": "Fetch Blitz 11.22 via Steam",
      "w2.desc": "Click <strong>Download game via Steam</strong> in the launcher (Steam Guard QR or Steam console). No password is requested.",
      "w3.title": "Click Prepare",
      "w3.desc": "The wizard verifies the build, sets up the local server, and prepares an isolated client automatically.",
      "w4.title": "Create an account & play",
      "w4.desc": "Hit <strong>Play</strong>, create any local login in-game, and jump into battle. Press <code>Num 2</code> to fly (<code>F2</code> on laptops).",
      "l1.title": "Clone the repository",
      "l1.desc": "Requires Python 3.11+ and dependencies from <code>requirements/</code>. See the install guide for full setup notes.",
      "l2.title": "Run setup.sh",
      "l2.desc": "Creates a virtual environment and installs server, GUI launcher, or terminal TUI dependencies.",
      "l3.title": "Point to Blitz 11.22",
      "l3.desc": "Download build 11.22 via Steam and launch via <code>./launch-gui.sh</code> (Proton/Wine) or host headless with <code>./start-server.sh</code>.",
      "l4.title": "Invite friends",
      "l4.desc": "Works over LAN, Tailscale/VPN, or direct IP. Port forwarding and server options are documented in <code>docs/SERVER.md</code>.",
      "docs.kicker": "DOCUMENTATION",
      "docs.title": "Guides and internals",
      "d1.title": "Install, Linux & hangars",
      "d1.sub": "Upgrading from 11.21, WSL2, manual .zip setup, and custom scenes",
      "d2.title": "Hosting for friends",
      "d2.sub": "LAN, Tailscale/VPN, dedicated hosting, and network ports",
      "d3.title": "Modding & .sbpack guide",
      "d3.sub": "Building skin, sound, and vehicle packs plus AI-agent docs",
      "d4.title": "Blitz internals & Rust physics",
      "d4.sub": "Client patches, d3d11.dll proxy, and Rapier3D arena physics",
      "faq.kicker": "FAQ",
      "faq.title": "Common questions",
      "q1.q": "Is there a mobile version (Android / iOS)?",
      "q1.a": "No, Solbreaker is PC-only — Windows 10/11 and Linux (via Proton/Wine). There is no mobile build.",
      "q2.q": "Can my main Steam or WoT Blitz account get banned?",
      "q2.a": "No. The launcher creates an isolated copy of the client (and its own prefix on Linux); all traffic stays on your local server and never contacts Wargaming.",
      "q3.q": "Where do I get Blitz build 11.22?",
      "q3.a": "The built-in launcher wizard downloads the exact build from Steam via Steam Guard QR or Steam console. Your password is never requested.",
      "q4.q": "Where do I find .sbpack mods or report bugs?",
      "q4.a": "Community packs and discussion live in <a href=\"https://t.me/solbreaker_dev\" target=\"_blank\" rel=\"noopener\">@solbreaker_dev</a>; bug reports and feature requests go to <a href=\"https://github.com/unisequence/Solbreaker/issues\" target=\"_blank\" rel=\"noopener\">GitHub Issues</a>.",
      "footer.disclaimer": "Independent open-source project, not affiliated with Wargaming",
      "footer.releases": "All releases",
      "footer.changelog": "Changelog",
      "footer.bug": "Report a bug",
      "footer.support": "Support the author"
    }
  };

  let latestTag = "0.9.1";

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.ru;
    document.documentElement.lang = lang;
    document.title = lang === "en"
      ? "Solbreaker — self-hosted WoT Blitz server"
      : "Solbreaker — свой сервер WoT Blitz";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-doc-ru]").forEach((el) => {
      const path = lang === "en" ? el.getAttribute("data-doc-en") : el.getAttribute("data-doc-ru");
      if (path) el.href = "https://github.com/unisequence/Solbreaker/blob/main/" + path;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    const dlLabel = document.getElementById("download-label");
    if (dlLabel) {
      dlLabel.textContent = (lang === "en" ? "Download " : "Скачать ") + latestTag;
    }

    try {
      const u = new URL(window.location.href);
      u.searchParams.set("lang", lang);
      window.history.replaceState({}, "", u.toString());
    } catch (_) {}
  }

  // OS tabs
  document.querySelectorAll(".os-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.os;
      document.querySelectorAll(".os-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".steps-grid").forEach((g) => {
        g.classList.toggle("is-active", g.id === "os-" + target);
      });
    });
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const initialLang = urlLang === "en" || urlLang === "ru"
    ? urlLang
    : (navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
  applyLang(initialLang);

  // Auto-fetch latest release tag & Windows installer URL from GitHub API
  fetch("https://api.github.com/repos/unisequence/Solbreaker/releases?per_page=1")
    .then((r) => (r.ok ? r.json() : null))
    .then((list) => {
      if (!Array.isArray(list) || !list.length) return;
      const rel = list[0];
      if (!rel || !rel.tag_name) return;
      latestTag = rel.tag_name.replace(/^v/, "");
      const badge = document.getElementById("release-badge");
      if (badge) badge.textContent = rel.tag_name + " · Blitz 11.22";

      const btn = document.getElementById("download-btn");
      const exe = (rel.assets || []).find((a) => /^Solbreaker\.exe$/i.test(a.name));
      if (btn) {
        btn.href = exe ? exe.browser_download_url : rel.html_url;
      }
      applyLang(document.documentElement.lang || "ru");
    })
    .catch(() => {});
})();
