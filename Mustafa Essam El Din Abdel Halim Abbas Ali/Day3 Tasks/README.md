# Mini Event-Driven Task Manager

## What I Built

- Built a console-based task manager using only core JavaScript.
- Implemented task creation, updating, deletion, completion, and filtering by priority.
- Loaded tasks from a fake API using both `.then()` and `async/await`.
- Added a custom `debounce()` function to avoid sending multiple save requests.
- Implemented a simple Pub/Sub system to emit events when tasks are added, updated, removed, or completed.

## Technologies and Concepts Used

- JavaScript ES6+
- Closures
- Classes and Prototypes
- `this` binding
- Async/Await
- Promises
- Custom Debounce
- Pub/Sub 

# What Was Confusing Until It Clicked

At first, I thought that using `await` inside `forEach()` would make each asynchronous operation wait before moving to the next one. After testing it, I realized that `forEach()` does not wait for Promises and starts all async callbacks immediately. The solution was to use a `for...of` loop with `await`, which pauses each iteration until the Promise is resolved. This helped me understand the difference between asynchronous callbacks and true sequential asynchronous execution.

Another concept that became much clearer was the Pub/Sub pattern. At first, it seemed like `on()` and `emit()` were just functions calling other functions. After implementing them, I understood that they allow different parts of the application to communicate without being tightly coupled. The `TaskManager` only emits events such as `taskAdded` or `taskCompleted`, while any listener can react independently, making the code more modular and easier to extend.