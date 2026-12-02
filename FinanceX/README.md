# FinanceX (iOS)

The native iOS application for **FinanceX**, built with **SwiftUI**, **SwiftData**, and **Swift Charts** using an **MVVM** architecture.

---

## Architecture & Tech Stack

- **Language:** Swift
- **UI Framework:** SwiftUI (`NavigationStack`, `TabView`)
- **Charts:** Apple Swift Charts (`SectorMark` donut chart in `StatisticsView`)
- **Persistence:** SwiftData (`@Model`, `ModelContainer`, `@Query`)
- **Preferences & Export:** `@AppStorage("isDarkMode")` for theme persistence and `UniformTypeIdentifiers` (`fileExporter`) for CSV export
- **Testing:** XCTest (`FinanceXTests` & `FinanceXUITests`)

---

## Project Structure

```text
FinanceX/
├── FinanceX.xcodeproj
├── FinanceX/
│   ├── FinanceXApp.swift          # App entry point & SwiftData ModelContainer setup
│   ├── ContentView.swift          # Root view & appearance color scheme binding
│   ├── Components/
│   │   └── TransactionCard.swift
│   ├── Models/
│   │   ├── Transaction.swift      # @Model SwiftData entity
│   │   ├── TransactionType.swift  # Income / Expense enum
│   │   ├── Category.swift         # Expense & income category definitions
│   │   └── Transaction+Extensions.swift
│   ├── ViewModels/
│   │   ├── AddTransactionViewModel.swift
│   │   └── StatisticsViewModel.swift
│   └── Views/
│       ├── MainTabView.swift
│       ├── Dashboard/DashboardView.swift
│       ├── Transactions/TransactionListView.swift
│       ├── Transactions/AddTransactionView.swift
│       ├── Statistics/StatisticsView.swift
│       └── Settings/SettingsView.swift
├── FinanceXTests/
└── FinanceXUITests/
```

---

## Running Locally

1. Open `FinanceX.xcodeproj` in Xcode.
2. Choose an iOS Simulator or physical iOS device.
3. Press **Run** (`⌘R`) to launch the app, or **Test** (`⌘U`) to execute `FinanceXTests` and `FinanceXUITests`.
