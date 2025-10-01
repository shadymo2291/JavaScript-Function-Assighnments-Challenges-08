console.log(
  "%cFunction_And_Parameters|Assignments|Challenges",
  "color: #f16795ff; font-size: 15px"
);
console.log("#".repeat(20));

console.log(
  "%cFunction_And_Parameters|Assignments_1",
  "color: #67f16eff; font-size: 10px"
);
console.log("#".repeat(20));

function sayHello1(theName1, theGender1 = "") {
  if (theGender1 === "Male") {
    console.log(`Hello Mr ${theName1}`);
  } else if (theGender1 === "Female") {
    console.log(`Hello Miss ${theName1}`);
  } else {
    console.log(`Hello ${theName1}`);
  }
}

// Needed Output
sayHello1("Osama", "Male"); // "Hello Mr Osama"
sayHello1("Eman", "Female"); // "Hello Miss Eman"
sayHello1("Sameh"); // "Hello Sameh"

console.log(
  "%cFunction_And_Parameters|Assignments_2",
  "color: #67f16eff; font-size: 10px"
);
console.log("#".repeat(20));

function calculate2(firstNum2, secondNum2, operation2) {
  if (typeof firstNum2 === "number" && typeof secondNum2 === "number") {
    if (operation2 === "add" || operation2 === undefined) {
      console.log(firstNum2 + secondNum2);
    } else if (operation2 === "subtract") {
      console.log(firstNum2 - secondNum2);
    } else if (operation2 === "multiply") {
      console.log(firstNum2 * secondNum2);
    }
  } else {
    console.log("Second Number Not Found");
  }
}

// Needed Output
calculate2(20); // Second Number Not Found
calculate2(20, 30); // 50
calculate2(20, 30, "add"); // 50
calculate2(20, 30, "subtract"); // -10
calculate2(20, 30, "multiply"); // 600

console.log(
  "%cFunction_And_Parameters|Assignments_3",
  "color: #67f16eff; font-size: 10px"
);
console.log("#".repeat(20));

function ageInTime3(theAge3) {
  if (theAge3 > 10 && theAge3 < 100) {
    console.log(`${theAge3 * 12} Months`);
    console.log(`${theAge3 * 12 * 30} Days`);
    console.log(`${theAge3 * 12 * 30 * 24} Hours`);
    console.log(`${theAge3 * 12 * 30 * 24 * 60} Mintes`);
    console.log(`${theAge3 * 12 * 30 * 24 * 60 * 60} Seconds`);
  } else {
    console.log("Age Out Of Range");
  }
}

// Needed Output
ageInTime3(110); // Age Out Of Range
ageInTime3(38); // Months Example => 456 Months

console.log(
  "%cFunction_And_Parameters|Assignments_4|Challenge",
  "color: #9c27b0; font-size: 15px; font-weight: bold"
);
console.log("#".repeat(20));

function checkStatus4(a4, b4, c4) {
  let name4 = "";
  let age4 = 0;
  let hire4 = "";

  typeof a4 === "string"
    ? (name4 = a4)
    : typeof a4 === "number"
    ? (age4 = a4)
    : a4 === true
    ? (hire4 = "Available For Hire")
    : (hire4 = "Not Available For Hire");

  typeof b4 === "string"
    ? (name4 = b4)
    : typeof b4 === "number"
    ? (age4 = b4)
    : b4 === true
    ? (hire4 = "Available For Hire")
    : (hire4 = "Not Available For Hire");

  typeof c4 === "string"
    ? (name4 = c4)
    : typeof c4 === "number"
    ? (age4 = c4)
    : c4 === true
    ? (hire4 = "Available For Hire")
    : (hire4 = "Not Available For Hire");

  console.log(`Hello ${name4}, Your Age Is ${age4}, You Are ${hire4}`);
}

// Needed Output
checkStatus4("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus4(30, "Ali", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus4(true, 33, "Eslam"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus4(false, "Osama", 40); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"

console.log(
  "%cFunction_And_Parameters|Assignments_5",
  "color: #67f16eff; font-size: 10px"
);
console.log("#".repeat(20));

function createSelectBox5(startYear5, endYear5) {
  document.writeln(`<hr>`);
  document.writeln(`<h2>Assighnment 5: create a select box</h2>`);
  document.writeln(`<select name="year">`);
  for (let i5 = startYear5; i5 <= endYear5; i5++) {
    document.writeln(`<option value="${i5}">${i5}</option>`);
  }
  document.writeln(`</select>`);
}
createSelectBox5(2000, 2021);

console.log(
  "%cFunction_And_Parameters|Assignments_6",
  "color: #67f16eff; font-size: 10px"
);
console.log("#".repeat(20));

function multiply6(...numbers6) {
  let result6 = 1;
  for (let i6 = 0; i6 < numbers6.length; i6++) {
    if (typeof numbers6[i6] === "number") {
      result6 = result6 * parseInt(numbers6[i6]);
    } else {
      continue;
    }
  }
  console.log(result6);
}

multiply6(10, 20); // 200
multiply6("A", 10, 30); // 300
multiply6(100.5, 10, "B"); // 1000
