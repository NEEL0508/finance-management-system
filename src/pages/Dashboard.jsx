import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { incomes, expenses } = useContext(FinanceContext);
  const navigate = useNavigate();

  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div>
      <h2>Dashboard</h2>

      <h4>Summary</h4>
      <p>Total Income: ₹{totalIncome}</p>
      <p>Total Expense: ₹{totalExpense}</p>
      <p>Balance: ₹{balance}</p>

      <hr />

      <button onClick={() => navigate("/add-income")}>
        Add Income
      </button>
      &nbsp;
      <button onClick={() => navigate("/add-expense")}>
        Add Expense
      </button>
    </div>
  );
}

export default Dashboard;
