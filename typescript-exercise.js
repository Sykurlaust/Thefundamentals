"use strict";

// Helpers: create sections and lines so each result appears on the page.
const app = document.getElementById("app");

function addSection(title) {
  const card = document.createElement("article");
  card.className = "card";

  const heading = document.createElement("h2");
  heading.textContent = title;

  card.appendChild(heading);
  app.appendChild(card);
  return card;
}

function addLine(section, label, value) {
  const p = document.createElement("p");
  p.className = "line";
  p.innerHTML = `<strong>${label}</strong>: ${value}`;
  section.appendChild(p);
}

// Fundamentals: variable declaration and assignment.
const fundamentalsSection = addSection("Fundamentals, Variables, and Strings");
const courseName = "TypeScript Fundamentals";
let lessonNumber = 1;
lessonNumber = 2;
const plainConcat = "Course: " + courseName + " | Lesson: " + lessonNumber;
const interpolated = `Now studying ${courseName} in lesson ${lessonNumber}.`;
console.log(plainConcat);
console.log(interpolated);
addLine(fundamentalsSection, "Concatenation", plainConcat);
addLine(fundamentalsSection, "Interpolation", interpolated);

// Numbers and arithmetic operations.
const mathOpsSection = addSection("Numbers and Arithmetic Operations");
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
addLine(mathOpsSection, "12 + 8", addResult);
addLine(mathOpsSection, "20 - 5", subtractResult);
addLine(mathOpsSection, "6 * 7", multiplyResult);
addLine(mathOpsSection, "30 / 3", divideResult);
addLine(mathOpsSection, "22 % 5", moduloResult);

// Boolean values and if/else truthy/falsy checks.
const ifSection = addSection("Booleans and Truthy/Falsy with If/Else");
const hasCompletedIntro = true;
const emptyValue = "";
const introMessage = hasCompletedIntro
  ? "Truthy check: Intro has been completed."
  : "Falsy check: Intro has not been completed.";
const emptyMessage = emptyValue
  ? "This string is truthy."
  : "This string is falsy because it is empty.";
console.log(introMessage);
console.log(emptyMessage);
addLine(ifSection, "Boolean if/else", introMessage);
addLine(ifSection, "Empty string check", emptyMessage);

// Arrays: zero-based indexes, length, and sort().
const arraySection = addSection("Arrays, Indexes, Length, and Sort");
const topics = ["Variables", "Arrays", "Objects", "Dates"];
const topicAtZero = topics[0];
const topicAtTwo = topics[2];
const topicCount = topics.length;
topics.sort();
console.log("Array item at index 0:", topicAtZero);
console.log("Array item at index 2:", topicAtTwo);
console.log("Array length:", topicCount);
console.log("Sorted topics:", topics);
addLine(arraySection, "Item at index 0", topicAtZero);
addLine(arraySection, "Item at index 2", topicAtTwo);
addLine(arraySection, "Array length", topicCount);
addLine(arraySection, "Sorted array", topics.join(", "));

// Theme: contact list array with objects.
const contactsSection = addSection("Contact List Theme (Array of Objects)");
const contacts = [
  { name: "Anna", age: 24, address: "Reykjavik", isStudent: true },
  { name: "Ben", age: 31, address: "Akureyri", isStudent: false },
  { name: "Klara", age: 27, address: "Selfoss", isStudent: true },
];
console.log("Contact list:", contacts);
console.log("One contact by zero-based index:", contacts[1]);
console.log("Number of contacts:", contacts.length);
addLine(contactsSection, "Number of contacts", contacts.length);
addLine(contactsSection, "Selected contact (index 1)", `${contacts[1].name}, ${contacts[1].age}`);

const contactsContainer = document.createElement("div");
contactsContainer.className = "contacts";
contacts.forEach((contact) => {
  const card = document.createElement("div");
  card.className = "contact";
  card.innerHTML = `<strong>${contact.name}</strong><br>Age: ${contact.age}<br>Address: ${contact.address}<br>Student: ${contact.isStudent}`;
  contactsContainer.appendChild(card);
});
contactsSection.appendChild(contactsContainer);

// Objects: create object, dot notation, add/remove properties, output specific properties.
const objectSection = addSection("Objects: Create, Add, Remove, Output");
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
addLine(objectSection, "Classroom name", classroom.name);
addLine(objectSection, "Classroom seats", classroom.seats);
addLine(objectSection, "Has projector", classroom.hasProjector);

// Destructuring assignment and shorthand property syntax.
const syntaxSection = addSection("Destructuring and Shorthand Object Syntax");
const { name: classroomName, seats } = classroom;
const city = "Kopavogur";
const postalCode = 200;
const locationInfo = { city, postalCode };
console.log("Destructured values:", classroomName, seats);
console.log("Shorthand object:", locationInfo);
addLine(syntaxSection, "Destructured name", classroomName);
addLine(syntaxSection, "Destructured seats", seats);
addLine(syntaxSection, "Shorthand object", JSON.stringify(locationInfo));

// Null, undefined, and NaN examples.
const nullSection = addSection("Null, Undefined, and NaN");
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
addLine(nullSection, "Null value", String(null));
addLine(nullSection, "Undefined value", String(undefined));
addLine(nullSection, "NaN value", String(invalidNumber));
addLine(nullSection, "Updated null variable", optionalNote);
addLine(nullSection, "Updated undefined variable", notAssignedYet);

// Math methods: random, round, and floor.
const mathMethodsSection = addSection("Math Methods");
const randomValue = Math.random() * 10;
const rounded = Math.round(randomValue);
const floored = Math.floor(randomValue);
console.log("Math.random() * 10:", randomValue);
console.log("Math.round(randomValue):", rounded);
console.log("Math.floor(randomValue):", floored);
addLine(mathMethodsSection, "Math.random() * 10", randomValue.toFixed(4));
addLine(mathMethodsSection, "Math.round", rounded);
addLine(mathMethodsSection, "Math.floor", floored);

// Date methods: output opening time and show set/get/format usage.
const dateSection = addSection("Date: Open Time, Set, Get, Format");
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
addLine(dateSection, "File opened at", openedAt.toString());
addLine(dateSection, "Set/Get values", `${year}-${month}-${day}`);
addLine(dateSection, "Formatted date", formattedDate);
