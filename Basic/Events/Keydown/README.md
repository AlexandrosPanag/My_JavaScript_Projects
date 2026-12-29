# Keydown Event Handling

A small JavaScript example: pressing a key in a text field shows which key it was.

## How it works

1. `document.getElementById()` selects the input and the output paragraph.
2. `onkeydown` runs a function when a key is pressed while the input has focus.
3. `event.key` holds the key's value, such as `a`, `Enter` or `Shift`.
4. A template literal (backticks) inserts that value into the message.

## Usage

Save this as `index.html` in its own folder with `keydown.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Keydown Event Handling</title>
</head>
<body>
    <input type="text" id="myInput">
    <p id="output"></p>
    <script src="keydown.js"></script>
</body>
</html>
```
