// Load expenses (session only)
let expenses = JSON.parse(sessionStorage.getItem("expenses")) || [];


// =========================
// ADD EXPENSE
// =========================

const form = document.getElementById("expenseForm");

if (form) {

form.addEventListener("submit", function(e) {

e.preventDefault();

let date = document.getElementById("date").value;
let category = document.getElementById("category").value;
let amount = document.getElementById("amount").value;

if(date === "" || amount === ""){
alert("Please fill all fields");
return;
}

expenses.push({
date: date,
category: category,
amount: Number(amount)
});

sessionStorage.setItem("expenses", JSON.stringify(expenses));

document.getElementById("amount").value = "";

alert("Expense Added Successfully!");

});

}



// =========================
// SUMMARY PAGE
// =========================

const table = document.getElementById("summaryTable");

if (table) {

let total = 0;

table.innerHTML = "";

expenses.forEach((expense,index)=>{

total += expense.amount;

let row = `
<tr>
<td>${expense.date}</td>
<td>${expense.category}</td>
<td>₹${expense.amount}</td>
<td>
<button class="delete-btn" onclick="deleteExpense(${index})">
Delete
</button>
</td>
</tr>
`;

table.innerHTML += row;

});

document.getElementById("total").innerText =
"Total Spent : ₹" + total;



// =========================
// DATE WISE CHART
// =========================

let dateTotals = {};

expenses.forEach(expense=>{

if(!dateTotals[expense.date]){
dateTotals[expense.date] = 0;
}

dateTotals[expense.date] += expense.amount;

});


const chartCanvas = document.getElementById("chart");

if(chartCanvas){

const ctx = chartCanvas.getContext("2d");

new Chart(ctx,{

type: "line",

data:{

labels: Object.keys(dateTotals),

datasets:[{

label:"Daily Spending",

data: Object.values(dateTotals),

borderColor:"#1d2b64",

backgroundColor:"rgba(29,43,100,0.2)",

fill:true,

tension:0.4

}]

},

options:{

responsive:true,

plugins:{
legend:{
display:true
}
},

scales:{
y:{
beginAtZero:true
}
}

}

});

}

}



// =========================
// DELETE EXPENSE
// =========================

function deleteExpense(index){

expenses.splice(index,1);

sessionStorage.setItem("expenses", JSON.stringify(expenses));

location.reload();

}