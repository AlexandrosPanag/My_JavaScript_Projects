const div = document.getElementById("myDiv");
const output = document.getElementById("output");

div.onmouseover = function() {
    output.textContent = "Mouse over the div!";
};
