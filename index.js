"use strict";

// Лайн-ап держим в одном месте, чтобы фильтр, избранное и модалка читали одно и то же
const ARTISTS = [
  {
    id: "nova",
    name: "NOVA",
    genre: "synth-pop",
    day: 1,
    dayLabel: "14 августа",
    stage: "SUN",
    time: "21:30",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/30_Pol%27and%27Rock_2024%2C_widok_ca%C5%82ej_przestrzeni_podczas_koncertu_PFK_Live_0018.jpg/1280px-30_Pol%27and%27Rock_2024%2C_widok_ca%C5%82ej_przestrzeni_podczas_koncertu_PFK_Live_0018.jpg",
    desc: "Синти-поп с характером северного сияния. NOVA превращает закат в большой хоровой припев, который хочется петь вместе с незнакомцами."
  },
  {
    id: "kira",
    name: "КИРА ВОЛКОВА",
    genre: "инди-поп",
    day: 1,
    dayLabel: "14 августа",
    stage: "SUN",
    time: "19:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Courteeners_Playing_Victorious_Festival_1.jpg/1280px-Courteeners_Playing_Victorious_Festival_1.jpg",
    desc: "Тёплый вокал, честные тексты и гитары, которые звучат как летний вечер на берегу. Кира привезёт программу нового альбома."
  },
  {
    id: "sunrise-ash",
    name: "SUNRISE ASH",
    genre: "фолк",
    day: 1,
    dayLabel: "14 августа",
    stage: "FOREST",
    time: "17:30",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Common_Stage_at_Victorious_Festival_2016.jpg/1280px-Common_Stage_at_Victorious_Festival_2016.jpg",
    desc: "Акустика, полевые записи и голоса, собранные по деревням. Музыка, после которой хочется снять обувь и просто стоять на земле."
  },
  {
    id: "valt",
    name: "VΛLT",
    genre: "техно",
    day: 1,
    dayLabel: "14 августа",
    stage: "STATIC",
    time: "23:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Defqon.1_2016_RED_stage_crowd_panorama_-_2016-06-25.jpg/1280px-Defqon.1_2016_RED_stage_crowd_panorama_-_2016-06-25.jpg",
    desc: "Низкие частоты, металлический пульс и свет, который двигается быстрее вас. Первый ночной сет фестиваля."
  },
  {
    id: "north-wind",
    name: "СЕВЕРНЫЙ ВЕТЕР",
    genre: "рок",
    day: 2,
    dayLabel: "15 августа",
    stage: "SUN",
    time: "22:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/2016_Woodstock_008_G%C5%82%C3%B3wna_Scena.jpg/1280px-2016_Woodstock_008_G%C5%82%C3%B3wna_Scena.jpg",
    desc: "Большие гитары и ещё большие припевы. Группа, с которой главная сцена окончательно уходит в отрыв."
  },
  {
    id: "mira",
    name: "MIRA",
    genre: "электро-соул",
    day: 2,
    dayLabel: "15 августа",
    stage: "SUN",
    time: "20:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Orange_Warsaw_Festival_2026_%288%29.jpg/1280px-Orange_Warsaw_Festival_2026_%288%29.jpg",
    desc: "Мягкий соул поверх электроники: бархатный вокал, живые барабаны и бас, который слышно грудной клеткой."
  },
  {
    id: "quiet-ocean",
    name: "ТИХИЙ ОКЕАН",
    genre: "акустика",
    day: 2,
    dayLabel: "15 августа",
    stage: "FOREST",
    time: "18:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/DB23_--_Fire_Stage_by_Day.jpg/1280px-DB23_--_Fire_Stage_by_Day.jpg",
    desc: "Три гитары и один голос. Для тех, кто хочет сбежать от толпы на час и просто слушать, как шумит лес."
  },
  {
    id: "neon-poet",
    name: "NEON POET",
    genre: "synthwave",
    day: 2,
    dayLabel: "15 августа",
    stage: "STATIC",
    time: "00:30",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Mind_Against%2C_Dance_Arena%2C_2023.jpg/1280px-Mind_Against%2C_Dance_Arena%2C_2023.jpg",
    desc: "Ностальгия по будущему: арпеджиаторы, дым и неон. Танцы до самого рассвета без единого лишнего слова."
  },
  {
    id: "aurora-borealis",
    name: "AURORA BOREALIS",
    genre: "оркестр + электроника",
    day: 3,
    dayLabel: "16 августа",
    stage: "SUN",
    time: "21:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/DB23_--_Water_Stage_by_Night.jpg/1280px-DB23_--_Water_Stage_by_Night.jpg",
    desc: "Симфонический оркестр встречается с модульным синтезатором. Специально написанное шоу под открытое небо Ладоги."
  },
  {
    id: "lumen",
    name: "LUMEN",
    genre: "поп",
    day: 3,
    dayLabel: "16 августа",
    stage: "SUN",
    time: "19:30",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Lucca_Summer_Festival_stage_2023.jpg/1280px-Lucca_Summer_Festival_stage_2023.jpg",
    desc: "Светлый поп с большими хуками. LUMEN закроет закатную часть фестиваля песнями, которые вы уже слышали, но не знали, что это они."
  },
  {
    id: "voice-of-silence",
    name: "ГОЛОС ТИШИНЫ",
    genre: "эмбиент",
    day: 3,
    dayLabel: "16 августа",
    stage: "FOREST",
    time: "17:00",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Bassk%C3%BCche_2023.jpg/1280px-Bassk%C3%BCche_2023.jpg",
    desc: "Медленные слои звука, горловое пение и тишина как инструмент. Финальный лесной сет для восстановления после трёх дней."
  },
  {
    id: "the-deep",
    name: "THE DEEP",
    genre: "drum & bass",
    day: 3,
    dayLabel: "16 августа",
    stage: "STATIC",
    time: "23:30",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/DB23_--_Fire_Stage_by_Night.jpg/1280px-DB23_--_Fire_Stage_by_Night.jpg",
    desc: "Скорость, ломаный ритм и бас, от которого дрожит вода в озере. Закрываем фестиваль так, как положено."
  }
];

