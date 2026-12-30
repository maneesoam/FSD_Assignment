const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on("greet", (name) => console.log(`Hello, ${name}!`));
emitter.on("exit", () => console.log("Exit event received. Goodbye!"));
emitter.emit("greet", "Student");
emitter.emit("exit");

// Simulate DOM-like events in Node.js
const button = new EventEmitter();
button.on("click", () => console.log("Button click event handled."));
button.on("submit", (form) => console.log(`${form} form submitted.`));
button.emit("click");
button.emit("submit", "Student Registration");

// Event loop
console.log("\nEvent loop demonstration starts");
console.log("1. Synchronous code");
setTimeout(() => console.log("4. setTimeout callback"), 0);
setImmediate(() => console.log("5. setImmediate callback"));
process.nextTick(() => console.log("3. process.nextTick callback"));
console.log("2. Synchronous code ends");
console.log("Note: setTimeout(0) and setImmediate ordering can vary by context.");
