import { formatCurrency } from "../utils/format";

export default function Summary({ total, filter }) {
  return (
    <header className="summary">
      <p className="label">{filter === "All" ? "Total spent" : `Spent on ${filter}`}</p>
      <h1 className="total">{formatCurrency(total)}</h1>
    </header>
  );
}