const FAV_KEY = "sunstatic-favs";
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const lineupGrid = $("#lineupGrid");
const lineupEmpty = $("#lineupEmpty");
const favToggle = $("#favToggle");
const favCount = $("#favCount");

let favorites = loadFavorites();
let currentArtistId = null;
let ticketTerm = "3";
let toastTimer = null;
let lastFocused = null;

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favorites)));
  } catch {
    // приватный режим может запретить localStorage, тогда просто живём без сохранения
  }
}

function formatMoney(value) {
  return Math.round(value).toLocaleString("ru-RU") + " ₽";
}

function digitsOnly(value) {
  return value.replace(/\D/g, "");
}

function isValidPhone(value) {
  const digits = digitsOnly(value);
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function plural(number, one, few, many) {
  const mod10 = number % 10;
  const mod100 = number % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

function renderLineup() {
  if (!lineupGrid) return;

  let list = ARTISTS.filter((artist) => {
    const byDay = stateDay === "all" || String(artist.day) === stateDay;
    const byFav = !stateFavOnly || favorites.has(artist.id);
    return byDay && byFav;
  });

  lineupGrid.innerHTML = list.map(createArtistCard).join("");

  if (!list.length) {
    lineupEmpty.hidden = false;
    lineupEmpty.textContent = stateFavOnly
      ? "Пока никого нет в избранном. Нажми на сердечко на карточке артиста — и он появится здесь."
      : "В этот день пока тихо. Выбери другой день или посмотри весь лайн-ап.";
  } else {
    lineupEmpty.hidden = true;
  }

  updateFavCount();

  requestAnimationFrame(() => {
    $$(".artist-card", lineupGrid).forEach((card, index) => {
      card.style.transitionDelay = Math.min(index * 45, 260) + "ms";
      card.classList.add("is-visible");
    });
  });
}

function createArtistCard(artist) {
  const isFav = favorites.has(artist.id);
  return `
    <article class="artist-card" role="button" tabindex="0" data-id="${artist.id}" aria-label="${artist.name}: ${artist.genre}, сцена ${artist.stage}, ${artist.time}">
      <img class="artist-card__img" src="${artist.img}" alt="${artist.name} на сцене ${artist.stage}" loading="lazy" decoding="async">
      <span class="artist-card__day">${artist.dayLabel}</span>
      <button class="artist-card__fav${isFav ? " is-fav" : ""}" type="button" data-fav="${artist.id}" aria-label="${isFav ? "Убрать из избранного" : "Добавить в избранное"}" aria-pressed="${isFav}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <div class="artist-card__body">
        <span class="artist-card__genre">${artist.genre}</span>
        <h3 class="artist-card__name">${artist.name}</h3>
        <div class="artist-card__meta"><span>${artist.stage}</span><i></i><span>${artist.time}</span></div>
      </div>
    </article>
  `;
}

let stateDay = "all";
let stateFavOnly = false;

function updateFavCount() {
  if (favCount) favCount.textContent = String(favorites.size);
  if (favToggle) {
    favToggle.setAttribute("aria-pressed", String(stateFavOnly));
    favToggle.setAttribute("aria-label", stateFavOnly ? "Показать всех артистов" : "Показать только избранных");
  }
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
    showToast("Убрали из избранного");
  } else {
    favorites.add(id);
    showToast("Добавили в избранное");
  }

  saveFavorites();
  renderLineup();

  if (currentArtistId === id) {
    updateArtistFavButton();
  }
}

function updateArtistFavButton() {
  const button = $("#artistFavBtn");
  if (!button || !currentArtistId) return;

  const isFav = favorites.has(currentArtistId);
  button.textContent = isFav ? "Убрать из избранного" : "Добавить в избранное";
  button.setAttribute("aria-pressed", String(isFav));
}

function openArtistModal(id) {
  const artist = ARTISTS.find((item) => item.id === id);
  if (!artist) return;

  currentArtistId = id;
  $("#artistModalImg").src = artist.img;
  $("#artistModalImg").alt = artist.name + " на сцене " + artist.stage;
  $("#artistModalDay").textContent = artist.dayLabel;
  $("#artistModalMeta").textContent = artist.dayLabel + " · " + artist.stage;
  $("#artistModalTitle").textContent = artist.name;
  $("#artistModalDesc").textContent = artist.desc;
  $("#artistModalStage").textContent = artist.stage;
  $("#artistModalTime").textContent = artist.time;
  $("#artistModalGenre").textContent = artist.genre;
  updateArtistFavButton();
  openModal("artistModal");
}

function showToast(text) {
  const toast = $("#toast");
  const toastText = $("#toastText");
  if (!toast || !toastText) return;

  toastText.textContent = text;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

// Блокировка скролла нужна и для меню, и для модалок, поэтому считаем состояние вместе
function syncLock() {
  const modalOpen = Boolean(document.querySelector(".modal.is-open"));
  const menuOpen = document.body.classList.contains("menu-open");
  document.body.classList.toggle("is-locked", modalOpen || menuOpen);
}

function openModal(id, trigger = document.activeElement) {
  const modal = document.getElementById(id);
  if (!modal) return;

  if (document.body.classList.contains("menu-open")) {
    setMenu(false);
  }

  lastFocused = trigger;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  syncLock();

  setTimeout(() => {
    const firstInput = $("input:not([type='hidden'])", modal);
    const close = $(".modal__close", modal);
    (firstInput || close)?.focus({ preventScroll: true });
  }, 120);
}

function closeModal(modal) {
  if (!modal) return;

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  syncLock();

  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus({ preventScroll: true });
    lastFocused = null;
  }
}

function setMenu(open) {
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");
  document.body.classList.toggle("menu-open", open);
  if (burger) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  }
  if (mobileMenu) mobileMenu.setAttribute("aria-hidden", String(!open));
  syncLock();
}

