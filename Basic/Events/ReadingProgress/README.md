# Reading Progress Bar

A small JavaScript project: a bar that fills as you scroll a long page.

## How it works

1. `load` and `resize` set the bar to the correct width.
2. `scroll` updates it as you read.
3. A "Back to top" button appears past halfway.

## Usage

Save this as `index.html` in its own folder with `reading_progress.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Reading Progress Bar</title>
  <style>
  #bar { position: fixed; top: 0; left: 0; height: 6px; width: 0; background: orange; }
  #top { position: fixed; right: 20px; bottom: 20px; }
  </style>
</head>
<body>
<div id="bar"></div>
<div id="content"></div>
<button id="top" hidden>Back to top</button>
  <script src="reading_progress.js"></script>
</body>
</html>
```
