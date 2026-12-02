import Foundation

struct TransactionCategory: Identifiable, Hashable {
    let id = UUID()
    let name: String
    let icon: String
    let type: TransactionType
    
    static let expenseCategories: [TransactionCategory] = [
        TransactionCategory(name: "Food", icon: "fork.knife", type: .expense),
        TransactionCategory(name: "Transport", icon: "car", type: .expense),
        TransactionCategory(name: "Shopping", icon: "bag", type: .expense),
        TransactionCategory(name: "Bills", icon: "doc.text", type: .expense),
        TransactionCategory(name: "Education", icon: "book", type: .expense),
        TransactionCategory(name: "Entertainment", icon: "tv", type: .expense),
        TransactionCategory(name: "Health", icon: "cross.case", type: .expense),
        TransactionCategory(name: "Other", icon: "ellipsis.circle", type: .expense)
    ]
    
    static let incomeCategories: [TransactionCategory] = [
        TransactionCategory(name: "Salary", icon: "banknote", type: .income),
        TransactionCategory(name: "Freelance", icon: "laptopcomputer", type: .income),
        TransactionCategory(name: "Business", icon: "briefcase", type: .income),
        TransactionCategory(name: "Investments", icon: "chart.line.uptrend.xyaxis", type: .income),
        TransactionCategory(name: "Gift", icon: "gift", type: .income),
        TransactionCategory(name: "Other", icon: "ellipsis.circle", type: .income)
    ]
    
    static func allCategories(for type: TransactionType) -> [TransactionCategory] {
        return type == .income ? incomeCategories : expenseCategories
    }
}