function initMenu() {
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");
  if (!burger || !mobileMenu) return;

  burger.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
  });

  $$("a", mobileMenu).forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
}

function initModals() {
  $$("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openModal(button.dataset.openModal, button);
    });
  });

  $$("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(button.closest(".modal"));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (document.body.classList.contains("menu-open")) {
        setMenu(false);
        return;
      }
      const openModals = $$(".modal.is-open");
      if (openModals.length) closeModal(openModals[openModals.length - 1]);
    }

    if (event.key !== "Tab") return;

    const openModals = $$(".modal.is-open");
    const modal = openModals[openModals.length - 1];
    if (!modal) return;

    const focusable = $$("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])", modal)
      .filter((node) => node.getClientRects().length > 0);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

function initLineup() {
  if (!lineupGrid) return;

  renderLineup();

  $$(".filter__btn").forEach((button) => {
    button.addEventListener("click", () => {
      stateDay = button.dataset.day;
      $$(".filter__btn").forEach((item) => item.classList.toggle("is-active", item === button));
      renderLineup();
    });
  });

  favToggle?.addEventListener("click", () => {
    stateFavOnly = !stateFavOnly;
    updateFavCount();
    renderLineup();
  });

  lineupGrid.addEventListener("click", (event) => {
    const favButton = event.target.closest("[data-fav]");
    if (favButton) {
      event.stopPropagation();
      toggleFavorite(favButton.dataset.fav);
      return;
    }

    const card = event.target.closest(".artist-card");
    if (card) openArtistModal(card.dataset.id);
  });

  lineupGrid.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("artist-card")) {
      event.preventDefault();
      openArtistModal(event.target.dataset.id);
    }
  });

  $("#artistFavBtn")?.addEventListener("click", () => {
    if (currentArtistId) toggleFavorite(currentArtistId);
  });
}

