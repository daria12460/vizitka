const data = {
  history: {
    pill: "800+ лет истории",
    title: "Нижегородский кремль",
    sub: "Сердце города с 1221 года",
    description: "Пройдите вдоль крепостных стен, загляните к старинным башням и посмотрите на Волгу с высокого берега.",
    image: "assets/kremlin.jpg",
    alt: "Нижегородский кремль"
  },
  river: {
    pill: "Волга и Ока",
    title: "Набережные и закаты",
    sub: "Город раскрывается у воды",
    description: "Прогуляйтесь по набережной, полюбуйтесь панорамой заречной части и встретьте закат над слиянием двух рек.",
    image: "assets/sunset-embankment.jpg",
    alt: "Вечерняя набережная Нижнего Новгорода"
  },
  culture: {
    pill: "Архитектура и искусство",
    title: "Большая Покровская",
    sub: "Главная прогулочная улица",
    description: "Исторические здания, уличные музыканты, уютные кафе и городская атмосфера — всё это ждёт на Большой Покровской.",
    image: "assets/pokrovskaya.jpeg",
    alt: "Улица Большая Покровская"
  },
  transport: {
    pill: "Виды с высоты",
    title: "Канатная дорога",
    sub: "Путешествие над Волгой",
    description: "Пересеките Волгу по канатной дороге и посмотрите на город с необычного ракурса.",
    image: "assets/cable-car.jpg",
    alt: "Канатная дорога над Волгой"
  }
};

const STORAGE_KEY = "nn_route_v1";
const tabs = document.querySelectorAll(".category");
const title = document.querySelector("#spot-title");
const pill = document.querySelector("#spot-pill");
const sub = document.querySelector("#spot-sub");
const description = document.querySelector("#spot-description");
const spotImage = document.querySelector("#spot-image");
const toast = document.querySelector(".toast");
const routeList = document.querySelector("#route-list");
const routeEmpty = document.querySelector("#route-empty");
const clearRouteBtn = document.querySelector("#clear-route");

let toastTimer;
let route = loadRoute();

function loadRoute() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(item => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function saveRoute() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(route));
  } catch {
    // Игнорируем ограничения приватного режима
  }
}

function activateCategory(key, scroll = false) {
  const item = data[key];
  if (!item) return;

  tabs.forEach(tab => {
    const active = tab.dataset.category === key;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  pill.textContent = item.pill;
  title.textContent = item.title;
  sub.textContent = item.sub;
  description.textContent = item.description;
  spotImage.src = item.image;
  spotImage.alt = item.alt;

  if (scroll) {
    document.querySelector("#places").scrollIntoView({ behavior: "smooth" });
  }
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => activateCategory(tab.dataset.category));
});

document.querySelectorAll(".mini-card").forEach(card => {
  const open = () => activateCategory(card.dataset.category, true);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
});

const featureEmbankment = document.querySelector(".feature-btn");
if (featureEmbankment) {
  const openEmbankment = () => activateCategory("river", true);
  featureEmbankment.addEventListener("click", openEmbankment);
  featureEmbankment.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEmbankment();
    }
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function addPlaceToRoute(name) {
  if (!route.includes(name)) {
    route.push(name);
    saveRoute();
    renderRoute();
    showToast(`«${name}» добавлено в маршрут`);
  } else {
    showToast("Это место уже есть в маршруте");
  }
}

document.querySelector(".add-route").addEventListener("click", () => {
  addPlaceToRoute(title.textContent.trim());
});

document.querySelector(".spotlight-route-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  addPlaceToRoute(title.textContent.trim());
});

document.querySelectorAll(".photo-route-btn[data-route-place]").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    addPlaceToRoute(btn.dataset.routePlace);
  });
});

document.querySelectorAll(".place-card").forEach(card => {
  const selectPlace = () => {
    const name = card.dataset.placeTitle;
    if (name) addPlaceToRoute(name);
    document.querySelector("#route").scrollIntoView({ behavior: "smooth" });
  };
  card.addEventListener("click", selectPlace);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectPlace();
    }
  });
});

function renderRoute() {
  document.querySelector("#route-count").textContent = String(route.length);
  routeEmpty.hidden = route.length > 0;
  clearRouteBtn.hidden = route.length === 0;
  routeList.replaceChildren();

  route.forEach((name, index) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = name;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-item";
    removeBtn.textContent = "Убрать";
    removeBtn.addEventListener("click", () => {
      route.splice(index, 1);
      saveRoute();
      renderRoute();
      showToast("Место удалено из маршрута");
    });

    li.append(label, removeBtn);
    routeList.appendChild(li);
  });
}

clearRouteBtn.addEventListener("click", () => {
  route = [];
  saveRoute();
  renderRoute();
  showToast("Маршрут очищен");
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

renderRoute();
