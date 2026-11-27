import useExpenses from "./hooks/useExpenses";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import CategoryFilter from "./components/CategoryFilter";
import ExpenseList from "./components/ExpenseList";

export default function App() {
  const {
    visibleExpenses,
    total,
    status,
    filter,
    setFilter,
    addExpense,
    deleteExpense,
    actionError,
  } = useExpenses();

  return (
    <main className="app">
      <Summary total={total} filter={filter} />
      <ExpenseForm onAdd={addExpense} />
      <CategoryFilter filter={filter} onChange={setFilter} />
      {actionError && <p className="note error">{actionError}</p>}
      <ExpenseList expenses={visibleExpenses} status={status} onDelete={deleteExpense} />
    </main>
  );
}