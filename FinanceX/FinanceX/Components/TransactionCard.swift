import UIKit
import SwiftUI

struct TransactionCard: View {
    let transaction: Transaction
    
    var body: some View {
        HStack(spacing: 16) {
            let category = TransactionCategory.allCategories(for: transaction.type).first(where: { $0.name == transaction.category })
            
            ZStack {
                Circle()
                    .fill(transaction.type == .income ? Color.green.opacity(0.15) : Color.red.opacity(0.15))
                    .frame(width: 50, height: 50)
                
                Image(systemName: category?.icon ?? "ellipsis.circle")
                    .font(.title3)
                    .foregroundColor(transaction.type == .income ? .green : .red)
            }
            
            VStack(alignment: .leading, spacing: 4) {
                Text(transaction.category)
                    .font(.headline)
                if !transaction.note.isEmpty {
                    Text(transaction.note)
                        .font(.subheadline)
                        .foregroundColor(.secondary)
                        .lineLimit(1)
                }
            }
            
            Spacer()
            
            VStack(alignment: .trailing, spacing: 4) {
                Text(transaction.amount, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                    .font(.headline)
                    .foregroundColor(transaction.type == .income ? .green : .primary)
                Text(transaction.date, format: .dateTime.month().day().year())
                    .font(.caption)
                    .foregroundColor(.secondary)
            }
        }
        .padding()
        .background(Color(UIColor.systemBackground))
        .cornerRadius(16)
        .shadow(color: Color.black.opacity(0.05), radius: 5, x: 0, y: 2)
    }
}
