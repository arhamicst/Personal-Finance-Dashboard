let totalIncome = 0;
let totalExpense = 0;

function addTransaction(){
let income = Number(document.getElementById("income").value);
let expense = Number(document.getElementById("expense").value);

if(income <= 0 && expense <= 0){
alert("Please enter income or expense");
return;
}

if(income > 0){
totalIncome += income;
addHistory("Income: " + income);
}

if(expense > 0){
totalExpense += expense;
addHistory("Expense: " + expense);
}

updateSummary();
playSound();

document.getElementById("income").value = "";
document.getElementById("expense").value = "";
}

function updateSummary(){
document.getElementById("totalIncome").innerText = totalIncome;
document.getElementById("totalExpense").innerText = totalExpense;
document.getElementById("balance").innerText = totalIncome - totalExpense;
}

function addHistory(text){
let li = document.createElement("li");
li.innerText = text;
document.getElementById("history").appendChild(li);
}

function playSound(){
document.getElementById("clickSound").play();
}
