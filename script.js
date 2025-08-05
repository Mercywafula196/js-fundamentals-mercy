// === Part 1: JavaScript Basics ===
function checkAge() {
  let age = document.getElementById("ageInput").value;
  age = Number(age);

  if (age >= 18) {
    console.log("You are eligible to vote.");
    document.getElementById("ageResult").textContent = "✅ You are eligible to vote!";
  } else {
    console.log("You are NOT eligible to vote.");
    document.getElementById("ageResult").textContent = "❌ Sorry, you must be at least 18.";
  }
}

// === Part 2: JavaScript Functions ===
function calculateTotal(price, taxRate) {
  return price + (price * taxRate);
}

function showTotalPrice() {
  const price = Number(document.getElementById("price").value);
  const taxRate = 0.16;
  const total = calculateTotal(price, taxRate);
  document.getElementById("totalResult").textContent = `Total with tax: KES ${total.toFixed(2)}`;
}

function formatWelcome(name) {
  return `Hello, ${name}! 👋 Welcome to JavaScript learning.`;
}

function showWelcome() {
  const name = document.getElementById("username").value;
  const message = formatWelcome(name);
  document.getElementById("welcomeMessage").textContent = message;
}

// === Part 3: JavaScript Loops ===
function listNumbers() {
  const list = document.getElementById("numberList");
  list.innerHTML = "";
  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
}

function startCountdown() {
  const list = document.getElementById("countdownList");
  list.innerHTML = "";
  let count = 5;
  while (count > 0) {
    const li = document.createElement("li");
    li.textContent = `Countdown: ${count}`;
    list.appendChild(li);
    count--;
  }
}

// === Part 4: DOM Manipulation ===
function changeHeading() {
  document.querySelector("h1").textContent = "🚀 JavaScript DOM is Awesome!";
}

function toggleHighlight() {
  const text = document.getElementById("highlightText");
  text.classList.toggle("highlight");
}

let itemCount = 1;
function addNewItem() {
  const list = document.getElementById("dynamicList");
  const li = document.createElement("li");
  li.textContent = `New Item ${itemCount}`;
  list.appendChild(li);
  itemCount++;
}
