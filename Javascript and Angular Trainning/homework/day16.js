const arr = [1, 2, 3];

// Step 1: Get prototype of array
const proto1 = Object.getPrototypeOf(arr);
console.log(proto1);

// Step 2: Get prototype of Array prototype
const proto2 = Object.getPrototypeOf(proto1);
console.log(proto2);

// Step 3: Get prototype of Object prototype
const proto3 = Object.getPrototypeOf(proto2);
console.log(proto3);