function initCountdown() {
  const target = new Date("2027-08-14T12:00:00+03:00").getTime();
  const days = $("#cdDays");
  const hours = $("#cdHours");
  const minutes = $("#cdMinutes");
  const seconds = $("#cdSeconds");
  if (!days || !hours || !minutes || !seconds) return;

  function tick() {
    const diff = target - Date.now();

    if (diff <= 0) {
      days.textContent = "000";
      hours.textContent = "00";
      minutes.textContent = "00";
      seconds.textContent = "00";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    days.textContent = String(d).padStart(3, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

function initScroll() {
  const header = $("#header");
  const bar = $("#scrollBar");
  const toTop = $("#toTop");
  let ticking = false;

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    if (bar) bar.style.transform = `scaleX(${progress})`;
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
    toTop?.classList.toggle("is-visible", window.scrollY > 700);
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }, { passive: true });

  update();

  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initReveal() {
  const elements = $$("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

  elements.forEach((element) => observer.observe(element));
}

function initParallax() {
  const hero = $(".hero");
  const sun = $("#heroSun");
  const disc = $("#discWrap");
  if (!hero || !sun) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;

  function paint() {
    const scrollShift = Math.min(window.scrollY, 800);
    sun.style.transform = `translate3d(${pointerX * 22}px, ${pointerY * 22 - scrollShift * 0.09}px, 0)`;
    if (disc) {
      disc.style.transform = `translate3d(${pointerX * -14}px, ${pointerY * -14}px, 0) rotate(${pointerX * 2}deg)`;
    }
    frame = 0;
  }

  function requestPaint() {
    if (frame) return;
    frame = requestAnimationFrame(paint);
  }

  if (finePointer) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
      requestPaint();
    });

    hero.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
      requestPaint();
    });

    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${y * -9}deg) rotateY(${x * 9}deg)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  window.addEventListener("scroll", requestPaint, { passive: true });
  paint();
}

function initHeaderNav() {
  const links = $$(".nav__link");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sections = links
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
}

function getBuilderState() {
  const days = $$("input[data-day-price]").filter((input) => input.checked);
  const stay = $$("input[name='stay']").find((input) => input.checked);
  const extras = $$("input[data-extra-price]").filter((input) => input.checked);

  const daysSum = days.reduce((sum, input) => sum + Number(input.dataset.dayPrice), 0);
  const discount = days.length === 3 ? Math.round(daysSum * 0.15) : 0;
  const stayPrice = stay ? Number(stay.dataset.stayPrice) : 0;
  const extrasSum = extras.reduce((sum, input) => sum + Number(input.dataset.extraPrice), 0);

  return {
    days,
    stay,
    extras,
    daysSum,
    discount,
    stayPrice,
    extrasSum,
    total: daysSum - discount + stayPrice + extrasSum
  };
}

function updateBuilder() {
  const totalElement = $("#builderTotal");
  const breakdown = $("#builderBreakdown");
  const save = $("#builderSave");
  const note = $("#builderNote");
  const submit = $("#builderSubmit");
  if (!totalElement || !breakdown) return;

  const state = getBuilderState();
  totalElement.textContent = formatMoney(state.total);

  const rows = [];
  const dayNumbers = state.days.map((input) => input.value.replace(" августа", "")).join(", ");

  if (state.days.length) {
    rows.push([`Билеты: ${dayNumbers} августа`, formatMoney(state.daysSum)]);
  } else {
    rows.push(["Билеты не выбраны", "0 ₽"]);
  }

  if (state.discount) {
    rows.push(["Скидка за три дня", "−" + formatMoney(state.discount), true]);
  }

  if (state.stay) {
    rows.push([state.stay.value, formatMoney(state.stayPrice)]);
  }

  state.extras.forEach((input) => {
    rows.push([input.value, formatMoney(Number(input.dataset.extraPrice))]);
  });

  breakdown.innerHTML = rows.map((row) => {
    const className = row[2] ? ' class="is-discount"' : "";
    return `<li${className}><span>${row[0]}</span><strong>${row[1]}</strong></li>`;
  }).join("");

  if (state.discount) {
    save.textContent = `Скидка за комплект уже учтена: ${formatMoney(state.discount)}`;
  } else if (state.days.length) {
    save.textContent = "Добавь третий день и получи скидку 15% на билеты.";
  } else {
    save.textContent = "Выбери дни, чтобы увидеть стоимость.";
  }

  if (submit) submit.disabled = state.days.length === 0;
  if (note) {
    note.textContent = state.days.length
      ? "Можно изменить состав до оплаты. Места в кемпинге ограничены."
      : "Выбери хотя бы один день, чтобы продолжить.";
  }
}

