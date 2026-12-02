import UIKit
import SwiftUI
import SwiftData
import Charts

struct StatisticsView: View {
    @Query private var transactions: [Transaction]
    @State private var viewModel = StatisticsViewModel()
    
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 24) {
                    // Summary Cards
                    HStack(spacing: 16) {
                        StatCard(title: "Income", amount: transactions.totalIncome, color: .green)
                        StatCard(title: "Expenses", amount: transactions.totalExpense, color: .red)
                    }
                    .padding(.horizontal)
                    
                    VStack(spacing: 8) {
                        Text("Savings")
                            .font(.headline)
                            .foregroundColor(.secondary)
                        Text(transactions.savings, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                            .font(.system(size: 34, weight: .bold, design: .rounded))
                            .foregroundColor(transactions.savings >= 0 ? .green : .red)
                    }
                    .frame(maxWidth: .infinity)
                    .padding()
                    .background(Color(UIColor.secondarySystemBackground))
                    .cornerRadius(16)
                    .padding(.horizontal)
                    
                    // Expense Breakdown
                    let breakdown = viewModel.expenseBreakdown(from: transactions)
                    
                    if !breakdown.isEmpty {
                        VStack(alignment: .leading, spacing: 16) {
                            Text("Expense Breakdown")
                                .font(.title2.bold())
                                .padding(.horizontal)
                            
                            Chart(breakdown) { item in
                                SectorMark(
                                    angle: .value("Amount", item.amount),
                                    innerRadius: .ratio(0.5),
                                    angularInset: 1.5
                                )
                                .cornerRadius(4)
                                .foregroundStyle(by: .value("Category", item.categoryName))
                            }
                            .frame(height: 250)
                            .padding()
                            
                            VStack(spacing: 12) {
                                ForEach(breakdown) { item in
                                    HStack {
                                        Text(item.categoryName)
                                        Spacer()
                                        Text(item.amount, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                                            .foregroundColor(.secondary)
                                    }
                                }
                            }
                            .padding(.horizontal)
                        }
                    } else {
                        ContentUnavailableView("No Expenses", systemImage: "chart.pie", description: Text("Add expenses to see your breakdown."))
                            .padding(.top, 40)
                    }
                }
                .padding(.vertical)
            }
            .navigationTitle("Statistics")
        }
    }
}

struct StatCard: View {
    let title: String
    let amount: Double
    let color: Color
    
    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title)
                .font(.subheadline)
                .foregroundColor(.secondary)
            Text(amount, format: .currency(code: Locale.current.currency?.identifier ?? "USD"))
                .font(.headline)
                .foregroundColor(color)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding()
        .background(Color(UIColor.secondarySystemBackground))
        .cornerRadius(16)
    }
}
