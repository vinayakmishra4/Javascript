<p align="center"><strong>🟨 &nbsp; JAVASCRIPT FOUNDATIONS &nbsp; / &nbsp; LESSON 01</strong></p>

<h1 align="center">Introduction to JavaScript</h1>

<p align="center">How does a single click change a webpage without reloading it?</p>

<p align="center">
  <a href="https://github.com/vinayakmishra4/Javascript/tree/main/Traning/Introdcuction-Variables-Datatypes/Introduction-to-js/Introdcution-to-js"><strong>View the lesson code on GitHub ↗</strong></a>
</p>

<p align="center">
  <a href="#the-basics">The basics</a> ·
  <a href="#behind-the-click">Behind the click</a> ·
  <a href="#syntax">Syntax</a> ·
  <a href="#practice">Practice</a> ·
  <a href="#quick-quiz">Quick quiz</a>
</p>

---

## The basics

**JavaScript (JS)** is a programming language that lets websites respond to your actions. When you add a book to a shopping cart, JavaScript can update the item count and recalculate the total while you keep browsing.

On a welcome page, three technologies work together to turn a click into a greeting.

| Technology | Job | On the welcome page |
| :--- | :--- | :--- |
| **HTML** | Structure | Adds a heading, a message, and a button |
| **CSS** | Appearance | Centers the card and gives the button its blue background |
| **JavaScript** | Behavior | Updates the greeting and turns the button green when you click |

## Behind the click

A **JavaScript engine** reads and runs JavaScript. Chrome uses V8, Firefox uses SpiderMonkey, and Safari uses JavaScriptCore.

The browser gives JavaScript access to the **Document Object Model (DOM)**, a map of the page’s elements. JavaScript uses this map to find the button and change the greeting.

| Step | What happens |
| :---: | :--- |
| **01** | The browser reads the HTML and builds the DOM. |
| **02** | JavaScript finds the button and registers an **event listener**, a function that runs when a specific action occurs. |
| **03** | You click the button. The browser runs the listener. |
| **04** | JavaScript changes the text and button color. The browser displays the updates. |

### Where does JavaScript run?

In a browser, JavaScript can update what you see. On a server, it can check stock and save your order. **Node.js** is a runtime, an environment that lets JavaScript run outside a browser.

### Three ways to add JavaScript to a page

| Approach | Location | Useful for |
| :--- | :--- | :--- |
| **Inline** | Inside an HTML element’s attributes | Tiny demonstrations |
| **Internal** | In a dedicated script section of the HTML document | Single-page exercises |
| **External** | In a separate file linked from the HTML document | Sharing behavior across pages |

> [!TIP]
> Use an external file when several pages need the same behavior. You can then update the script in one place.

## Syntax

**Syntax** means the rules for writing instructions in a language.

- **Capitalization matters.** Changing a single letter from lowercase to uppercase can refer to a different name.
- **Quotes mark text.** A calculation inside quotes stays as written. Without quotes, JavaScript can calculate the result.
- **Comments explain intent.** They help readers understand a decision without changing what the program does.

**ECMAScript** is the standard that defines JavaScript’s language rules. **ES6** refers to the 2015 edition.

---

## Practice

### 🖱️ Interactive welcome page

Open the welcome page in your browser. In the browser’s developer tools, open the **Console**, where you can see messages and errors from the program.

1. Read the heading and note the button color.
2. Select **Click Me** and watch the page change.
3. Check the Console for a new message.

<details>
<summary><strong>Compare your results with the expected changes</strong></summary>

| Element | Before | After |
| :--- | :--- | :--- |
| Heading | Hello World! | Welcome to JavaScript! |
| Message | Click the button to see JavaScript in action. | You just ran your first JavaScript interaction. |
| Button | 🔵 Click Me | 🟢 Success! |
| Console | No click message yet | Button clicked successfully! |

</details>

<details>
<summary><strong>Nothing happened? Check these three things</strong></summary>

- Look for errors in the Console.
- Check that the HTML points to the correct JavaScript file.
- Make sure the button’s ID, its unique name on the page, matches the ID the script looks for. Check capitalization too.

</details>

## Quick quiz

**You click the button twice. The greeting looks the same after the second click. Did the listener run again?**

<details>
<summary><strong>Reveal the answer</strong></summary>

Yes. In this lesson, each click runs the listener. The second click sets the same greeting and color again, so the page looks unchanged. Check the Console for a second message. Some browsers group identical messages and show a count of two.

</details>

---

<p align="center"><a href="#the-basics">↑ Back to the basics</a></p>
