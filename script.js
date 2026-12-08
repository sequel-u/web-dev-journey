const titleElement= document.querySelector("#title");
titleElement.textContent= "WELCOME HOME"
titleElement.style.color = "yellow";
titleElement.style.fontSize = "40px";
// 1. Grab the button by its class
let myButton = document.querySelector(".btn-submit");

// 2. Change the text written on the button!
myButton.value = "JOIN NOW - FREE!";

// 3. Give it a bold new background color!
myButton.style.backgroundColor = "green";
let num1 = 250;
let num2 = 5;

let sum = num1 + num2;        // Addition
let difference = num1 - num2; // Subtraction
let product = num1 * num2;    // Multiplication
let quotient = num1 / num2;   // Division

console.log(`Numbers: ${num1} and ${num2}`);
console.log(`Addition: ${sum}`);
console.log(`Subtraction: ${difference}`);
console.log(`Multiplication: ${product}`);
console.log(`Division: ${quotient}`);
let userAge= 19;
let legalDrinkingAge= 18;
console.log("is the user old enough");
console.log(userAge>=legalDrinkingAge);
const correctPin= 1999;
let enteredPin= 1999;
if (correctPin===enteredPin) {
    console.log("Password Correct! Access Granted");
} else{
    console.log("Incorrect Password! Access Denied");
}
let a = 10;
let b = 20;
console.log(a+b);
let age= 14;
if (age<12) {
    console.log("Free entry to the Gym");
} else if(age<18){
    console.log("50% Student Discount");
} else if(age>=65){
    console.log("30% Senior Discount");
} else {
    console.log("All adults Pay full price");
}
let trafficLight="yellow";
if (trafficLight==="red") {
    console.log("STOP immediately!");
} else if (trafficLight==="yellow") {
    console.log("SLOW DOWN and prepare to stop.");
} else if (trafficLight==="green") {
    console.log("GO safely.");
} else {
    console.log("Invalid traffic light color!");
}
const memberName= "Alex";
let memberAge= 28;
const hasActivepass= true;
console.log(`Member ${memberName} of age ${memberAge} has an active gym membership: ${hasActivepass}`);
function sayHello(Name) {
    console.log(`Hello ${Name} are you ready to write some nice codes today.`);
}
sayHello("Robby");
sayHello("Denzel");
sayHello("Developer");
function multiply(a, b){
    return a*b;
}
let calculation1= multiply(24,67);
let calculation2= multiply(25,66);
console.log(`calculation1: ${calculation1}`);
console.log(`calculation2: ${calculation2}`);
function add(num1,num2){
    let result= num1+num2;
    return result;
}
let calculatorScreen= add(150,350);
console.log(`Calculator Display: ${calculatorScreen}`);
const courses=["Google AI essentials","Social media marketing","Graphic editing and Video editing","Data analysis"];
console.log(courses);
console.log(`course 1: ${courses[0]}`);
console.log(`course 2: ${courses[1]}`);
console.log(`course 3: ${courses[2]}`);
console.log(`course 4: ${courses[3]}`);
console.log(`Number of courses: ${courses.length}`);
const shortCourses=["Bioluminescence", "Petrichor", "Sonder", "Pareidolia", "Defenestration", "Kintsugi", "Latency", "Phishing", "Contronym", "Lollygag"];
for (let i=0; i <shortCourses.length; i++){
    console.log(`Short Courses ${i+1}: ${shortCourses[i]}`);
}
const studentNames=["Amina", "Liam", "Priya", "Mateo", "Zara", "Kenji", "Nadia", "Tariq", "Clara", "Soren"];
for (let t=0; t<studentNames.length; t++){
    console.log(`students ${t+1}: ${studentNames[t]}`);
}
const fruitsWeLove=["Mango", "Passion fruit", "Dragon fruit", "Kiwi", "Guava", "Pineapple", "Papaya", "Lychee", "Pomegranate", "Tamarind"];
for (let g=0; g <fruitsWeLove.length; g++){
    console.log(`Fruits ${g+1}: ${fruitsWeLove[g]}`)
}
const astronomy=["Nebula", "Supernova", "Black hole", "Asteroid", "Comet", "Quasar", "Pulsar", "Exoplanet", "Eclipse", "Meteorite", "Constellation", "Galaxy", "Red giant", "White dwarf", "Solar flare", "Wormhole"];
for (let j=0; j<astronomy.length; j++){
    console.log(`astronomy ${j+1}: ${astronomy[j]}`);
}
const text= document.querySelector("#footerText");
text.textContent= "Created with pure JavaScript logic by Kiprop!";
text.style.color= "blue";
myButton= document.querySelector(".btn-submit");
myButton.addEventListener("click", function(event){ 
    event.preventDefault();
     myButton.value="Enrolled successfully";
     myButton.style.color="black";
     myButton.style.backgroundColor="yellow";
     titleElement.textContent="Welcome to TECHNOVA, STUDENT";
     titleElement.style.color= "white"
});
const firstCourseBtn= document.querySelector(".plan-btn")
firstCourseBtn.addEventListener("click", function(click){
     click.preventDefault();
    firstCourseBtn.textContent="selected";
    firstCourseBtn.style.backgroundColor="darkgreen";
});
const costInput=document.querySelector("#cost-per-term");
const termInput=document.querySelector("#number-of-terms");
const calculateButton=document.querySelector("#calc-btn");
const resultDisplay=document.querySelector("#result-display");
calculateButton.addEventListener("click", function(){
    const cost=Number(costInput.value);
    const terms=Number(termInput.value);
    const total=cost*terms;
    resultDisplay.textContent=`Total: KES ${total}`;
    resultDisplay.style.color="green";
});
const clearButton=document.querySelector("#clear-btn");
clearButton.addEventListener("click",function(){
      costInput.value = "";          // Empty the first box
    termInput.value = "";          // Empty the second box
    resultDisplay.textContent = "Total: KES 0"; // Reset the display
    resultDisplay.style.color = "black";
});
// 1. Grab the inputs and the error message display
const nameInput = document.querySelector("#user-name");
const passInput = document.querySelector("#user-pass");
const errorMsg = document.querySelector("#error-msg");

