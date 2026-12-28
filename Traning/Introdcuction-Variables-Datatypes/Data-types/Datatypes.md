<p align="center"><strong>🟨 &nbsp; JAVASCRIPT FOUNDATIONS &nbsp; / &nbsp; LESSON 03</strong></p>

<h1 align="center">Data Types in JavaScript</h1>

<p align="center">Why does adding 10 and 20 sometimes give you 1020?</p>

<p align="center">
  <a href="https://github.com/vinayakmishra4/Javascript/tree/main/Traning/Introdcuction-Variables-Datatypes/Data-types/Datatypes"><strong>View the data types source code on GitHub ↗</strong></a>
</p>

<p align="center">
  <a href="#the-basics">The basics</a> ·
  <a href="#eight-data-types">Type guide</a> ·
  <a href="#checking-types">Type checks</a> ·
  <a href="#copying-values">Copying values</a> ·
  <a href="#student-profile">Practice</a> ·
  <a href="#quick-quiz">Quiz</a>
</p>

---

## The basics

A **data type** describes what kind of value JavaScript is working with. The type can change what an operation does, even when the values look identical on screen.

| What JavaScript receives | What the plus operator does | Result |
| :--- | :--- | :---: |
| Two numbers, 10 and 20 | Adds the amounts | **30** |
| Two strings, “10” and “20” | Joins the text | **1020** |
| The number 10 and the string “20” | Converts 10 to text, then joins the strings | **1020** |

Joining text is called **concatenation**. An automatic conversion from one type to another is called **type coercion**.

JavaScript is **dynamically typed**. A variable can hold a number now and text later. The type belongs to the current value.

## Eight data types

JavaScript has **seven primitive types** and **one object type**. A primitive value is immutable, which means its contents cannot change. You can still assign a different value to a variable that allows reassignment.

### The seven primitives

| Type | What it represents | Example from a student portal |
| :--- | :--- | :--- |
| **String** | Text, including digits used as labels | Student ID “0042” |
| **Number** | Ordinary integers and decimals | Exam score of 85.5 |
| **Boolean** | One of two logical states, true or false | Whether a student is signed in |
| **Undefined** | A value commonly seen when information is missing | A roll number awaiting assignment |
| **Null** | A deliberate marker for an absent value | A profile photo the student removed |
| **BigInt** | Whole numbers that can exceed the safe integer range of Number | An exact count of events in a very large archive |
| **Symbol** | A unique identifier often used as a property key | An internal key for a student record |

### Objects and collections

An **object** groups related information into named properties. A property pairs a name with a value, such as a city field containing Mumbai.

| Kind of object | What makes it useful | Example |
| :--- | :--- | :--- |
| **Plain object** | Groups named properties | A student’s city and country |
| **Array** | Keeps values in order, starting at position zero | A list of subjects |
| **Function** | Performs a task when called | Calculates an average score |

> [!TIP]
> Choose a type based on how you use the value. A score needs arithmetic, so use a number. An ID like “0042” needs its leading zeros, so use a string.

## Checking types

The **typeof** operator returns a text label for a value’s type. A few results deserve a closer look.

| Value | Label from typeof | How to interpret it |
| :--- | :--- | :--- |
| Null | object | A historical exception. Null is primitive. Check for it directly using strict equality. |
| Array | object | Arrays are objects. Use the dedicated array check, **Array.isArray**, to identify them. |
| Function | function | A function is an object that can be called. |
| NaN | number | This special Number value signals an invalid numeric result. Use **Number.isNaN** to detect it. |

> [!WARNING]
> The word “false” in a text field is a nonempty string. JavaScript treats it as true in a condition. Store a yes-or-no answer as a Boolean when it controls behavior.

## Copying values

Imagine a student dashboard that copies a score and an address into two new variables. What happens when you edit the copies?

| What gets copied | What happens after the edit |
| :--- | :--- |
| **A primitive value** such as a score | Reassigning the copied score leaves the original score unchanged. |
| **A reference to an object** such as an address | Editing the shared address changes the city shown through both references. |

A **reference** lets a variable point to an object. Two variables can point to the same object. Two separately created objects can also contain identical details and still have different identities.

---

## Student profile

### 🎓 Explore the data type inspector

The lesson project displays each student field, its value, the label from **typeof**, and a more specific type where needed.

1. Find the **profile picture** and **subjects** rows. Compare their labels before checking the detected types.
2. Select **Toggle Login Status** once. Watch which part of the login row changes.
3. Compare your observations with the expected results below.

<details>
<summary><strong>Reveal the expected results</strong></summary>

| Field | Value | Label from typeof | Detected type | Category |
| :--- | :--- | :--- | :--- | :--- |
| Profile picture | No photo selected | object | Null | Primitive |
| Subjects | HTML, CSS, JavaScript | object | Array | Object |
| Login before click | True | boolean | Boolean | Primitive |
| Login after click | False | boolean | Boolean | Primitive |

The photo and subjects share a label but belong to different categories. The login status changes its value while keeping the same type.

</details>

## Quick quiz

<details>
<summary><strong>01 · A checkout shows 50050 instead of 550. What would you check first?</strong></summary>

Check whether the price or delivery fee arrived as text. A string can make the plus operator join the digits. Validate both amounts and convert them to numbers before adding.

</details>

<details>
<summary><strong>02 · Are an empty name, a missing name, and a deliberately cleared name the same?</strong></summary>

No. An empty string is text with zero characters. A missing property usually gives undefined when read. An application can use null to record that someone deliberately cleared the field.

</details>

<details>
<summary><strong>03 · Two students have identical address details. Do they share one address object?</strong></summary>

You cannot tell from the details alone. They share an object only if both records refer to the same object. Separate objects can hold identical values.

</details>

---

<p align="center"><a href="#the-basics">↑ Back to the basics</a></p>
