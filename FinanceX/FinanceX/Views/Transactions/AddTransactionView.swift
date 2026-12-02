import SwiftUI
import SwiftData

struct AddTransactionView: View {
    @Environment(\.dismiss) private var dismiss
    @Environment(\.modelContext) private var modelContext
    @State private var viewModel = AddTransactionViewModel()
    
    var body: some View {
        NavigationStack {
            Form {
                Section(header: Text("Details")) {
                    Picker("Type", selection: $viewModel.selectedType) {
                        ForEach(TransactionType.allCases, id: \.self) { type in
                            Text(type.rawValue).tag(type)
                        }
                    }
                    .pickerStyle(.segmented)
                    
                    HStack {
                        Text(Locale.current.currencySymbol ?? "$")
                            .foregroundColor(.secondary)
                        TextField("Amount", text: $viewModel.amountText)
                            .keyboardType(.decimalPad)
                    }
                    
                    DatePicker("Date", selection: $viewModel.date, displayedComponents: .date)
                }
                
                Section(header: Text("Category")) {
                    let categories = TransactionCategory.allCategories(for: viewModel.selectedType)
                    
                    Picker("Select Category", selection: $viewModel.selectedCategory) {
                        Text("None").tag(TransactionCategory?(nil))
                        ForEach(categories) { category in
                            HStack {
                                Image(systemName: category.icon)
                                Text(category.name)
                            }
                            .tag(TransactionCategory?(category))
                        }
                    }
                }
                
                Section(header: Text("Note (Optional)")) {
                    TextField("Enter note", text: $viewModel.note)
                }
            }
            .navigationTitle("Add Transaction")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") {
                        dismiss()
                    }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") {
                        if let transaction = viewModel.createTransaction() {
                            modelContext.insert(transaction)
                            dismiss()
                        }
                    }
                    .disabled(!viewModel.isValid)
                }
            }
            .onChange(of: viewModel.selectedType) { _, _ in
                viewModel.selectedCategory = nil
            }
        }
    }
}
