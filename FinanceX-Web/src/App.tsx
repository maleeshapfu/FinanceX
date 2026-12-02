import { useState, useEffect } from 'react';
import { useTransactions } from './hooks/useTransactions';
import { Navigation } from './components/Navigation';
import type { Tab } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { TransactionsList } from './pages/TransactionsList';
import { AddTransaction } from './pages/AddTransaction';
import { Statistics } from './pages/Statistics';
import { Settings } from './pages/Settings';
import './App.css'; 

function App() {
  const { transactions, addTransaction, deleteAll } = useTransactions();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else if (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  return (
    <div className="app-container">
      <Navigation 
        activeTab={activeTab} 
        onChange={setActiveTab} 
        onAddClick={() => setShowAdd(true)} 
      />

      <div className="content-area">
        {activeTab === 'dashboard' && <Dashboard transactions={transactions} />}
        {activeTab === 'transactions' && <TransactionsList transactions={transactions} />}
        {activeTab === 'statistics' && <Statistics transactions={transactions} />}
        {activeTab === 'settings' && <Settings transactions={transactions} onDeleteAll={deleteAll} />}
      </div>

      {showAdd && (
        <AddTransaction 
          onCancel={() => setShowAdd(false)}
          onSave={(t) => {
            addTransaction(t);
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}

export default App;
