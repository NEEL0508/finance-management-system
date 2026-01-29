import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function AddExpense() {
  const { expenses, setExpenses, categories, setCategories } =
    useContext(FinanceContext);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const handleAddCategory = () => {
    if (newCategory.trim() === "") return;

    setCategories([...categories, newCategory]);
    setCategory(newCategory);
    setNewCategory("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category) return;

    setExpenses([
      ...expenses,
      { amount: Number(amount), category },
    ]);

    setAmount("");
    setCategory("");
  };

  return (
    <div>
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <br /><br />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <br /><br />

        <input
          type="text"
          placeholder="Add new category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <button type="button" onClick={handleAddCategory}>
          Add Category
        </button>

        <br /><br />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;
