# Event-Driven User Registration with Node.js EventEmitter

## Objective

Build a simple event-driven user registration workflow using Node.js's built-in `EventEmitter` to understand the Publish/Subscribe (Pub/Sub) pattern.

---

# Event Flow

```text
Application Starts
        │
        ▼
Register Event Listeners
        │
        ▼
User Registration
        │
emit("userRegistered")
        │
        ▼
Create Profile
        │
emit("profileCreated")
        │
 ┌──────────────┐
 ▼              ▼
Send Welcome    Give Signup
Email           Bonus
```

If any step fails:

```text
emit("error")
        │
        ▼
Error Listener
```

---

# Key Learnings (Revision Notes)

## 1. EventEmitter

* Used to implement the **Publish/Subscribe (Pub/Sub)** pattern.
* Allows different modules to communicate without directly depending on each other.
* Commonly used in Node.js internals (Streams, HTTP Server, File System, Child Processes).

---

## 2. Core Methods

| Method                  | Purpose                             |
| ----------------------- | ----------------------------------- |
| `on(event, listener)`   | Register a listener for an event    |
| `emit(event, data)`     | Trigger an event with optional data |
| `once(event, listener)` | Listener executes only once         |
| `off(event, listener)`  | Remove a listener                   |

---

## 3. Event Chaining

One event can trigger another.

Example:

```text
userRegistered
      │
      ▼
createProfile()
      │
      ▼
profileCreated
```

This creates a workflow instead of calling functions directly.

---

## 4. Shared EventEmitter

Create **one shared EventEmitter instance** and import it wherever needed.

✅ Correct:

```text
eventEmitter.js
      │
      ├── userRegistration.js
      ├── eventListener.js
      └── createProfile.js
```

❌ Incorrect:

Creating `new EventEmitter()` inside every file results in different emitters that cannot communicate.

---

## 5. Register Listeners Once

Listeners should be registered during application startup.

```text
Application Start
      │
Register Listeners
      │
Emit Events
```

Avoid registering listeners inside functions that are called repeatedly.

---

## 6. Passing Data

Pass required data while emitting events.

```js
emit("userRegistered", userDetails);
```

Listeners receive the same data.

---

## 7. Error Handling

* Emit an `"error"` event when something goes wrong.
* Handle it using a dedicated error listener.
* Emit meaningful error messages or `Error` objects.

---

## 8. Benefits of Event-Driven Design

* Loose coupling between modules.
* Easy to extend by adding new listeners.
* Cleaner and more maintainable architecture.
* New functionality can be added without modifying existing code.

---

# Project Structure

```text
src/
├── index.js
├── eventEmitter.js
├── eventListener.js
├── userRegistration.js
├── createProfile.js
├── sendWelcomeEmail.js
└── giveSignupBonus.js
```

---

# Concepts Covered

* Event-Driven Architecture
* Publish/Subscribe Pattern
* EventEmitter
* Custom Events
* Event Chaining
* Multiple Listeners
* Shared EventEmitter Instance
* Error Events
* Modular Code Organization

---

# Real-World Use Cases

* User Registration
* Order Processing
* Payment Workflow
* Email Notifications
* Inventory Management
* Logging & Analytics
* Background Jobs

---

## Key Takeaway

**Emit events instead of directly calling unrelated modules.**
Publish an event when something happens, and let interested modules subscribe and react independently. This keeps applications modular, scalable, and easier to maintain.
