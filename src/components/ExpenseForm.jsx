import { useState, useRef, useEffect, useCallback } from "react";
import { CATEGORIES, EMPTY_FORM } from "../constants/categories";
import { todayISO } from "../utils/format";

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current.focus();
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const amount = parseFloat(form.amount);

    if (!form.title.trim() || !(amount > 0)) {
      titleRef.current.focus();
      return;
    }

    onAdd({
      id: Date.now(),
      title: form.title.trim(),
      amount,
      category: form.category,
      date: form.date || todayISO(),
    });
    setForm(EMPTY_FORM);
    titleRef.current.focus();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="What did you buy?"
        aria-label="Title"
      />
      <input
        name="amount"
        type="number"
        min="0"
        step="0.01"
        value={form.amount}
        onChange={handleChange}
        placeholder="Amount"
        aria-label="Amount"
      />
      <select name="category" value={form.category} onChange={handleChange} aria-label="Category">
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input name="date" type="date" value={form.date} onChange={handleChange} aria-label="Date" />
      <button type="submit">Add expense</button>
    </form>
  );
}