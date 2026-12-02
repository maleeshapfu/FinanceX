import React from 'react';
import { FileText } from 'lucide-react';
import type { Transaction } from '../models/types';
import { TransactionCard } from '../components/TransactionCard';

interface Props {
  transactions: Transaction[];
}

export const Dashboard: React.FC<Props> = ({ transactions }) => {
  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const recentTransactions = transactions.slice(0, 10);

  return (
    <div>
      <h1 className="mt-4">Dashboard</h1>
      
      <div className="card" style={{ margin: '0 16px 24px 16px', backgroundColor: 'var(--bg-secondary)' }}>
        <span className="caption">Current Balance</span>
        <div style={{ fontSize: 40, fontWeight: 700, margin: '8px 0' }}>
          ${balance.toFixed(2)}
        </div>
        
        <div className="flex-row space-between" style={{ marginTop: 24 }}>
          <div className="flex-col gap-2">
            <div className="flex-row gap-2">
              <span style={{ color: 'var(--accent-green)' }}>↓</span>
              <span className="caption">Income</span>
            </div>
            <span style={{ fontWeight: 600 }}>${totalIncome.toFixed(2)}</span>
          </div>
          
          <div className="flex-col gap-2">
            <div className="flex-row gap-2">
              <span style={{ color: 'var(--accent-red)' }}>↑</span>
              <span className="caption">Expenses</span>
            </div>
            <span style={{ fontWeight: 600 }}>${totalExpense.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        <h2 style={{ marginBottom: 16 }}>Recent Transactions</h2>
        {recentTransactions.length === 0 ? (
          <div className="flex-col" style={{ alignItems: 'center', padding: '40px 0', opacity: 0.5 }}>
            <FileText size={48} style={{ marginBottom: 16, color: 'var(--text-secondary)' }} />
            <h3>No transactions yet</h3>
            <span>Tap the + button to add one</span>
          </div>
        ) : (
          recentTransactions.map(t => (
            <TransactionCard key={t.id} transaction={t} />
          ))
        )}
      </div>
    </div>
  );
};
