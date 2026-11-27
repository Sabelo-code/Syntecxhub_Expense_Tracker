import { CATEGORIES } from "../constants/categories";

export default function CategoryFilter({ filter, onChange }) {
  return (
    <div className="filter">
      {["All", ...CATEGORIES].map((c) => (
        <button
          key={c}
          className={c === filter ? "tab active" : "tab"}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}