# JavaScript Cheatsheet: Module 1

**Contents:** [Basics](#basics) · [Variables](#variables) · [Operators](#operators) · [Conditionals](#conditionals) · [Loops](#loops) · [Functions](#functions) · [Events](#events)


**Source & Attribution:** [Coursera](https://www.coursera.org/learn/javascript-programming-essentials/home/)


---

## Basics

```html
<!-- Inline script -->
<p id="showname"></p>
<script>
  document.getElementById('showname').textContent = 'Peter';
</script>

<!-- External file -->
<script src="script.js"></script>
```

---

## Variables

| Keyword | Scope | Reassign? | Redeclare in same scope? |
|---------|-------|-----------|--------------------------|
| `var` | Function (or global) | Yes | Yes |
| `let` | Block | Yes | No |
| `const` | Block | No | No |

```js
var num1 = 10;
let num2 = 20;
const employeeId = 120;
// employeeId = 121;  // TypeError
```

A `const` object or array can still have its contents changed.

---

## Operators

### Arithmetic

```js
let x = 15, y = 3;

x + y; // 18
x - y; // 12
x * y; // 45
x / y; // 5
x % y; // 0 (remainder)
```

### Comparison (with `a = 5`, `b = 7`)

| Operator | Meaning | Result |
|----------|---------|--------|
| `a == b` | Equal, after type conversion | `false` |
| `a === b` | Strictly equal (value and type) | `false` |
| `a != b` | Not equal | `true` |
| `a > b` | Greater than | `false` |

### Logical

| Operator | Meaning |
|----------|---------|
| `&&` | AND |
| `\|\|` | OR |
| `!` | NOT |

### Assignment and unary

```js
let count = 10;
count += 5; // 15 (count = count + 5)
count -= 5; // 10 (count = count - 5)
count++;    // 11
count--;    // 10
```

### typeof

```js
typeof 42;     // "number"
typeof 'John'; // "string"
```

---

## Conditionals

### if / else if / else

```js
const season = 'March to May';
const output = document.getElementById('seasonmessage');

if (season === 'March to May') {
  output.textContent = 'It is spring';
} else if (season === 'June to August') {
  output.textContent = 'It is summer';
} else if (season === 'September to November') {
  output.textContent = 'It is autumn';
} else {
  output.textContent = 'It is winter';
}
```

`if` statements can also be nested inside one another.

### switch

```js
const month = 'December';

switch (month) {
  case 'December':
    console.log("It's Christmas month.");
    break;
  case 'November':
    console.log("It's Thanksgiving month.");
    break;
  default:
    console.log("It's a regular month.");
}
```

### Ternary

```js
const age = 20;
const canVote = age >= 18 ? 'Yes' : 'No';
```

---

## Loops

```js
// for: known number of repeats
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// while: checks the condition first (Fibonacci up to 50)
let a = 0, b = 1;
while (a <= 50) {
  console.log(a);
  [a, b] = [b, a + b];
}

// do...while: always runs at least once
let roll = 1;
do {
  console.log('Rolled a ' + roll);
  roll++;
} while (roll < 7);
```

---

## Functions

```js
// Declaration and call
function sayHello() {
  console.log('Hello!');
}
sayHello();

// Parameters and return
function add(a, b) { // a, b are parameters
  return a + b;
}
add(3, 4); // 3, 4 are arguments

// Function expression
const sum = function (a, b) {
  return a + b;
};

// Arrow function
const multiply = (a, b) => a * b;

// IIFE: runs immediately
(function () {
  console.log('Welcome!');
})();
```

### Closure

A function remembers variables from its outer scope, even after the outer function has finished.

```js
function outer() {
  const message = 'I am from the outer function';
  return function () {
    console.log(message);
  };
}
outer()();
```

### Hoisting

```js
greet(); // Works: declarations are hoisted
function greet() {
  console.log('Hi!');
}

wave(); // ReferenceError
const wave = function () {
  console.log('Wave!');
};
```

---

## Events

| Event | Fires when |
|-------|------------|
| `click` | An element is clicked |
| `mouseover` | The pointer enters an element or its children |
| `mouseout` | The pointer leaves an element or its children |
| `keydown` | A key is pressed down |
| `change` | A changed value is committed |
| `submit` | A form is submitted |

### addEventListener (recommended)

```js
const button = document.getElementById('btn');

button.addEventListener('click', () => {
  console.log('Button clicked!');
});
```

### Other ways to attach handlers

```html
<button onclick="myFunction()">Click me</button>
```

```js
input.onkeydown = (event) => console.log(`Key pressed: ${event.key}`);
input.onchange = () => console.log(`Value: ${input.value}`);
```

### Form submission

```js
const form = document.getElementById('myForm');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page reloading

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;

  if (name === '' || email === '') {
    alert('Please fill in all fields.');
    return;
  }
  alert('Form submitted successfully!'); // demo only: nothing is sent
});
```
