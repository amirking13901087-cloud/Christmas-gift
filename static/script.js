const giftButton = document.getElementById("giftButton");
const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const hint = document.getElementById("hint");
const snow = document.getElementById("snow");

function revealLetter() {
  giftButton.classList.add("open");
  letter.classList.add("visible");
  letter.setAttribute("aria-hidden", "false");
  hint.textContent = "یه نامه کوچولو فقط برای تو ❤️";
  openLetter.textContent = "نامه‌ات باز شد ♥";
  setTimeout(() => {
    letter.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 250);
}

giftButton.addEventListener("click", revealLetter);
openLetter.addEventListener("click", revealLetter);

// Create a gentle snowfall effect.
for (let i = 0; i < 45; i++) {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = Math.random() > 0.5 ? "❄" : "•";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (8 + Math.random() * 12) + "px";
  flake.style.animationDuration = (7 + Math.random() * 9) + "s";
  flake.style.animationDelay = (Math.random() * 10) + "s";
  snow.appendChild(flake);
}
