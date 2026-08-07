## When would you use debounce in a real app?

### 1. Search Input

I would use debounce in a search input. Without debounce, every keystroke would trigger a new API request, which increases server load and sends many unnecessary requests. With debounce, the application waits until the user stops typing for a short period before sending a single request with the final search query.

### 2. Auto-Save Drafts

Another common use case is auto-saving drafts in applications like Google Docs or email clients. Without debounce, the application would save the document after every keystroke. With debounce, it waits until the user pauses typing before saving the draft, reducing unnecessary network requests and improving performance.

---

## What's the difference between debounce and throttle?

**Debounce** delays the execution of a function until a specified amount of time has passed since the last call. It is useful when you only want the final action after the user stops triggering events, such as a search input or auto-saving a document.

**Throttle**, on the other hand, limits how often a function can be executed. Instead of waiting for events to stop, it ensures the function runs at most once within a given time interval. This is useful for high-frequency events like scrolling, resizing the window, or tracking mouse movement.

 

 