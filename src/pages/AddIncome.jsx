import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function AddIncome() {
  const { incomes, setIncomes } = useContext(FinanceContext);
  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newIncome = {
      amount: Number(amount),
      source,
    };

    setIncomes([...incomes, newIncome]);
    setAmount("");
    setSource("");
  };

  return (
    <div>
      <h2>Add Income</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Source (Salary, Freelance)"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
        <br /><br />

        <button type="submit">Add Income</button>
      </form>

      <hr />

      <h3>Income List</h3>

      {incomes.length === 0 ? (
        <p>No income added yet</p>
      ) : (
        <ul>
          {incomes.map((item, index) => (
            <li key={index}>
              ₹{item.amount} – {item.source}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AddIncome;
