import SwiftUI
import SwiftData
import UniformTypeIdentifiers

struct SettingsView: View {
    @Environment(\.modelContext) private var modelContext
    @AppStorage("isDarkMode") private var isDarkMode = false
    @Query private var transactions: [Transaction]
    @State private var showingDeleteConfirmation = false
    @State private var csvDocument: CSVDocument?
    @State private var showingExporter = false
    
    var body: some View {
        NavigationStack {
            Form {
                Section(header: Text("Appearance")) {
                    Toggle("Dark Mode", isOn: $isDarkMode)
                }
                
                Section(header: Text("Data Management")) {
                    Button {
                        exportCSV()
                    } label: {
                        HStack {
                            Image(systemName: "square.and.arrow.up")
                            Text("Export Data as CSV")
                        }
                    }
                    
                    Button(role: .destructive) {
                        showingDeleteConfirmation = true
                    } label: {
                        HStack {
                            Image(systemName: "trash")
                            Text("Delete All Data")
                        }
                    }
                }
                
                Section(header: Text("About")) {
                    HStack {
                        Text("Version")
                        Spacer()
                        Text("1.0.0")
                            .foregroundColor(.secondary)
                    }
                    HStack {
                        Text("App")
                        Spacer()
                        Text("FinanceX")
                            .foregroundColor(.secondary)
                    }
                }
            }
            .navigationTitle("Settings")
            .confirmationDialog("Are you sure you want to delete all data?", isPresented: $showingDeleteConfirmation, titleVisibility: .visible) {
                Button("Delete All", role: .destructive) {
                    deleteAllData()
                }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text("This action cannot be undone.")
            }
            .fileExporter(isPresented: $showingExporter, document: csvDocument, contentType: .commaSeparatedText, defaultFilename: "FinanceX_Data") { result in
                switch result {
                case .success:
                    print("Export successful")
                case .failure(let error):
                    print("Export failed: \(error.localizedDescription)")
                }
            }
        }
    }
    
    private func exportCSV() {
        var csvString = "Date,Type,Category,Amount,Note\n"
        let dateFormatter = DateFormatter()
        dateFormatter.dateStyle = .short
        
        for transaction in transactions {
            let date = dateFormatter.string(from: transaction.date)
            let type = transaction.type.rawValue
            let category = transaction.category
            let amount = String(format: "%.2f", transaction.amount)
            let note = transaction.note.replacingOccurrences(of: ",", with: " ") // simple escaping
            
            csvString += "\(date),\(type),\(category),\(amount),\(note)\n"
        }
        
        csvDocument = CSVDocument(message: csvString)
        showingExporter = true
    }
    
    private func deleteAllData() {
        do {
            try modelContext.delete(model: Transaction.self)
        } catch {
            print("Failed to delete all transactions: \(error)")
        }
    }
}

struct CSVDocument: FileDocument {
    static var readableContentTypes: [UTType] { [.commaSeparatedText] }
    var message: String
    
    init(message: String = "") {
        self.message = message
    }
    
    init(configuration: ReadConfiguration) throws {
        if let data = configuration.file.regularFileContents {
            message = String(decoding: data, as: UTF8.self)
        } else {
            message = ""
        }
    }
    
    func fileWrapper(configuration: WriteConfiguration) throws -> FileWrapper {
        let data = message.data(using: .utf8)!
        return FileWrapper(regularFileWithContents: data)
    }
}
