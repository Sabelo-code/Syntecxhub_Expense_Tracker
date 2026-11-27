import { memo } from "react";
import { formatCurrency } from "../utils/format";

function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="row">
      <div>
        <strong>{expense.title}</strong>
        <span className="meta">
          {expense.category} · {expense.date}
        </span>
      </div>
      <span className="amount">{formatCurrency(expense.amount)}</span>
      <button
        className="ghost"
        onClick={() => onDelete(expense.id)}
        aria-label={`Delete ${expense.title}`}
      >
        Delete
      </button>
    </li>
  );
}

export default memo(ExpenseItem);