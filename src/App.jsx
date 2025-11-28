import { useState } from 'react'
import './App.css'

function App() {
  const [budget, setBudget] = useState(0)
  const [expenses, setExpenses] = useState([])
  const [itemName, setItemName] = useState('')
  const [itemPrice, setItemPrice] = useState('')
  const [budgetInput, setBudgetInput] = useState('')

  // Set monthly budget
  const setMonthlyBudget = (e) => {
    e.preventDefault()
    const amount = parseFloat(budgetInput)
    if (amount > 0) {
      setBudget(amount)
      setBudgetInput('')
    }
  }

  // Add expense
  const addExpense = (e) => {
    e.preventDefault()
    const price = parseFloat(itemPrice)
    if (itemName.trim() !== '' && price > 0) {
      setExpenses([...expenses, {
        id: Date.now(),
        name: itemName,
        price: price,
        date: new Date().toLocaleDateString()
      }])
      setItemName('')
      setItemPrice('')
    }
  }

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id))
  }

  // Calculate totals
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.price, 0)
  const remaining = budget - totalSpent
  const percentageSpent = budget > 0 ? (totalSpent / budget) * 100 : 0

  return (
    <div className="App">
      <div className="container">
        <h1>💰 Budget Tracker</h1>
        
        {/* Budget Setting */}
        <div className="budget-section">
          <h2>Monthly Budget</h2>
          {budget === 0 ? (
            <form onSubmit={setMonthlyBudget} className="budget-form">
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                placeholder="Enter monthly budget ($)"
                className="budget-input"
                step="0.01"
                min="0"
              />
              <button type="submit" className="set-budget-btn">
                Set Budget
              </button>
            </form>
          ) : (
            <div className="budget-display">
              <p className="budget-amount">${budget.toFixed(2)}</p>
              <button onClick={() => setBudget(0)} className="change-budget-btn">
                Change Budget
              </button>
            </div>
          )}
        </div>

        {/* Budget Summary */}
        {budget > 0 && (
          <div className="summary-section">
            <div className="summary-card">
              <h3>Total Spent</h3>
              <p className="amount spent">${totalSpent.toFixed(2)}</p>
            </div>
            <div className="summary-card">
              <h3>Remaining</h3>
              <p className={`amount ${remaining < 0 ? 'over-budget' : 'remaining'}`}>
                ${remaining.toFixed(2)}
              </p>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${Math.min(percentageSpent, 100)}%` }}
                ></div>
              </div>
              <p className="progress-text">{percentageSpent.toFixed(1)}% of budget used</p>
            </div>
          </div>
        )}

        {/* Add Expense Form */}
        <div className="expense-section">
          <h2>Add Expense</h2>
          <form onSubmit={addExpense} className="expense-form">
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Item name (e.g., Groceries, Gas, Coffee)"
              className="expense-input"
            />
            <input
              type="number"
              value={itemPrice}
              onChange={(e) => setItemPrice(e.target.value)}
              placeholder="Price ($)"
              className="expense-input"
              step="0.01"
              min="0"
            />
            <button type="submit" className="add-expense-btn">
              Add Expense
            </button>
          </form>
        </div>

        {/* Expenses List */}
        <div className="expenses-section">
          <h2>Expenses ({expenses.length})</h2>
          {expenses.length === 0 ? (
            <p className="empty-message">No expenses yet. Add one above!</p>
          ) : (
            <div className="expenses-list">
              {expenses.map(expense => (
                <div key={expense.id} className="expense-item">
                  <div className="expense-info">
                    <span className="expense-name">{expense.name}</span>
                    <span className="expense-date">{expense.date}</span>
                  </div>
                  <div className="expense-actions">
                    <span className="expense-price">${expense.price.toFixed(2)}</span>
                    <button
                      onClick={() => deleteExpense(expense.id)}
                      className="delete-btn"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
