let balance = 0;
const transactions = [];
const categories = ["Food", "Transport", "Entertainment", "Bills", "Other"];
function addTransaction(amount, type, category) {
    if (typeof amount !== "number" || amount <= 0) {
        console.log("Invalid amount: " + amount);
        return;
    }
    if (type !== "income" && type !== "expense") {
        console.log("Invalid type: " + type);
        return;
    }
    if (!categories.includes(category)) {
        console.log("Invalid category: " + category);
        return;
    }
    const transaction = { amount, type, category };
    transactions.push(transaction);

    balance = type === "income" ? balance + amount : balance - amount;
    console.log("Added " + type + " of " + amount + " in " + category);
}

function getCategorySummary() {
    const summary = {};
    for (const cat of categories) {
        summary[cat] = 0;
    }

    for (const t of transactions) {
        if (t.type === "expense") {
            summary[t.category] += t.amount;
        }
    }
    return summary;
}

function showBudgetStatus() {
    console.log("Budget Status");
    console.log("Current Balance: " + balance);

    const summary = getCategorySummary();
    console.log("Expenses by Category:");
    for (const cat in summary) {
        console.log("  " + cat + ": " + summary[cat]);
    }
}

function runDemo() {
    addTransaction(1000, "income", "Other");
    addTransaction(200, "expense", "Food");
    addTransaction(150, "expense", "Transport");
    addTransaction(300, "expense", "Entertainment");
    addTransaction(100, "expense", "Bills");

    addTransaction("name", "income", "Other");
    addTransaction(500, "income", "not-in");
    addTransaction(150, "pay-pay", "Other");
    
    showBudgetStatus();
}

runDemo();
