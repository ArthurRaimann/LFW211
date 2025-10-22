"use strict";

// function prefixer(greeting) {
//   return function (name) {
//     return `${greeting}${name}`;
//   };
// }

const prefixer = (greeting) => {
  return (name) => {
    return `${greeting}${name}`;
  };
};

const sayHiTo = prefixer("Hello ");
const sayByeTo = prefixer("Goodbye ");
console.log(sayHiTo("Dave")); // prints 'Hello Dave'
console.log(sayHiTo("Annie")); // prints 'Hello Annie'
console.log(sayByeTo("Dave")); // prints 'Goodbye Dave'

// console.log("Hello from app.js");
// const firstOne = {
//   name: "First One",
//   sayHello: function () {
//     console.log(`Hello from ${this.name}`);
//   },
//   sayHelloArrow: () => {
//     console.log(`Hello from ${this.name}`);
//   },

//   secondOne: {
//     name: "Second One",
//     sayHello: function () {
//       console.log(`Hello from ${this.name}`);
//     },
//     sayHelloArrow: () => {
//       console.log(`Hello from ${this.name}`);
//     },
//   },

//   sayHelloWithThis: function () {
//     this.sayHello();
//     this.secondOne.sayHello();
//   },

//   sayHelloWithThisArrow: function () {
//     this.sayHelloArrow();
//     this.secondOne.sayHelloArrow();
//   },
// };

// const sayHelloFromOutside = firstOne.sayHelloWithThis.bind(firstOne);
// const sayHelloFromOutsideArrow = firstOne.sayHelloWithThisArrow.bind(firstOne);

// console.log("sayHelloFromOutside");
// sayHelloFromOutside();
// console.log("sayHelloFromOutsideArrow");
// sayHelloFromOutsideArrow(); // undefined

// console.log("\n");
// console.log("Calling sayHelloWithThis");
// firstOne.sayHelloWithThis();

// console.log("Calling sayHelloWithThisArrow");
// firstOne.sayHelloWithThisArrow();

// console.log("Calling End");

// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   sayHello() {
//     console.log(`Hello from ${this.name}`);
//   }

//   sayHelloArrow = () => {
//     console.log(`Hello from ${this.name}`);
//   };
// }

// const person = new Person("John");

// person.sayHello();

// const greeting = person.sayHello.bind(person);
// greeting();

// const greetingArrow = person.sayHelloArrow;
// greetingArrow();
