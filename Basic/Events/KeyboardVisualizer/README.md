# Keyboard Visualizer

A small JavaScript project: light up on-screen letters as you type.

## How it works

1. The script creates one box for each letter.
2. `keydown` lights a box and `keyup` turns it off.
3. The last 10 keys are kept in an array.
4. A `blur` listener on the window clears stuck highlights.

## Usage

Save this as `index.html` in its own folder with `keyboard_visualizer.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Keyboard Visualizer</title>
  <style>
  #keys span { display: inline-block; padding: 10px; margin: 3px; border: 1px solid gray; }
  #keys span.active { background: gold; color: black; }
  </style>
</head>
<body>
<p>Press any letter key</p>
<div id="keys"></div>
<p id="history"></p>
  <script src="keyboard_visualizer.js"></script>
</body>
</html>
```
