// Array to store expenses
let expenses = [];

// DOM Elements
 expenseForm = document.getElementById("expenseForm");
 expenseNameInput = document.getElementById("name");
 expenseAmountInput = document.getElementById("amount");
 amountError = document.getElementById("amountError");
 expenseTableBody = document.getElementById("expenseTable")
 totalAmountElement = document.getElementById("totalAmount");

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadExpenses();
    updateDisplay();
});

// Form submission handler
expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();
    addExpense();
});

// Validate amount input
expenseAmountInput.addEventListener('input', function() {
    validateAmount();
});

// Function to validate amount
function validateAmount() {
    const amount = expenseAmountInput.value.trim();
    amountError.textContent = '';
    
    if (amount === '') {
        return false;
    }
    
    if (isNaN(amount) || parseFloat(amount) <= 0) {
        amountError.textContent = 'Please enter a valid positive number';
        return false;
    }
    
    return true;
}

// Function to add expense
function addExpense() {
     name1 = expenseNameInput.value.trim();
     amount = expenseAmountInput.value.trim();
    
    // Validate inputs
    if (name1 === '') {
        alert('Please enter an expense name');
        return;
    }
    
    if (!validateAmount()) {
        return;
    }
    

    
    // Add to array
    expenses.push(expense);
    
    // Save to localStorage
    saveExpenses();
    
    // Update display
    updateDisplay();
    
    // Reset form
    expenseForm.reset();
    amountError.textContent = '';
}

// Function to delete expense
function deleteExpense(id) {
    if (confirm('Are you sure you want to delete this expense?')) {
        // Find index and remove from array
        const index = expenses.findIndex(expense => expense.id === id);
        if (index !== -1) {
            expenses.splice(index, 1);
            
            // Save to localStorage
            saveExpenses();
            
            // Update display
            updateDisplay();
        }
    }
}

// Function to calculate total using loop
function calculateTotal() {
    let total = 0;
    
    // Using for loop to calculate total
    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }
    
    return total;
}

// Function to update table display
function updateDisplay() {
    // Clear table body
    expenseTableBody.innerHTML = '';
    
    // Add each expense to table
    expenses.forEach(expense => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${expense.name}</td>
            <td>$${expense.amount.toFixed(2)}</td>
            <td>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </td>
        `;
        
        expenseTableBody.appendChild(row);
    });
    
    // Update total
    const total = calculateTotal();
    totalAmountElement.textContent = `Total: $${total.toFixed(2)}`;
    
    // Show/hide table based on whether there are expenses
    document.getElementById('expenseTable').style.display = 
        expenses.length > 0 ? 'table' : 'none';
}

// Function to save expenses to localStorage
function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Function to load expenses from localStorage
function loadExpenses() {
    const savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses) {
        expenses = JSON.parse(savedExpenses);
    }
}

// Additional utility function to clear all expenses
function clearAllExpenses() {
    if (confirm('Are you sure you want to clear all expenses?')) {
        expenses = [];
        saveExpenses();
        updateDisplay();
    }
}
