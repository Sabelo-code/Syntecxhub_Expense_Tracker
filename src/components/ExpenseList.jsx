import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, status, onDelete }) {
  return (
    <>
      {status === "loading" && <p className="note">Loading expenses…</p>}
      {status === "error" && (
        <p className="note error">Couldn't load saved expenses. You can still add new ones.</p>
      )}
      {status === "ready" && expenses.length === 0 && (
        <p className="note">No expenses here yet. Add one above.</p>
      )}

      <ul className="list">
        {expenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
        ))}
      </ul>
    </>
  );
}