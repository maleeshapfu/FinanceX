import UIKit
import SwiftUI
import SwiftData

struct DashboardView: View {
    @Query(sort: \Transaction.date, order: .reverse) private var transactions: [Transaction]
    @State private var showingAddTransaction = false
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 24) {
                    // Balance Card
                    VStack(spacing: 8) {
                        Text("Current Balance")
                            .font(.subheadline)
                            .foregroundColor(.secondary)
                        Text(transactions.balance, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                            .font(.system(size: 40, weight: .bold, design: .rounded))
                        
                        HStack(spacing: 40) {
                            VStack {
                                HStack {
                                    Image(systemName: "arrow.down.circle.fill")
                                        .foregroundColor(.green)
                                    Text("Income")
                                        .font(.subheadline)
                                        .foregroundColor(.secondary)
                                }
                                Text(transactions.totalIncome, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                                    .font(.headline)
                            }
                            
                            VStack {
                                HStack {
                                    Image(systemName: "arrow.up.circle.fill")
                                        .foregroundColor(.red)
                                    Text("Expenses")
                                        .font(.subheadline)
                                        .foregroundColor(.secondary)
                                }
                                Text(transactions.totalExpense, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                                    .font(.headline)
                            }
                        }
                        .padding(.top, 16)
                    }
                    .padding(24)
                    .background(Color(UIColor.secondarySystemBackground))
                    .cornerRadius(24)
                    .padding(.horizontal)
                    
                    // Recent Transactions
                    VStack(alignment: .leading, spacing: 16) {
                        HStack {
                            Text("Recent Transactions")
                                .font(.title2.bold())
                            Spacer()
                        }
                        .padding(.horizontal)
                        
                        if transactions.isEmpty {
                            VStack(spacing: 16) {
                                Image(systemName: "doc.text.magnifyingglass")
                                    .font(.system(size: 48))
                                    .foregroundColor(.secondary)
                                Text("No transactions yet")
                                    .font(.headline)
                                    .foregroundColor(.secondary)
                                Text("Tap the + button to add one")
                                    .font(.subheadline)
                                    .foregroundColor(.secondary)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.top, 40)
                        } else {
                            LazyVStack(spacing: 12) {
                                ForEach(transactions.prefix(10)) { transaction in
                                    TransactionCard(transaction: transaction)
                                        .padding(.horizontal)
                                }
                            }
                        }
                    }
                }
                .padding(.vertical)
            }
            .navigationTitle("Dashboard")
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button {
                        showingAddTransaction = true
                    } label: {
                        Image(systemName: "plus.circle.fill")
                            .font(.title2)
                            .foregroundColor(.green)
                    }
                }
            }
            .sheet(isPresented: $showingAddTransaction) {
                AddTransactionView()
            }
        }
    }
}
