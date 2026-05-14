// Task1

function safeParse(str) {
  try {
    // Try parsing the JSON string
    const result = JSON.parse(str);
    return result;
  } catch (error) {
    // Handle invalid JSON
    console.log("Invalid JSON: " + error.message);
    return null;
  }
}

// Test with valid JSON
const validJson = '{"name":"Priya"}';
console.log(safeParse(validJson));

// Test with broken JSON
const invalidJson = '{"name":"Priya"';
console.log(safeParse(invalidJson));

// Task2

function setAge(age) {
  // Check if age is a number
  if (typeof age !== "number") {
    throw new Error("Age must be a number");
  }

  // Check if age is in valid range
  if (age < 0 || age > 120) {
    throw new Error("Age must be 0–120");
  }

  // Return valid age
  return age;
}

// Test cases
try {
  console.log(setAge(25)); // Valid
} catch (error) {
  console.log(error.message);
}

try {
  console.log(setAge("twenty")); // Invalid type
} catch (error) {
  console.log(error.message);
}

try {
  console.log(setAge(200)); // Out of range
} catch (error) {
  console.log(error.message);
}

// Task3

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateEmail(email) {
  // Check if email contains "@"
  if (!email.includes("@")) {
    throw new ValidationError("Invalid email format");
  }

  return "Valid Email: " + email;
}

// Test with valid email
try {
  console.log(validateEmail("priya@example.com"));
} catch (err) {
  if (err instanceof ValidationError) {
    console.log("Validation Error:", err.message);
  } else {
    console.log("Other Error:", err.message);
  }
}

// Test with invalid email
try {
  console.log(validateEmail("priya-no-at"));
} catch (err) {
  if (err instanceof ValidationError) {
    console.log("Validation Error:", err.message);
  } else {
    console.log("Other Error:", err.message);
  }
}

// Task4

