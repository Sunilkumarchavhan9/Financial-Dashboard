# Finance Dashboard UI Assignment

This project is a frontend-only finance dashboard built with **Next.js + React + TypeScript**. It demonstrates UI composition, state management, data exploration, and role-based behavior using mock data.

## Tech Stack

- Next.js (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Features Implemented

### 1. Dashboard Overview

- Summary cards:
  - Total Balance
  - Income
  - Expenses
- Time-based visualization:
  - Running monthly balance trend (SVG line/area chart)
- Categorical visualization:
  - Spending breakdown by category (horizontal bars)

### 2. Transactions Section

- Transaction list with:
  - Date
  - Description
  - Category
  - Type (income/expense)
  - Amount
- Interaction features:
  - Search (description/category)
  - Filter by type
  - Filter by category
  - Date range filter
  - Amount range filter
  - Sort by date or amount
  - Empty-state handling when no filtered records exist
  - Export filtered rows as CSV/JSON

### 3. Role-Based UI (Frontend Simulation)

- Role selector:
  - Viewer: read-only
  - Admin: can add/edit transactions
- UI behavior changes based on selected role (no backend/RBAC implementation)

### 4. Insights Section

- Highest spending category
- Monthly expense comparison (latest vs previous month)
- Savings rate + largest single expense note

### 5. State Management

Reducer-based state management (`useReducer`) for:

- Transactions
- Filters
- Selected role

Form state is locally managed with `useState`.

### 6. UX and Responsiveness

- Responsive layout for mobile/tablet/desktop
- Clean visual hierarchy and consistent spacing
- No-data / no-match states
- Local storage persistence for role + transactions
- Functional left sidebar navigation with section switching

### Optional Enhancements Added

- Export filtered transactions as CSV
- Export filtered transactions as JSON
- Mock API bootstrap (`fetchMockTransactions`) when local storage is empty
- Advanced filters:
  - Date range (`from` / `to`)
  - Amount range (`min` / `max`)

## Project Structure

```text
app/
  components/
    FinanceDashboard.tsx
    finance/
      data.ts
      mockApi.ts
      types.ts
      utils.ts
      SummaryCard.tsx
      TrendChart.tsx
      SpendingBreakdown.tsx
      InsightsCard.tsx
      SideNavigation.tsx
      TopNavigation.tsx
      InvoiceHero.tsx
      BankAccountsPanel.tsx
      SalesPanel.tsx
      TransactionsSection.tsx
      TransactionForm.tsx
      TransactionTable.tsx
  globals.css
  layout.tsx
  page.tsx
```

## Assignment Requirement Mapping

- Dashboard overview:
  - `Total Balance`, `Income`, and `Expenses` summary cards
  - Time-based chart: balance trend
  - Categorical chart: spending breakdown
- Transactions:
  - Date, amount, category, type, and description in table
  - Search, filter, sort, and empty-state handling
- Role-based UI:
  - `viewer` (read-only) and `admin` (add/edit)
  - Role switcher changes UI behavior on frontend
- Insights:
  - Highest spending category
  - Monthly comparison
  - Savings-oriented observation
- State management:
  - `useReducer` for transactions, filters, role
  - `useState` for transaction form/editing
- UX expectations:
  - Responsive layout
  - Clear visual grouping
  - Graceful no-data/no-match states

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Notes / Assumptions

- Data is mocked and maintained on the client.
- This is intentionally frontend-only for assignment scope.
- Admin actions update local state and persist in browser local storage.
