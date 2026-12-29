# Mouseover Event Handling

A small JavaScript example: hovering over a `div` displays a message.

## How it works

1. `document.getElementById()` selects the `div` and the output paragraph.
2. `onmouseover` runs a function when the pointer moves over the `div`.
3. `textContent` writes the message into the paragraph.

## Usage

Save this as `index.html` in the same folder as `mouseover.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Mouseover Event Handling</title>
</head>
<body>
    <div id="myDiv">Hover over me</div>
    <p id="output"></p>
    <script src="mouseover.js"></script>
</body>
</html>
```

The message stays after the pointer leaves. To clear it, add this to `mouseover.js`:

```js
div.onmouseout = function() {
    output.textContent = "";
};
```
