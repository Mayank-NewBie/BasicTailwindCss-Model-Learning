# YappiCSS ⚡

A lightweight utility-first CSS library inspired by TailwindCSS.

## 📌 About The Project

YappiCSS is a small experimental CSS utility library created for learning how utility-first frameworks like TailwindCSS work internally.

Instead of writing traditional CSS stylesheets, YappiCSS allows developers to apply styling directly through predefined utility classes in HTML.

This project was built mainly to understand:

* How utility CSS frameworks work
* How JavaScript can dynamically apply CSS styles
* How class-based styling systems are structured

---

## 🚀 Features

* Utility-first CSS approach
* Lightweight and simple
* Beginner friendly
* Built using **JavaScript + CSS**
* Inspired by **TailwindCSS concepts**

---

## 📂 Project Structure

```
project-folder
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ How It Works

The library scans HTML elements for classes that start with a custom prefix.

Example prefix:

```
yappi-
```

The JavaScript then maps those classes to predefined CSS styles and applies them dynamically.

Example mapping:

```javascript
const yappiClasses = {
  "yappi-bg-red": "background-color:red",
  "yappi-color-red": "color:red"
}
```

---

## 💡 Example Usage

```html
<div class="yappi-bg-red yappi-color-red">
  Hello World
</div>
```

Output:

* Background becomes red
* Text color becomes red

---

## 🧠 What I Learned

While building this project, I learned:

* Utility-first CSS architecture
* DOM manipulation using JavaScript
* Class parsing in JavaScript
* How frameworks like TailwindCSS generate styles
* How CSS can be applied dynamically

---



## ⭐ Acknowledgements

Inspired by the amazing utility-first framework **TailwindCSS**.
