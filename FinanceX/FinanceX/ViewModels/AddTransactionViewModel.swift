import Foundation
import Observation

@Observable
final class AddTransactionViewModel {
    var amountText: String = ""
    var selectedType: TransactionType = .expense
    var selectedCategory: TransactionCategory?
    var date: Date = Date()
    var note: String = ""
    
    var isValid: Bool {
        guard let amount = Double(amountText), amount > 0 else { return false }
        guard selectedCategory != nil else { return false }
        return true
    }
    
    func createTransaction() -> Transaction? {
        guard isValid, let amount = Double(amountText), let category = selectedCategory else { return nil }
        return Transaction(amount: amount, type: selectedType, category: category.name, date: date, note: note)
    }
}
