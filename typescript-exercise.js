"use strict";

// Fundamentals: variable declaration and assignment with different data types.
const courseName = "TypeScript Fundamentals";
let lessonNumber = 1;
lessonNumber = 2;

// Strings: concatenation, interpolation, and template literals.
const plainConcat = "Course: " + courseName + " | Lesson: " + lessonNumber;
const interpolated = `Now studying ${courseName} in lesson ${lessonNumber}.`;
console.log(plainConcat);
console.log(interpolated);

// Numbers and arithmetic operations.
const addResult = 12 + 8;
const subtractResult = 20 - 5;
const multiplyResult = 6 * 7;
const divideResult = 30 / 3;
const moduloResult = 22 % 5;
console.log("Arithmetic (+):", addResult);
console.log("Arithmetic (-):", subtractResult);
console.log("Arithmetic (*):", multiplyResult);
console.log("Arithmetic (/):", divideResult);
console.log("Arithmetic (%):", moduloResult);

// Boolean values and truthy/falsy checks using if/else.
const hasCompletedIntro = true;
const emptyValue = "";
if (hasCompletedIntro) {
  console.log("Truthy check: Intro has been completed.");
} else {
  console.log("Falsy check: Intro has not been completed.");
}

if (emptyValue) {
  console.log("This string is truthy.");
} else {
  console.log("This string is falsy because it is empty.");
}

// Arrays with zero-based indexes, length, and sort().
const topics = ["Variables", "Arrays", "Objects", "Dates"];
console.log("Array item at index 0:", topics[0]);
console.log("Array item at index 2:", topics[2]);
console.log("Array length:", topics.length);
topics.sort();
console.log("Sorted topics:", topics);

// Theme idea: contact list array containing objects.
const contacts = [
  { name: "Anna", age: 24, address: "Reykjavik", isStudent: true },
  { name: "Ben", age: 31, address: "Akureyri", isStudent: false },
  { name: "Klara", age: 27, address: "Selfoss", isStudent: true },
];
console.log("Contact list:", contacts);
console.log("One contact by zero-based index:", contacts[1]);
console.log("Number of contacts:", contacts.length);

// Objects: syntax, dot notation, adding/removing properties.
const classroom = {
  name: "Room A",
  seats: 20,
  hasProjector: true,
};
console.log("Object before changes:", classroom);
console.log("Dot notation property:", classroom.name);
classroom.teacher = "Sigridur"; // Add property.
console.log("Object after adding property:", classroom);
delete classroom.teacher; // Remove property.
console.log("Object after removing property:", classroom);

// Destructuring assignment from an object.
const { name: classroomName, seats } = classroom;
console.log("Destructured values:", classroomName, seats);

// Shorthand property name syntax.
const city = "Kopavogur";
const postalCode = 200;
const locationInfo = { city, postalCode };
console.log("Shorthand object:", locationInfo);

// Null, undefined, and NaN examples.
let optionalNote = null;
let notAssignedYet;
const invalidNumber = Number("not-a-number");
console.log("Null value:", optionalNote);
console.log("Undefined value:", notAssignedYet);
console.log("NaN value:", invalidNumber);

optionalNote = "Now this variable has a string value.";
notAssignedYet = "Assigned later in the program.";
console.log("Updated nullable value:", optionalNote);
console.log("Updated undefined variable:", notAssignedYet);

// Math methods: random, round, and floor.
const randomValue = Math.random() * 10;
console.log("Math.random() * 10:", randomValue);
console.log("Math.round(randomValue):", Math.round(randomValue));
console.log("Math.floor(randomValue):", Math.floor(randomValue));

// Date methods: set, get, and format.
const openedAt = new Date();
console.log("Date/time file opened:", openedAt);

const customDate = new Date();
customDate.setFullYear(2030);
customDate.setMonth(6); // July (zero-based month index).
customDate.setDate(15);
customDate.setHours(9, 30, 0);

const year = customDate.getFullYear();
const month = customDate.getMonth() + 1;
const day = customDate.getDate();
const formattedDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
console.log("Set/Get date values:", year, month, day);
console.log("Formatted custom date:", formattedDate);
