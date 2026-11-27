const API_URL = "http://localhost:3001/expenses";

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}

export function fetchExpenses() {
  return request(`${API_URL}?_sort=id&_order=desc`);
}

export function createExpense(expense) {
  return request(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
}

export function removeExpense(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" });
}