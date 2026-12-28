# 🪪 Student Identity Card

**Assignment 01** · 🟢 Beginner · JavaScript Variables & Data Types

[View the JavaScript source on GitHub ↗](https://github.com/vinayakmishra4/Javascript/blob/main/Assigment/Variables-Data-Types/Beginner-Student-Identity-Card/script.js)

## 🎯 Objective

Build a student identity card from three answers and explore how JavaScript represents six pieces of student information. The browser console shows the card first, followed by the data type of each field.

## ✍️ Sample input

The browser asks for these details in order.

| Prompt | Example response |
| :--- | :--- |
| Enter the student name | Vinayak Mishra |
| Enter the student age | 21 |
| Enter the college name | ABC University |

The card starts with an enrolled student, no placement company and a final grade that has yet to be recorded.

## 🎓 Student identity card

> **Vinayak Mishra**  
> ABC University · Age 21  
> 🟢 Enrolled

The table pairs each value from the sample card with its result in the console’s data type report.

| Field | Displayed value | Reported type |
| :--- | :--- | :--- |
| Student name | Vinayak Mishra | string |
| Age | 21 | number |
| College name | ABC University | string |
| Is enrolled | true | boolean |
| Placement company | null | object |
| Final grade | undefined | undefined |

## 🔍 What to notice

- **Age** starts as text in the browser prompt. The program converts it to a number before storing it.
- **Enrollment** uses a Boolean because the status has two possible values, true and false.
- **Placement company** uses null to show that the student has no placement.
- **Final grade** is explicitly set to undefined to represent a grade that has yet to be recorded.

> [!NOTE]
> JavaScript reports the type of null as **object** for historical reasons. The value itself is still a primitive.

## 🧠 Check your understanding

1. Why do the student’s name and age have different data types even though both come from browser prompts?
2. What does each missing value tell you about the student’s placement and grade?
3. How does explicitly assigning undefined differ from declaring a variable without an initial value?
