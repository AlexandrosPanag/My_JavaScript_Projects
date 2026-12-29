# Change Event Handling

A small JavaScript example: editing a text field shows its new value.

## How it works

1. `document.getElementById()` selects the input and the output paragraph.
2. `onchange` runs a function once an edited value is committed, for example by pressing Enter or clicking outside the field. It does not run on every keystroke (use `oninput` for that).
3. `input.value` holds the current text, and a template literal inserts it into the message.

## Usage

Save this as `index.html` in its own folder with `change.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Change Event Handling</title>
</head>
<body>
    <input type="text" id="myInput">
    <p id="output"></p>
    <script src="change.js"></script>
</body>
</html>
```
