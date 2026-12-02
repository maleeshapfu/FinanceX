# FinanceX

A cross-platform personal finance tracker built as a **native iOS application** and a **companion web application** for tracking income, expenses, savings, and spending breakdowns.

- **Repository:** [https://github.com/maleeshapfu/FinanceX](https://github.com/maleeshapfu/FinanceX)
- **Live Web App:** [https://financex-c4110.web.app](https://financex-c4110.web.app) *(Firebase Hosting)*

---

## Features

- **Dashboard:** Real-time current balance with total income, total expenses, and the 10 most recent transactions.
- **Transactions & Filtering:** Add, browse, filter (`All`, `Income`, `Expense`), and search transactions by category or note.
- **Categorized Entries:** Built-in category presets:
  - **Expenses:** Food, Transport, Shopping, Bills, Education, Entertainment, Health, Other
  - **Income:** Salary, Freelance, Business, Investments, Gift, Other
- **Statistics & Analytics:**
  - **iOS:** Income vs. expense cards, net savings summary, and an interactive **Swift Charts** donut chart (`SectorMark`) for category-level expense breakdown.
  - **Web:** Income vs. expense cards, net savings summary, and category-level progress breakdown bars.
- **Settings & Data Controls:** Light/dark theme toggle, CSV export (`FinanceX_Data.csv`), and full local data reset.

---

## Tech Stack

| Layer | iOS ([`FinanceX/`](./FinanceX/README.md)) | Web ([`FinanceX-Web/`](./FinanceX-Web/README.md)) |
| :--- | :--- | :--- |
| **Language** | Swift | TypeScript |
| **UI Framework** | SwiftUI, Swift Charts | React 19 |
| **Architecture** | MVVM (`Models`, `ViewModels`, `Views`) | Component-based + Custom Hooks (`useTransactions`) |
| **Persistence** | SwiftData (`@Model`, `ModelContainer`) | Browser `localStorage` |
| **Build & Tooling** | Xcode, XCTest (`FinanceXTests`, `FinanceXUITests`) | Vite 8, Oxlint, Lucide React |
| **Hosting** | iOS Simulator / Device | Firebase Hosting |

---

## Repository Structure

```text
FinanceX/
├── README.md
├── FinanceX/                  # Native iOS app (SwiftUI + SwiftData + Swift Charts)
│   ├── README.md
│   ├── FinanceX/
│   │   ├── Models/            # SwiftData Transaction model, categories & extensions
│   │   ├── ViewModels/        # AddTransactionViewModel & StatisticsViewModel
│   │   ├── Views/             # Dashboard, Transactions, Statistics, Settings
│   │   └── Components/        # Reusable UI components (TransactionCard)
│   ├── FinanceXTests/         # Unit tests
│   └── FinanceXUITests/       # UI tests
└── FinanceX-Web/              # Companion web app (React + TypeScript + Vite)
    ├── README.md
    ├── src/
    │   ├── components/        # Navigation, BottomNav, StatCard, TransactionCard
    │   ├── hooks/             # useTransactions localStorage persistence hook
    │   ├── models/            # TypeScript types & category definitions
    │   └── pages/             # Dashboard, TransactionsList, Statistics, Settings, AddTransaction
    └── package.json
```

---

## Getting Started

### Web Application (`FinanceX-Web`)

```bash
cd FinanceX-Web
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # Type-check with tsc and bundle with Vite
npm run lint     # Lint with oxlint
npm run preview  # Preview the production build locally
```

### iOS Application (`FinanceX`)

1. Open `FinanceX/FinanceX.xcodeproj` in Xcode.
2. Select an iOS Simulator or connected iPhone.
3. Build and run (`⌘R`).
