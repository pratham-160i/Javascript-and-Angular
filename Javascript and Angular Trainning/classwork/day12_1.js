function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Both arguments must be numbers");
  }
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

try {
  console.log(divide(10, 2));    // 5
  console.log(divide(10, 0));    // throws
  
} catch (err) {
  console.log("Caught:", err.message);
}

try {
  let a = "Hello";
  let b = "World";

  console.log(divide(a, b));
} catch (err) {
  console.log("Caught:", err.message);
}