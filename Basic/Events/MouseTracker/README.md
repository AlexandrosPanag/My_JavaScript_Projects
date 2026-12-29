# Mouse Tracker

A small JavaScript project: show the pointer position inside a box that changes colour.

## How it works

1. `mouseover` and `mouseout` change the box colour.
2. `mousemove` runs as the pointer moves.
3. `event.offsetX` and `event.offsetY` give the position inside the box.

## Usage

Save this as `index.html` in its own folder with `mouse_tracker.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Mouse Tracker</title>
  <style>
  #box { width: 300px; height: 200px; background: lightcoral; }
  </style>
</head>
<body>
<div id="box"></div>
<p id="output">Move over the box</p>
  <script src="mouse_tracker.js"></script>
</body>
</html>
```
