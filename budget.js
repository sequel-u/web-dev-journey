const themeBtn=document.querySelector("#theme-btn");
const pageBody=document.querySelector("body")
let isDarkTheme= false;
themeBtn.addEventListener("click", function(){
    isDarkTheme = !isDarkTheme;
    if (isDarkTheme === true) {
        pageBody.style.backgroundColor="black";
        pageBody.style.color= "white";
        themeBtn.textContent= "Light theme";
    } else {
        pageBody.style.backgroundColor= "white";
        pageBody.style.color= "black";
        themeBtn.textContent= "Dark theme"
    }
});
const monthlyIncome=document.querySelector("#monthly-inp");
const savingPercentage=document.querySelector("#percentage-inp");
const calculate=document.querySelector("#calculate-btn");
const resultDisplay=document.querySelector("#result-display")
const healthMessage=document.querySelector("#health-msg")
calculate.addEventListener("click",function(){
    let income=Number(monthlyIncome.value);
    let percentage=Number(savingPercentage.value);
    let total = income*percentage/100;
    resultDisplay.textContent=`Total: Kes ${total}`;
    resultDisplay.style.color="green";
    if (total>=income*0.2){
        healthMessage.textContent="Strong savings! You're hitting at least 20% of your income.";
    } else if(total>=income*0.1){
        healthMessage.textContent="Good start! You're saving at least 10% of your income.";
    } else if(total>0){
        healthMessage.textContent="Every shilling counts—try nudging your savings rate higher.";
    } else {
        healthMessage.textContent="No savings set aside yet—check your budget numbers.";
    }
});
const clearButton=document.querySelector("#clear-btn");
clearButton.addEventListener("click", function(){
    monthlyIncome.value="";
    savingPercentage.value="";
    resultDisplay.textContent="Total: Kes 0";
   resultDisplay.style.color="black";
   healthMessage.textContent=""; 
});
const expenseName=document.querySelector("#expense-name");
const expenseAmount=document.querySelector("#expense-amount");
const addExpense=document.querySelector("#add-expense-btn");
const expenseList = document.querySelector("#recent-expense-list")
addExpense.addEventListener("click", function(event){
    event.preventDefault();
    const name=expenseName.value.trim();
    const amount=Number(expenseAmount.value);
    if (!name || isNaN(amount) || amount <= 0) {
    alert('Please enter a valid expense name and amount.');
    return;
    }
    const newLi=document.createElement("li");
    newLi.textContent = `${name} - KES ${amount.toLocaleString()}`;
  newLi.style.cursor = "pointer";
  newLi.addEventListener("click", function () {
    newLi.remove();
  });

  expenseList.appendChild(newLi);
  expenseName.value = "";
  expenseAmount.value = "";
});
const defaultCategories = [
  "Housing",
  "Food",
  "Transport",
  "Entertainment",
  "Utilities"
];

const categoryList = document.querySelector("#category-list");

defaultCategories.forEach((category) => {
  const li = document.createElement("li");
  li.textContent = category;
  categoryList.appendChild(li);
});