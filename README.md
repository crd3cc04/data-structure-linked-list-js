# 🔗 Linked List Data Structure (JavaScript)

A full, from‑scratch implementation of a **Singly Linked List** in JavaScript, complete with Jest tests and clean documentation. This project demonstrates deeper CS fundamentals and pointer‑based data structure logic.

---

## 🧱 Features

- `append()` — Add to the end  
- `prepend()` — Add to the beginning  
- `insertAt()` — Insert at a specific index  
- `removeAt()` — Remove at a specific index  
- `find()` — Locate a node by value  
- `size()` — Get list length  
- `toArray()` — Convert list to a normal array  

---

## 🛠️ Implementation

```js
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
```

(Full implementation in `src/linkedList.js`)

---

## 🧪 Running Tests

```bash
npm test
```

Expected output:

```
PASS  tests/linkedList.test.js
```

---

## 📊 Time & Space Complexity

| Operation | Time | Space |
|----------|------|--------|
| append   | O(n) | O(n)   |
| prepend  | O(1) | O(n)   |
| insertAt | O(n) | O(n)   |
| removeAt | O(n) | O(n)   |
| find     | O(n) | O(n)   |
| size     | O(1) | O(1)   |

---

## 🚀 Why This Project Matters

Linked Lists demonstrate:

- pointer manipulation  
- node traversal  
- dynamic memory structure  
- interview‑level reasoning  
- clean algorithmic thinking  

A strong addition to any engineering portfolio.
# data-structure-linked-list-js