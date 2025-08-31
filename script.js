// 🎯 Part 1: Variables, Conditionals, and Basic Logic
function checkAge() {
  let age = document.getElementById("age").value;  // capture input
  let result = "";

  if (age >= 18) {
    result = "You are eligible to vote ✅";
  } else {
    result = "Sorry, you are too young to vote ❌";
  }

  document.getElementById("ageResult").innerText = result;
  console.log("Age check result:", result);
}

// ❤️ Part 2: Functions (Reusable Blocks)
function greetUser(name) {
  alert("Hello, " + name + "! Welcome to JavaScript.");
}

function showTotal(a, b) {
  let total = a + b;
  alert("The total is: " + total);
  return total;
}

// 🔁 Part 3: Loops
// Example 1: Using for loop
let list = document.getElementById("numberList");
for (let i = 1; i <= 5; i++) {
  let li = document.createElement("li");
  li.innerText = "Number: " + i;
  list.appendChild(li);
}

// Example 2: Using while loop
let count = 3;
while (count > 0) {
  console.log("Countdown: " + count);
  count--;
}

// 🌐 Part 4: DOM Manipulation
let toggleBtn = document.getElementById("toggleBtn");
let toggleText = document.getElementById("toggleText");

toggleBtn.addEventListener("click", function() {
  toggleText.classList.toggle("highlight");
});

// Another DOM Example: Changing the title text dynamically
document.getElementById("title").innerText = "JavaScript Assignment in Action!";
