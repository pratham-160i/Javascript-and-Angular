// parent object
const vehicle = {
  start() {
    console.log(this.name + " starting");
  }
};

// child objects
const car = Object.create(vehicle);
car.name = "Tata Nexon";

const bike = Object.create(vehicle);
bike.name = "Royal Enfield";

// calling method
car.start();
bike.start();

// prototype check
console.log(
  Object.getPrototypeOf(
    Object.getPrototypeOf(car)
  )
);

// property check
console.log(car.hasOwnProperty("name"));
console.log(car.hasOwnProperty("start"));

console.log("name" in car);
console.log("start" in car);