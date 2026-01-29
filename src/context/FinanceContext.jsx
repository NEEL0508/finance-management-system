import { createContext, useState } from "react";

export const FinanceContext = createContext();

function FinanceProvider({ children }) {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([
    "Food",
    "Travel",
    "Bills",
    "Shopping",
  ]);

  return (
    <FinanceContext.Provider
      value={{
        incomes,
        setIncomes,
        expenses,
        setExpenses,
        categories,
        setCategories,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export default FinanceProvider;
