const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5, 6];

const person = { name: "Kachi", age: 20 };
const updatedPerson = { ...person, country: "Nigeria" };

console.log(moreNumbers);
console.log(updatedPerson);
