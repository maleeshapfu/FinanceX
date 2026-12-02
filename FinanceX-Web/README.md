# FinanceX Web

The companion web application for **FinanceX**, built with **React 19**, **TypeScript**, and **Vite**, and hosted on **Firebase Hosting**.

- **Live Demo:** [https://financex-c4110.web.app](https://financex-c4110.web.app)

---

## Tech Stack

- **Framework:** React 19
- **Language:** TypeScript
- **Bundler:** Vite 8
- **Icons:** Lucide React
- **Linter:** Oxlint (`oxlint`)
- **Storage:** Client-side persistence via Browser `localStorage` (`financex_transactions`)
- **Hosting:** Firebase Hosting

---

## Project Structure

```text
FinanceX-Web/
├── index.html
├── package.json
├── vite.config.ts
├── public/
└── src/
    ├── App.tsx                    # Root layout, tab state & theme initialization
    ├── components/
    │   ├── Navigation.tsx         # Desktop sidebar / navigation wrapper
    │   ├── BottomNav.tsx          # Mobile bottom navigation bar
    │   ├── StatCard.tsx           # Income & expense summary card
    │   └── TransactionCard.tsx    # Individual transaction row
    ├── hooks/
    │   └── useTransactions.ts     # localStorage state & CRUD hook
    ├── models/
    │   └── types.ts               # Transaction interfaces & categories
    └── pages/
        ├── Dashboard.tsx          # Balance overview & recent transactions
        ├── TransactionsList.tsx   # Segmented filter (All/Income/Expense) & search
        ├── AddTransaction.tsx     # Modal form for adding transactions
        ├── Statistics.tsx         # Savings summary & expense category breakdown
        └── Settings.tsx           # Dark mode toggle, CSV export & data reset
```

---

## Available Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start Vite development server
npm run build    # Run TypeScript build check and bundle to dist/
npm run lint     # Run oxlint across the codebase
npm run preview  # Preview the production dist/ build locally
```
