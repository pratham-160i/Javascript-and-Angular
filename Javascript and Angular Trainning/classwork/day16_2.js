const animal = {
eat() { console.log(`${this.name} is eating`); },
sleep() { console.log(`${this.name} is sleeping`); },
};
// dog inherits from animal
const dog = Object.create(animal);
dog.name = "Bruno";
dog.eat();      
dog.sleep();    
// "Bruno is eating"     
// "Bruno is sleeping"   ← same path
// Confirm the link
console.log(Object.getPrototypeOf(dog) === animal);   // true
// Own properties vs inherited
console.log(dog.hasOwnProperty("name"));    
console.log(dog.hasOwnProperty("eat"));   