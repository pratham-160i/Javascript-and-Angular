// Task1 
const item = "Laptop";
const price = 60000;
const tax = 0.18;

// Single line template literal
console.log(
  `The ${item} costs ₹${price} + ₹${price * tax} GST = ₹${price + (price * tax)}.`
);

// Multiline version
console.log(`
Item: ${item}
Price: ₹${price}
GST (18%): ₹${price * tax}
Total: ₹${price + (price * tax)}
`);

// Task2 

const scores = [88, 75, 92, 60, 45];

const [top, second, ...others] = scores;

// Object destructuring
const user = {
  name: "Anaya",
  age: 21,
  address: {
    city: "Jaipur",
    pincode: "302001"
  }
};

const {
  name,
  age: userAge,
  address: { city }
} = user;

// Logging extracted values
console.log("Top Score:", top);
console.log("Second Score:", second);
console.log("Other Scores:", others);

console.log("Name:", name);
console.log("Age:", userAge);
console.log("City:", city);


// Task 3

function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// Testing sumAll
console.log(sumAll(1, 2, 3));           // 6
console.log(sumAll(10, 20, 30, 40));   // 100
console.log(sumAll());                 // 0


// Function to join names with a separator
function joinNames(separator, ...names) {
  return names.join(separator);
}

// Testing joinNames
console.log(
  joinNames(", ", "Priya", "Aarav", "Riya")
); // Priya, Aarav, Riya

// Bonus

const defaults = {
  theme: "light",
  lang: "en",
  notifications: true
};

// User preferences
const userPrefs = {
  theme: "dark",
  fontSize: 16
};

// Merge objects using spread operator
const mergedPrefs = {
  ...defaults,
  ...userPrefs
};

// Log result
console.log(mergedPrefs);


// Bonus: reusable function
function applyPrefs(defaults, prefs) {
  return {
    ...defaults,
    ...prefs
  };
}

// Testing the function
const finalPrefs = applyPrefs(defaults, userPrefs);

console.log(finalPrefs);