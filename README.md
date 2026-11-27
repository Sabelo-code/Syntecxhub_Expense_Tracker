# Syntecxhub Expense Tracker

A responsive expense tracker built with React and Vite for the Syntecxhub Web Development internship (Week 1, Project 1).

## Features
- Add and delete expenses, saved to a mock REST API (json-server)
- Filter by category with a live total
- Loading, empty and error states
- Responsive layout for phones and desktops

## React hooks used
- `useState`: form inputs, expense list, category filter, loading status
- `useEffect`: fetches expenses from the mock API on load
- `useRef`: focuses the title field on load and after each add
- `useMemo`: filtered list and total, recalculated only when needed
- `useCallback` with `React.memo`: stable handlers so unchanged rows don't re-render

## Project structure
```
src/
  api/          network calls (expensesApi.js)
  components/   Summary, ExpenseForm, CategoryFilter, ExpenseList, ExpenseItem
  constants/    categories and form defaults
  hooks/        useExpenses: state and logic
  utils/        formatting helpers
  App.jsx       composes the components
db.json         mock API data
```

## Run locally
Install dependencies:
```bash
npm install
```

Start the mock API (terminal 1):
```bash
npm run api
```

Start the app (terminal 2):
```bash
npm run dev
```

Open http://localhost:5173. Both terminals must stay running.