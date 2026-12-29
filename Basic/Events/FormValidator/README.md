# Sign-up Form Validator

A small JavaScript project: check an email and password before submitting.

## How it works

1. `focus` highlights the active field through CSS, while `blur` and `change` check it.
2. `input` updates the password strength meter on every edit.
3. `submit` calls `event.preventDefault()` and shows the result. Nothing is sent anywhere.

## Usage

Save this as `index.html` in its own folder with `form_validator.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Sign-up Form Validator</title>
  <style>
  input:focus { background: lightyellow; color: black; }
  input.invalid { border: 2px solid red; }
  </style>
</head>
<body>
<form id="form" novalidate>
  <p><input type="email" id="email" placeholder="Email"></p>
  <p><input type="password" id="password" placeholder="Password"></p>
  <meter id="strength" min="0" max="4" value="0"></meter>
  <p><button>Sign up</button></p>
</form>
<p id="message"></p>
  <script src="form_validator.js"></script>
</body>
</html>
```
