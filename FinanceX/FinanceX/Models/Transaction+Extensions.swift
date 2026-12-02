import Foundation

extension Array where Element == Transaction {
    var totalIncome: Double {
        self.filter { $0.type == .income }.reduce(0) { $0 + $1.amount }
    }
    
    var totalExpense: Double {
        self.filter { $0.type == .expense }.reduce(0) { $0 + $1.amount }
    }
    
    var balance: Double {
        totalIncome - totalExpense
    }
    
    var savings: Double {
        balance
    }
}
