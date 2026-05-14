// Task 1
// Predict the output BEFORE running:
//
// user.greet();  -> "Priya"
// g();           -> undefined (or error in strict mode)

const user = {
  name: "Priya",

  greet() {
    console.log(this.name);
  }
};

user.greet();

const g = user.greet;
g();

/*
Explanation:
When user.greet() is called, "this" refers to the user object.

But when we store the method in:
const g = user.greet;

and then call:
g();

it becomes a normal function call, not a method call.
So "this" no longer points to the user object.

In browsers, this may become the global object (window),
where name is undefined.

In strict mode, "this" becomes undefined.
*/


// ---------------------------------------------------
// Task 2
// Fix it Three Ways
// ---------------------------------------------------

const counter = {
  count: 0,

  inc() {
    this.count++;
    console.log(this.count);
  }
};

// Problem
const bad = counter.inc;

// bad(); // TypeError or wrong "this"


// 1. Fix using bind()
const fix1 = counter.inc.bind(counter);

fix1(); // 1
fix1(); // 2


// 2. Fix using arrow function
const fix2 = () => counter.inc();

fix2(); // 3
fix2(); // 4


// 3. Fix by calling through the object
const fix3 = function () {
  counter.inc();
};

fix3(); // 5
fix3(); // 6


// ---------------------------------------------------
// Task 3
// Another Example
// ---------------------------------------------------

const user2 = {
  name: "Priya",

  greet() {
    console.log(this.name);
  }
};

user2.greet(); // Priya

const greetFn = user2.greet;

greetFn(); // undefined (or error in strict mode)