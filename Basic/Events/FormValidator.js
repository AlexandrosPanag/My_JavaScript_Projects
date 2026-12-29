const form = document.getElementById("form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const strength = document.getElementById("strength");
const message = document.getElementById("message");

function check(field) {
  const valid = field === email
    ? field.value !== "" && field.validity.valid
    : field.value.length >= 8;
  field.classList.toggle("invalid", !valid);
  return valid;
}

for (const field of [email, password]) {
  field.addEventListener("blur", () => check(field));
  field.addEventListener("change", () => check(field));
  field.addEventListener("focus", () => message.textContent = "");
}

password.addEventListener("input", () => {
  const rules = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/];
  strength.value = rules.filter((rule) => rule.test(password.value)).length;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = [check(email), check(password)];
  message.textContent = results.every(Boolean)
    ? "Form looks good!"
    : "Enter a valid email and a password of 8+ characters.";
});
