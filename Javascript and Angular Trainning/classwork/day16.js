const user = { name: "Priya" };
// Every object literal's prototype is Object.prototype
console.log(Object.getPrototypeOf(user) === Object.prototype);  // true
// user has no .toString() of its own — but it can call one!
console.log(user.toString());          
console.log(Object.prototype.hasOwnProperty("toString"));  // true
// At the END of the chain: null
console.log(Object.getPrototypeOf(Object.prototype));      