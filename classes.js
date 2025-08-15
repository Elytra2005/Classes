


// blueprint for person
class Person {
  constructor(name, weight) {
     this.name = name,
     this.weight = weight
  }
  
  
// in classes we dont use a : to delcare methods 
  walk() {
    console.log(this.name, "is walking");
  }
}


// blueprint for robot
// i want it to inherit the walk method from person 

class Robot extends Person{
  
   constructor(name, makeLocation, creator) {
     
     // referincing the parents constructor 
     super(name, weight);
     
     this.makeLocation = makeLocation,
     this.creator = creator;
     
   }
  
   shoot() {
     console.log(this.name, "is shooting");
   }
}


// assembling a object
const human = new Person("mahmoud", 150);
const robotDog = new Robot("mark", 300);


// methods
human.walk();
robotDog.shoot();
robotDog.walk();



