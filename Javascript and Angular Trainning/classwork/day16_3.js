onst grandparent = { lastName: "Sharma" };
const parent      
= Object.create(grandparent);
parent.firstName  = "Priya";
const child       
= Object.create(parent);
child.age         
// READ — walks up
= 5;
console.log(child.age);        
// 5         
//← own
console.log(child.firstName);  // "Priya"   ← from parent
console.log(child.lastName);   
// "Sharma"  ← from grandparent
console.log(child.toString);   
// ƒ         
//← from 
Object.prototype (one more step)
// WRITE — creates an own property; the prototype is untouched
child.firstName = "Anaya";
console.log(child.firstName);          
console.log(parent.firstName); 