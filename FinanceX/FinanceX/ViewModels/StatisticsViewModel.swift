import Foundation

struct CategorySummary: Identifiable {
    let id = UUID()
    let categoryName: String
    let amount: Double
}

@Observable
final class StatisticsViewModel {
    func expenseBreakdown(from transactions: [Transaction]) -> [CategorySummary] {
        let expenses = transactions.filter { $0.type == .expense }
        var dictionary: [String: Double] = [:]
        for expense in expenses {
            dictionary[expense.category, default: 0] += expense.amount
        }
        return dictionary.map { CategorySummary(categoryName: $0.key, amount: $0.value) }
                         .sorted(by: { $0.amount > $1.amount })
    }
}
