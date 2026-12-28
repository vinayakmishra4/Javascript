<p align="center"><strong>🟨 &nbsp; JAVASCRIPT FOUNDATIONS &nbsp; / &nbsp; LESSON 02</strong></p>

<h1 align="center">Variables in JavaScript</h1>

<p align="center">A shopping cart remembers your quantity. How does it know what to keep and what to recalculate?</p>

<p align="center">
  <a href="https://github.com/vinayakmishra4/Javascript/tree/main/Traning/Introdcuction-Variables-Datatypes/Variables/Varaibles"><strong>View the variables source code on GitHub ↗</strong></a>
</p>

<p align="center">
  <a href="#the-basics">The basics</a> ·
  <a href="#choosing-a-keyword">Keywords</a> ·
  <a href="#scope-and-hoisting">Scope</a> ·
  <a href="#naming">Naming</a> ·
  <a href="#shopping-cart">Shopping cart</a> ·
  <a href="#quick-quiz">Quiz</a>
</p>

---

## The basics

A **variable** gives a value a name so you can use it again. Think of the quantity label on a shopping cart. The label stays the same whether the cart holds one item or three.

JavaScript calls the connection between a name and its value a **binding**. When you use the name, JavaScript looks up its current value.

| Term | Meaning | Shopping cart example |
| :--- | :--- | :--- |
| **Declaration** | Introduce a name | Give the item count the name **quantity** |
| **Initialization** | Give the variable its first value | Start with one item |
| **Reassignment** | Give the same variable a new value | Change the quantity from one to two |
| **Redeclaration** | Declare the same name again in the same scope | Try to create a second **quantity** variable in the same block |

> [!TIP]
> When a customer adds another item, update the existing quantity. You only need to declare it once.

## Choosing a keyword

**Start with const.** Choose **let** when you need to assign a new value to the same variable. You’ll also encounter **var** in older projects.

| Question | **const** | **let** | **var** |
| :--- | :---: | :---: | :---: |
| Can you reassign it? | No | Yes | Yes |
| Can you repeat the same declaration in one scope? | No | No | Yes |
| Can you omit the initial value in an ordinary declaration? | No | Yes | Yes |
| Does an ordinary block limit its scope? | Yes | Yes | No |
| What happens if you read it before its declaration runs? | ReferenceError | ReferenceError | undefined |

> [!IMPORTANT]
> **const** keeps a variable tied to the same value. If that value is an object, you can still edit its contents. Think of keeping the same shopping basket while changing what’s inside.

## Scope and hoisting

**Scope** determines where a variable is visible. JavaScript looks for a name in the current scope first, then works outward.

- **Global scope** makes a name available throughout a traditional script, including nested functions, unless a closer declaration uses the same name.
- **Function scope** keeps a name local to a function and its nested scopes.
- **Block scope** keeps a name local to a section enclosed in curly braces and its nested scopes.

**Hoisting** describes how JavaScript prepares declarations before running the statements in a scope. The source text stays in place.

JavaScript gives a new **var** binding the initial value **undefined**. A **let** or **const** binding stays uninitialized until execution reaches its declaration. This waiting period is the **temporal dead zone**. Reading the variable during that time causes a **ReferenceError**.

## Naming

Choose names that explain what a value represents. In **camelCase**, the first word starts with a lowercase letter and each later word starts with a capital letter.

| Vague name | Clearer name | What it tells you |
| :--- | :--- | :--- |
| **p** | **unitPrice** | Price of one item |
| **n** | **quantity** | Number of items in the cart |
| **result** | **cartTotal** | Amount the customer pays |

Names are case-sensitive. They can start with a letter, an underscore, or a dollar sign. Digits can follow the first character. Avoid spaces, hyphens, and reserved words such as **class**.

---

## Shopping cart

### 🎧 Wireless headphones · ₹1,500 per pair

The cart starts with one pair. Each click changes the quantity, and the page calculates the total again. The minimum quantity is one.

| Customer action | Quantity | Unit price | Cart total |
| :--- | :---: | ---: | ---: |
| Open the page | 1 | ₹1,500 | ₹1,500 |
| Add one pair | 2 | ₹1,500 | ₹3,000 |
| Add another pair | 3 | ₹1,500 | **₹4,500** |
| Remove one pair | 2 | ₹1,500 | ₹3,000 |
| Reset the cart | 1 | ₹1,500 | ₹1,500 |

### Which values need to change?

| Value | Keyword | Reason |
| :--- | :---: | :--- |
| Unit price | **const** | The price stays fixed throughout this exercise. |
| Quantity | **let** | Each click can assign a new count to the same variable. |
| Cart total | **const** | Each run of the update function creates a fresh local total. |

**Why calculate the total again?** If the cart remembers a quantity of three but still displays ₹3,000, the two values disagree. Calculating the total from the current quantity and unit price keeps them in sync.

## Quick quiz

<details>
<summary><strong>01 · If the total changes, why can it use const?</strong></summary>

Each call to the update function creates its own local variable. One call calculates ₹3,000 and the next calculates ₹4,500. Neither call reassigns its own total.

</details>

<details>
<summary><strong>02 · You copy a quantity of two into a second variable, then increase the original to three. What does the copy hold?</strong></summary>

It still holds **two**. Copying a number gives the second variable its own value. Later changes to the original do not update the copy.

</details>

<details>
<summary><strong>03 · What happens if you read a let variable before its declaration runs?</strong></summary>

JavaScript raises a **ReferenceError** because the variable is still in the temporal dead zone. Move the declaration above the first place you use the variable.

</details>

---

<p align="center"><a href="#the-basics">↑ Back to the basics</a></p>
