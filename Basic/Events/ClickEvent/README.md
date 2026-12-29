# Click Event Handling

A small JavaScript example: clicking a button displays a message.

## How it works

1. `document.getElementById()` selects the button and the output paragraph.
2. `onclick` runs a function when the button is clicked.
3. `textContent` writes the message into the paragraph.

## Usage

Save this as `index.html` in its own folder with `click.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Click Event Handling</title>
</head>
<body>
    <button id="myButton">Click me</button>
    <p id="output"></p>
    <script src="click.js"></script>
</body>
</html>
```
