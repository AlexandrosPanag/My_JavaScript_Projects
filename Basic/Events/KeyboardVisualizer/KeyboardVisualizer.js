const keys = document.getElementById("keys");
const historyText = document.getElementById("history");
const recent = [];

for (const letter of "qwertyuiopasdfghjklzxcvbnm") {
  const key = document.createElement("span");
  key.id = `key-${letter}`;
  key.textContent = letter.toUpperCase();
  keys.appendChild(key);
}

function findKey(event) {
  return document.getElementById(`key-${event.key.toLowerCase()}`);
}

document.addEventListener("keydown", (event) => {
  findKey(event)?.classList.add("active");
  if (event.repeat) return;
  recent.push(event.key === " " ? "Space" : event.key);
  if (recent.length > 10) recent.shift();
  historyText.textContent = recent.join(" ");
});

document.addEventListener("keyup", (event) => {
  findKey(event)?.classList.remove("active");
});

window.addEventListener("blur", () => {
  document.querySelectorAll(".active").forEach((key) => key.classList.remove("active"));
});