function initBuilder() {
  const submit = $("#builderSubmit");
  if (!submit) return;

  $$("input[data-day-price], input[name='stay'], input[data-extra-price]").forEach((input) => {
    input.addEventListener("change", updateBuilder);
  });

  submit.addEventListener("click", () => {
    const state = getBuilderState();
    if (!state.days.length) {
      showToast("Выбери хотя бы один день");
      return;
    }

    const dayNumbers = state.days.map((input) => input.value.replace(" августа", "")).join(", ");
    const parts = [`${dayNumbers} августа`];
    if (state.stay) parts.push(state.stay.value);
    state.extras.forEach((input) => parts.push(input.value));
    parts.push("итого " + formatMoney(state.total));

    openBooking("Заявка на уикенд", parts.join(" · "));
  });

  updateBuilder();
}

function updateTicketPrices() {
  $$(".plan").forEach((plan) => {
    const priceElement = $(".plan__price span", plan);
    const button = $(".plan__btn", plan);
    if (!priceElement || !button) return;

    const value = priceElement.getAttribute("data-price-" + ticketTerm);
    if (value) priceElement.textContent = formatMoney(Number(value));
    button.dataset.term = ticketTerm;
  });
}

function initTickets() {
  $$(".pricing-toggle button").forEach((button) => {
    button.addEventListener("click", () => {
      ticketTerm = button.dataset.term;
      $$(".pricing-toggle button").forEach((item) => item.classList.toggle("is-active", item === button));
      updateTicketPrices();
    });
  });

  $$(".plan__btn").forEach((button) => {
    button.addEventListener("click", () => {
      const plan = button.closest(".plan");
      const priceElement = $(".plan__price span", plan);
      const price = priceElement ? Number(priceElement.getAttribute("data-price-" + ticketTerm)) : 0;
      const termLabel = ticketTerm === "3" ? "3 дня" : "1 день";
      openBooking(`Билет «${button.dataset.plan}»`, `${termLabel} · ${formatMoney(price)}`);
    });
  });

  updateTicketPrices();
}

function openBooking(title, summary) {
  const form = $("#bookingForm");
  const success = $("#bookingSuccess");
  const titleElement = $("#bookingTitle");
  const summaryElement = $("#bookingSummary");

  if (!form || !success) return;

  form.reset();
  form.hidden = false;
  success.hidden = true;
  $$(".field", form).forEach((field) => field.classList.remove("is-invalid"));
  $$("[data-error-for]", form).forEach((error) => (error.textContent = ""));
  $$("input", form).forEach((input) => input.removeAttribute("aria-invalid"));

  if (titleElement) titleElement.textContent = title;
  if (summaryElement) summaryElement.textContent = summary;

  openModal("bookingModal");
}

