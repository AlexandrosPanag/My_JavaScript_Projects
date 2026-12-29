const input = document.getElementById("myInput");
const output = document.getElementById("output");

input.onchange = function() {
    output.textContent = `Value changed to: ${input.value}`;
};