// 2. Update our submit button listener
myButton.addEventListener("click", function(event) {
    event.preventDefault(); // Stop page refresh

    // Check 1: Is name empty?
    if (nameInput.value === "") {
        errorMsg.textContent = "Error: Name cannot be blank!";
        errorMsg.style.color = "red";
        nameInput.style.border = "2px solid red"; // Highlight input red!
        return; // STOP! Don't run the rest of the code!
    }

    // Check 2: Is password too short?
    if (passInput.value.length < 6) {
        errorMsg.textContent = "Error: Password must be at least 6 characters!";
        errorMsg.style.color = "red";
        passInput.style.border = "2px solid red"; // Highlight password red!
        return; // STOP!
    }

    // If both checks pass: SUCCESS!
    errorMsg.textContent = `Success! Welcome aboard, ${nameInput.value}! 🎉`;
    errorMsg.style.color = "green";
    nameInput.style.border = "1px solid black";
    passInput.style.border = "1px solid black";
});
const themeButton = document.querySelector("#theme-btn");
const pageBody = document.querySelector("body");

// State tracker: Starts in light mode (false)
let isDarkMode = false;

themeButton.addEventListener("click", function() {
    // Flip the switch to the opposite state
    isDarkMode = !isDarkMode;

    if (isDarkMode === true) {
        // Switch to Dark Mode!
        pageBody.style.backgroundColor = "#121212";
        pageBody.style.color = "white";
        themeButton.textContent = "☀️ Light Mode";
    } else {
        // Switch back to Light Mode!
        pageBody.style.backgroundColor = "#F3F4F6";
        pageBody.style.color = "black";
        themeButton.textContent = "🌙 Dark Mode";
    }
});
// --- INTERACTIVE TASK TRACKER ---

// 1. Grab our 3 HTML elements
const taskInput = document.querySelector("#task-input");
const addTaskBtn = document.querySelector("#add-task-btn");
const taskList = document.querySelector("#task-list");
addTaskBtn.addEventListener("click", function() {
    if (taskInput.value.trim() === "") {
        alert("Please type a task first!");
        return;
    }

    const newLi = document.createElement("li");
    newLi.textContent = taskInput.value;
    newLi.style.cursor = "pointer"; // Turns mouse into a clickable hand!

    // CLICK TO DELETE:
    newLi.addEventListener("click", function() {
        newLi.remove(); // Deletes the item instantly!
    });

    taskList.appendChild(newLi);
    taskInput.value = "";
});