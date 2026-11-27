import { useState, useEffect, useMemo, useCallback } from "react";
import { fetchExpenses, createExpense, removeExpense } from "../api/expensesApi";

export default function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [filter, setFilter] = useState("All");
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    fetchExpenses()
      .then((data) => {
        setExpenses(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  const addExpense = useCallback(async (expense) => {
    try {
      const saved = await createExpense(expense);
      setExpenses((prev) => [saved, ...prev]);
      setActionError("");
    } catch {
      setActionError("Couldn't save the expense. Check that the API is running.");
    }
  }, []);

  const deleteExpense = useCallback(async (id) => {
    try {
      await removeExpense(id);
      setExpenses((prev) => prev.filter((x) => x.id !== id));
      setActionError("");
    } catch {
      setActionError("Couldn't delete the expense. Check that the API is running.");
    }
  }, []);

  const visibleExpenses = useMemo(
    () => (filter === "All" ? expenses : expenses.filter((x) => x.category === filter)),
    [expenses, filter]
  );

  const total = useMemo(
    () => visibleExpenses.reduce((sum, x) => sum + x.amount, 0),
    [visibleExpenses]
  );

  return {
    visibleExpenses, total, status, filter, setFilter,
    addExpense, deleteExpense, actionError,
  };
}