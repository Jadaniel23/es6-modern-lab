
// ===============================
// STEP 2: var → let / const
// ===============================

let name = "John";
const age = 25;

name = "Mike"; // allowed because let is reassignable
// age = 30; ❌ not allowed (const)

console.log(`Name: ${name}, Age: ${age}`);


// ===============================
// STEP 3: Arrow Functions
// ===============================

// Old way (replaced)
// function add(a, b) {
//     return a + b;
// }

const add = (a, b) => a + b;

console.log(`Sum: ${add(5, 3)}`);


// ===============================
// STEP 4: Template Literals
// ===============================

const city = "Manila";
const country = "Philippines";

// Old way: "I live in " + city + ", " + country

const message = `I live in ${city}, ${country}`;
console.log(message);


// ===============================
// STEP 5: Destructuring, Spread, Default Params
// ===============================

// Destructuring
const student = {
    firstName: "Ana",
    lastName: "Reyes",
    grade: 90
};

const { firstName, grade } = student;

console.log(`Student: ${firstName}, Grade: ${grade}`);


// Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];

console.log("Combined Array:", arr2);


// Default Parameters
const greet = (name = "Guest") => {
    return `Hello, ${name}`;
};

console.log(greet("John"));
console.log(greet());