# 🚀 JavaScript Problem Set Solutions

This repository contains solutions to 4 basic coding problems implemented in **JavaScript**.  
Each problem is solved in a clean and optimized way, with comments inside the code.

---

## ⚡ Problem-1: Calculator using Class

**Description:**  
Create a small calculator using a `class` that performs **Addition, Subtraction, Multiplication, and Division**.

**Inputs:**

- `a` = double
- `b` = double
- `operation` = string (`"add"`, `"sub"`, `"mul"`, `"div"`)

**Example:**

```js
let calc = new Calculator(10.5, 2.5, "add");
console.log(calc.calculate()); // Output: 13.0
```

---

## ⚡ Problem-2: Generate Odd Number Series

**Description:**  
Generate a series of odd numbers until `a = x`.

**Examples:**

- Input: `1` → Output: `1`
- Input: `2` → Output: `1, 3`
- Input: `4` → Output: `1, 3, 5, 7`

**Logic:**

- Use formula `2 * i + 1` inside a loop.

---

## ⚡ Problem-3: Odd Number Series (Special Rule)

**Description:**  
Similar to Problem-2 but with a twist:

- If `a` is odd → generate `a` odd numbers.
- If `a` is even → generate `(a-1)` odd numbers.

**Examples:**

- Input: `3` → Output: `1, 3, 5`
- Input: `4` → Output: `1, 3, 5`
- Input: `6` → Output: `1, 3, 5, 7, 9`

---

## ⚡ Problem-4: Count Multiples

**Description:**  
Count how many numbers in the input list are divisible by numbers **1 to 9**.

**Input Example:**

```js
[1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
```

**Output:**

```js
{1: 11, 2: 8, 3: 4, 4: 4, 5: 3, 6: 2, 7: 0, 8: 1, 9: 1}
```

---

## 🛠️ Language

All problems are implemented in **JavaScript (ES6)**.  
You can run them:

- In a browser console
- Using Node.js (`node filename.js`)

---

## 📂 File Structure

```
/Mouna_MC_Interview_QA
  ├── problem1.js   # Calculator Class
  ├── problem2.js   # Odd Number Series
  ├── problem3.js   # Odd Number Series (special rule)
  ├── problem4.js   # Count Multiples
  └── README.md     # Documentation
```

---

## ✅ How to Run

1. Install [Node.js](https://nodejs.org/)
2. Save the `.js` files locally
3. Run from terminal:

```bash
node problem1.js
```

---


