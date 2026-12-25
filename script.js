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
    image: "assets/pokrovskaya.jpg",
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

const tabs = document.querySelectorAll(".category");
const title = document.querySelector("#spot-title");
const pill = document.querySelector("#spot-pill");
const sub = document.querySelector("#spot-sub");
const description = document.querySelector("#spot-description");
const spotImage = document.querySelector("#spot-image");
const toast = document.querySelector(".toast");
let toastTimer;
let route = [];

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-selected", "false");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  const item = data[tab.dataset.category];
  pill.textContent = item.pill;
  title.textContent = item.title;
  sub.textContent = item.sub;
  description.textContent = item.description;
  spotImage.src = item.image;
  spotImage.alt = item.alt;
}));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
document.querySelector(".add-route").addEventListener("click", () => {
  const name = title.textContent;
  if (!route.includes(name)) {
    route.push(name);
    renderRoute();
    showToast("Место добавлено в твой маршрут");
  } else showToast("Это место уже есть в маршруте");
});
function renderRoute() {
  document.querySelector("#route-count").textContent = route.length;
  document.querySelector("#route-empty").hidden = route.length > 0;
  document.querySelector("#route-list").innerHTML = route.map(name => `<li>${name}</li>`).join("");
  document.querySelector("#clear-route").hidden = route.length === 0;
}
document.querySelector("#clear-route").addEventListener("click", () => {
  route = [];
  renderRoute();
  showToast("Маршрут очищен");
});
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));