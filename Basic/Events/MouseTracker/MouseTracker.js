const box = document.getElementById("box");
const output = document.getElementById("output");

box.addEventListener("mouseover", () => box.style.background = "gold");
box.addEventListener("mouseout", () => box.style.background = "lightcoral");
box.addEventListener("mousemove", (event) => {
  output.textContent = `X: ${event.offsetX}, Y: ${event.offsetY}`;
});
