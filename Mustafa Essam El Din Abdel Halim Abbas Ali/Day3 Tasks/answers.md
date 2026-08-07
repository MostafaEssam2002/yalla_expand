# Mini Event-Driven Task Manager

## Phase 1 – Closures & Scope

### Why does the `var` version of `addManyTasks` misbehave, and what does `let` fix?

The problem happens because `var` is function-scoped, so every `setTimeout` callback shares the same `i` variable. By the time the callbacks execute, the loop has already finished and `i` equals `titles.length`, so `titles[i]` is `undefined`. Using `let` fixes this because it creates a new binding for `i` in every loop iteration. As a result, each callback keeps the correct index and adds the correct task title.

---

## Phase 2 – `this`, Prototypes, and Classes

### Why does this code throw a `TypeError`?

```js
const manager = new TaskManager();
const addFn = manager.addTask;
addFn(new Task("this will break"));
```

The error occurs because `addTask` is called as a standalone function instead of as a method of `TaskManager`. In JavaScript, the value of `this` depends on how a function is called, not where it is defined. Since `addFn()` is invoked without an owning object, `this` is `undefined` (in strict mode). As a result, accessing `this.tasks` throws a `TypeError`.

---

## Fix 1 – Using `bind()`

```js
const addFn = manager.addTask.bind(manager);

addFn(new Task("Learn JS"));
```

### Explanation

`.bind()` creates a new function with `this` permanently bound to the `manager` object. It is useful when passing methods as callbacks because it preserves the correct context.

---

## Fix 2 – Wrapping the call in an Arrow Function

```js
const addFn = (task) => manager.addTask(task);

addFn(new Task("Learn JS"));
```

### Explanation

The arrow function does not have its own `this`. Instead, it simply calls `manager.addTask()`, so the method is executed with `manager` as its context.

---

## Fix 3 – Class Field Arrow Function

```js
class TaskManager {
    tasks = [];

    addTask = (task) => {
        this.tasks.push(task);
    };
}
```

### Explanation

Defining `addTask` as a class field arrow function makes `this` lexically bound to the instance. This avoids losing the context even when the method is assigned to another variable.

---

## Trade-offs

### 1. `bind()`

#### Pros

- Keeps the correct `this`.
- Good for callbacks.
- Keeps methods on the prototype.

#### Cons

- Creates a new function.
- Must remember to call `.bind()`.

---

### 2. Arrow Wrapper

#### Pros

- Very simple.
- Easy to use once.

#### Cons

- Creates a new wrapper function every time.
- Not reusable.

---

### 3. Class Field Arrow

#### Pros

- Never loses `this`.
- Great for callbacks.

#### Cons

- Every instance gets its own copy of the function.
- Uses more memory than prototype methods.

---

## Which approach would I use?

I would usually use `.bind()` when I need to pass a prototype method as a callback because it preserves the shared prototype method while fixing the `this` context. If a method is frequently used as a callback, I would consider using a class field arrow function for convenience, even though it creates a separate function for each instance.

---

## Bonus – `Task.prototype`

```js
console.log(Task.prototype);
```

### Where does `markComplete` live?

`class` is syntactic sugar over JavaScript's prototype system. The `markComplete` method is stored once on `Task.prototype`, not inside every `Task` object. All instances of `Task` share the same method through the prototype chain, which saves memory because only one copy of the function exists.

---

## Phase 3 – Async JavaScript

### Why doesn't `forEach()` work with `async/await`?

The `forEach()` method does not wait for asynchronous callbacks to finish because it does not understand or handle Promises. It starts all the async operations almost at the same time, so the `await` only pauses each individual callback, not the loop itself. As a result, the tasks are saved concurrently instead of sequentially. Using a `for...of` loop with `await` pauses each iteration until `saveTaskToServer()` completes, ensuring that every task is saved one after another in the correct order.

### Correct Sequential Version

```js
async function syncTasks() {
    const tasks = [
        { title: "Learn JS", priority: "high" },
        { title: "Learn Node", priority: "normal" },
        { title: "Learn SQL", priority: "low" }
    ];

    for (const task of tasks) {
        console.log("Start", task.title, Date.now());

        await saveTaskToServer(task);

        console.log("Saved", task.title, Date.now());
    }
}
```

---

