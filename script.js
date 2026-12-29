const screens = Array.from(document.querySelectorAll(".screen"));
const UNLOCK_DATE = new Date("2027-01-01T00:00:00").getTime();

function go(screenName) {
  const exists = screens.some((s) => s.dataset.screen === screenName);
  const target = exists ? screenName : "home";

  screens.forEach((s) => {
    s.classList.toggle("active", s.dataset.screen === target);
  });

  history.replaceState(null, "", `#${target}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => go(btn.dataset.go));
});

const initialHash = location.hash.slice(1);
if (initialHash) {
  go(initialHash);
}

// Параллакс фона
const layers = Array.from(document.querySelectorAll(".bg-layer")).map((el) => ({
  el,
  speed: Number(el.dataset.speed || 15),
}));

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

window.addEventListener(
  "mousemove",
  (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  },
  { passive: true }
);

function animate() {
  if (!prefersReducedMotion.matches) {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    for (let i = 0; i < layers.length; i++) {
      const { el, speed } = layers[i];
      const moveX = (-currentX * speed).toFixed(2);
      const moveY = (-currentY * speed).toFixed(2);
      el.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    }
  }
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

// Таймер на экране gifts и открытие подарка после 1 января 00:00
const timerBlock = document.getElementById("timer-block");
const giftContent = document.getElementById("gift-content");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let timer = null;

function unlockGift() {
  if (timer) clearInterval(timer);
  if (timerBlock) timerBlock.style.display = "none";
  if (giftContent) giftContent.hidden = false;
}

function updateCountdown() {
  const diff = UNLOCK_DATE - Date.now();

  if (diff <= 0) {
    unlockGift();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
  if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
  if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
timer = setInterval(updateCountdown, 1000);

const steamPlayBtn = document.getElementById("steam-play-btn");
const steamNotice = document.getElementById("steam-notice");

if (steamPlayBtn && steamNotice) {
  steamPlayBtn.addEventListener("click", () => {
    steamNotice.hidden = false;
    steamPlayBtn.textContent = "Проверь Steam ✓";
  });
}
