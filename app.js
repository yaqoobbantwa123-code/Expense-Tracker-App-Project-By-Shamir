const form = document.getElementById("transactionForm")
const text = document.getElementById("text")
const amount = document.getElementById("amount")
const type = document.getElementById("type")

const balance = document.getElementById("balance")
const income = document.getElementById("income")
const expense = document.getElementById("expense")

const list = document.getElementById("list")

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveToLocalStorage() {
    localStorage.setItem("transactions",JSON.stringify(transactions));
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: Number(amount.value),
        type: type.value
    }

    transactions.push(transaction)

    saveToLocalStorage();

    updateUI();

    form.reset();
})

function updateUI(){
    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((item) =>{
        const li = document.createElement("li")

        li.innerHTML = `
             ${item.text} - Rs. ${item.amount}
             <button class = "delete" onclick = "deleteTransaction(${item.id})">X</button>
        `;

        list.appendChild(li);

        if(item.type === "income"){
            totalIncome += item.amount
        }else{
            totalExpense += item.amount
        }

    });

        income.innerText = "Rs. " + totalIncome;
        expense.innerText = "Rs. " + totalExpense;
        balance.innerText = "Rs. " + (totalIncome - totalExpense);
}

function deleteTransaction(id){

    transactions = transactions.filter((item) => {
        return item.id !== id;
    })

    saveToLocalStorage();

    updateUI();
}

updateUI();