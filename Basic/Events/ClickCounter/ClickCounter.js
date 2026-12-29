const countText = document.getElementById("count");
let count = 0;

function show() {
  countText.textContent = count;
}

function changeCount(event) {
  count += event.target.id === "add" ? 1 : -1;
  show();
}

document.getElementById("add").addEventListener("click", changeCount);
document.getElementById("subtract").addEventListener("click", changeCount);
document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  show();
});
