const balanceEl = document.getElementById('balance');
const incomeAmountEl = document.getElementById('income-amount');
const expenseAmountEl = document.getElementById('expense-amount');
const transactionListEl = document.getElementById('transaction-list');
const transactionFormEl = document.getElementById('transaction-form');
const descriptionEl = document.getElementById('description');
const amountEl = document.getElementById('amount');      

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Initialize on page load
updateTransactionList();
updateSummary();

transactionFormEl.addEventListener('submit', addTransaction);

function addTransaction(e) {
    e.preventDefault();

    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value);

    // Validate inputs
    if (description === '' || isNaN(amount) || amount === 0) {
        alert('Please enter a valid description and amount');
        return;
    }

    transactions.push({
        id: Date.now(),
        description,
        amount
    });

    localStorage.setItem('transactions', JSON.stringify(transactions));

    updateTransactionList();
    updateSummary();

    transactionFormEl.reset();
}

function updateTransactionList() {
    transactionListEl.innerHTML = '';

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach(transaction => {
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl);
    });
}

function createTransactionElement(transaction) {
    const li = document.createElement('li');
    li.classList.add('transaction');
    li.classList.add(transaction.amount > 0 ? 'income' : 'expense');
    
    const sign = transaction.amount > 0 ? '+' : '';
    
    li.innerHTML = `
        <span>${transaction.description}</span>
        <span>
            ${sign}₹${Math.abs(transaction.amount).toFixed(2)}
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        </span>
    `;
    return li;
}

function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    updateTransactionList();
    updateSummary();
}

function updateSummary() {
    const income = transactions
        .filter(transaction => transaction.amount > 0)
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expense = transactions
        .filter(transaction => transaction.amount < 0)
        .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

    const balance = income - expense;

    balanceEl.textContent = `₹${balance.toFixed(2)}`;
    incomeAmountEl.textContent = `₹${income.toFixed(2)}`;
    expenseAmountEl.textContent = `₹${expense.toFixed(2)}`;
}