function setError(input, message) {
  const error = document.querySelector(`[data-error-for="${input.id}"]`);
  if (error) error.textContent = message;

  const field = input.closest(".field");
  if (field) field.classList.toggle("is-invalid", Boolean(message));

  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateLeadForm() {
  const name = $("#leadName");
  const email = $("#leadEmail");
  const phone = $("#leadPhone");
  const consent = $("#leadConsent");
  if (!name || !email || !phone || !consent) return false;

  let valid = true;

  if (name.value.trim().length < 2) {
    setError(name, "Напиши имя — хотя бы две буквы.");
    valid = false;
  } else {
    setError(name, "");
  }

  if (!isValidEmail(email.value.trim())) {
    setError(email, "Проверь email, туда придёт подтверждение.");
    valid = false;
  } else {
    setError(email, "");
  }

  if (!isValidPhone(phone.value)) {
    setError(phone, "Нужен телефон из 10–15 цифр.");
    valid = false;
  } else {
    setError(phone, "");
  }

  if (!consent.checked) {
    setError(consent, "Без согласия не сможем обработать заявку.");
    valid = false;
  } else {
    setError(consent, "");
  }

  if (!valid) {
    const firstInvalid = $(".field.is-invalid input, .field.is-invalid select, .field.is-invalid textarea", $("#leadForm"));
    firstInvalid?.focus();
  }

  return valid;
}

function initLeadForm() {
  const form = $("#leadForm");
  const success = $("#leadSuccess");
  const again = $("#leadAgain");
  if (!form || !success) return;

  $$("input, select, textarea", form).forEach((input) => {
    input.addEventListener("input", () => {
      if (input.id === "leadConsent") {
        setError(input, "");
        return;
      }
      setError(input, "");
    });

    input.addEventListener("change", () => {
      if (input.id === "leadConsent") setError(input, "");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateLeadForm()) return;

    const name = $("#leadName").value.trim();
    const button = $("#leadSubmit");
    button.disabled = true;
    button.textContent = "Отправляем…";

    setTimeout(() => {
      form.hidden = true;
      success.hidden = false;
      $("#leadSuccessText").textContent = `${name}, спасибо! Заявка уже у нас — ответим в течение дня и пришлём детали по билетам.`;
      button.disabled = false;
      button.textContent = "Отправить заявку";
      form.reset();
      showToast("Заявка отправлена");
    }, 750);
  });

  again?.addEventListener("click", () => {
    success.hidden = true;
    form.hidden = false;
    $$("[data-error-for]", form).forEach((error) => (error.textContent = ""));
    $$("input, select, textarea", form).forEach((input) => input.removeAttribute("aria-invalid"));
    $("#leadName")?.focus();
  });
}

function validateBookingForm() {
  const name = $("#bookingName");
  const phone = $("#bookingPhone");
  const email = $("#bookingEmail");
  const consent = $("#bookingConsent");
  if (!name || !phone || !email || !consent) return false;

  let valid = true;

  if (name.value.trim().length < 2) {
    setError(name, "Напиши имя — хотя бы две буквы.");
    valid = false;
  } else {
    setError(name, "");
  }

  if (!isValidPhone(phone.value)) {
    setError(phone, "Нужен телефон из 10–15 цифр.");
    valid = false;
  } else {
    setError(phone, "");
  }

  if (!isValidEmail(email.value.trim())) {
    setError(email, "Проверь email, туда придёт подтверждение.");
    valid = false;
  } else {
    setError(email, "");
  }

  if (!consent.checked) {
    setError(consent, "Без согласия не сможем обработать заявку.");
    valid = false;
  } else {
    setError(consent, "");
  }

  if (!valid) {
    const firstInvalid = $(".field.is-invalid input, .field.is-invalid select, .field.is-invalid textarea", $("#bookingForm"));
    firstInvalid?.focus();
  }

  return valid;
}

function initBookingForm() {
  const form = $("#bookingForm");
  const success = $("#bookingSuccess");
  if (!form || !success) return;

  $$("input", form).forEach((input) => {
    input.addEventListener("input", () => setError(input, ""));
    input.addEventListener("change", () => setError(input, ""));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateBookingForm()) return;

    const name = $("#bookingName").value.trim();
    const button = $("#bookingSubmit");
    button.disabled = true;
    button.textContent = "Отправляем…";

    setTimeout(() => {
      form.hidden = true;
      success.hidden = false;
      $("#bookingSuccessText").textContent = `${name}, заявка принята. Мы свяжемся с тобой в течение дня и подтвердим детали.`;
      button.disabled = false;
      button.textContent = "Отправить заявку";
      showToast("Заявка отправлена");
    }, 650);
  });
}

function initFaq() {
  const questions = $$(".faq__q");
  if (!questions.length) return;

  questions.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq__item");
      const isOpen = item.classList.contains("is-open");

      $$(".faq__item").forEach((other) => {
        other.classList.remove("is-open");
        $(".faq__q", other)?.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initLoader() {
  const loader = $("#loader");
  if (!loader) return;

  let hidden = false;

  function hide() {
    if (hidden) return;
    hidden = true;
    loader.classList.add("is-hidden");
    setTimeout(() => loader.remove(), 700);
  }

  window.addEventListener("load", hide);
  setTimeout(hide, 3200);
}

function initYear() {
  const year = $("#year");
  if (year) year.textContent = "2027";
}

initLoader();
initMenu();
initModals();
initLineup();
initCountdown();
initScroll();
initReveal();
initParallax();
initHeaderNav();
initBuilder();
initTickets();
initLeadForm();
initBookingForm();
initFaq();
initYear();
