# Click Counter

A small JavaScript project: count clicks up and down, then reset.

## How it works

1. `click` listeners sit on three buttons.
2. `add` and `subtract` share one named function, using `event.target.id` to tell them apart.
3. `textContent` shows the current count.

## Usage

Save this as `index.html` in its own folder with `click_counter.js`, then open it in a browser:

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Click Counter</title>
</head>
<body>
<button id="add">+1</button>
<button id="subtract">-1</button>
<button id="reset">Reset</button>
<h1 id="count">0</h1>
  <script src="click_counter.js"></script>
</body>
</html>
```
