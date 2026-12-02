# FinanceX

A cross-platform personal finance tracker built as a **native iOS application** and a **companion web application** for tracking income, expenses, savings, and spending breakdowns.

- **Live Web App:** [https://financex-c4110.web.app](https://financex-c4110.web.app) *(Firebase Hosting)*

---

## Features

- **Dashboard:** Real-time balance calculation with total income, total expenses, and recent transaction history.
- **Transaction Management:** Add and browse income and expense transactions with amounts, dates, notes, and built-in categories:
  - **Expenses:** Food, Transport, Shopping, Bills, Education, Entertainment, Health, Other
  - **Income:** Salary, Freelance, Business, Investments, Gift, Other
- **Statistics:** Income vs. expense comparison, net savings summary, and category-level expense breakdown.
- **Settings & Data Controls:** Light/dark theme support, CSV export (`FinanceX_Data.csv`), and local data management.

---

## Tech Stack

| Layer | iOS (`FinanceX/`) | Web (`FinanceX-Web/`) |
| :--- | :--- | :--- |
| **Language** | Swift | TypeScript |
| **UI Framework** | SwiftUI | React 19 |
| **Architecture** | MVVM (`Models`, `ViewModels`, `Views`) | Component-based + Custom Hooks |
| **Persistence** | SwiftData (`@Model`, `ModelContainer`) | Browser `localStorage` |
| **Build & Tooling** | Xcode, XCTest (`FinanceXTests`, `FinanceXUITests`) | Vite 8, Oxlint, Lucide React |
| **Hosting** | iOS Simulator / Device | Firebase Hosting |

---

## Repository Structure

```text
FinanceX/
├── FinanceX/                  # Native iOS app (SwiftUI + SwiftData)
│   ├── FinanceX/
│   │   ├── Models/            # SwiftData Transaction model & categories
│   │   ├── ViewModels/        # AddTransaction & Statistics view models
│   │   ├── Views/             # Dashboard, Transactions, Statistics, Settings
│   │   └── Components/        # Reusable UI components
│   ├── FinanceXTests/         # Unit tests
│   └── FinanceXUITests/       # UI tests
└── FinanceX-Web/              # Companion web app (React + TypeScript + Vite)
    ├── src/
    │   ├── components/        # Navigation, cards, stat widgets
    │   ├── hooks/             # useTransactions localStorage hook
    │   ├── models/            # TypeScript interfaces & categories
    │   └── pages/             # Dashboard, TransactionsList, Statistics, Settings, AddTransaction
    └── package.json
```

---

## Running Locally

### Web Application (`FinanceX-Web`)

```bash
cd FinanceX-Web
npm install
npm run dev
```

Build for production:

```bash
cd FinanceX-Web
npm run build
```

### iOS Application (`FinanceX`)

1. Open `FinanceX/FinanceX.xcodeproj` in Xcode.
2. Select an iOS simulator or connected device.
3. Press **Run** (`⌘R`).
