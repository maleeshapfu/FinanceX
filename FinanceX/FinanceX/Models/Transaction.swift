import Foundation
import SwiftData

@Model
final class Transaction {
    var id: UUID
    var amount: Double
    var type: TransactionType
    var category: String
    var date: Date
    var note: String
    
    init(id: UUID = UUID(), amount: Double, type: TransactionType, category: String, date: Date = Date(), note: String = "") {
        self.id = id
        self.amount = amount
        self.type = type
        self.category = category
        self.date = date
        self.note = note
    }
}
