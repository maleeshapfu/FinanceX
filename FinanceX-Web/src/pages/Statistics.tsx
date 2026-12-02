import React from 'react';
import { BarChart } from 'lucide-react';
import type { Transaction } from '../models/types';
import { StatCard } from '../components/StatCard';

interface Props {
  transactions: Transaction[];
}

export const Statistics: React.FC<Props> = ({ transactions }) => {
  const totalIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);
  const savings = totalIncome - totalExpense;

  const expenses = transactions.filter(t => t.type === 'Expense');
  const breakdown: Record<string, number> = {};
  
  expenses.forEach(e => {
    breakdown[e.category] = (breakdown[e.category] || 0) + e.amount;
  });

  const breakdownArray = Object.entries(breakdown)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div>
      <h1 className="mt-4">Statistics</h1>
      
      <div className="flex-row gap-4" style={{ padding: '0 16px', marginBottom: 24 }}>
        <StatCard title="Income" amount={totalIncome} color="var(--accent-green)" />
        <StatCard title="Expenses" amount={totalExpense} color="var(--accent-red)" />
      </div>

      <div className="card text-center" style={{ margin: '0 16px 24px 16px' }}>
        <span className="caption">Savings</span>
        <div style={{ fontSize: 34, fontWeight: 700, margin: '8px 0', color: savings >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
          ${savings.toFixed(2)}
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        <h2 style={{ marginBottom: 16 }}>Expense Breakdown</h2>
        {breakdownArray.length === 0 ? (
          <div className="flex-col" style={{ alignItems: 'center', padding: '40px 0', opacity: 0.5 }}>
            <BarChart size={48} style={{ marginBottom: 16, color: 'var(--text-secondary)' }} />
            <h3>No Expenses</h3>
            <span>Add expenses to see your breakdown.</span>
          </div>
        ) : (
          <div className="flex-col gap-4">
            {breakdownArray.map(item => {
              const percentage = (item.amount / totalExpense) * 100;
              return (
                <div key={item.category} className="flex-col gap-2">
                  <div className="flex-row space-between">
                    <span style={{ fontWeight: 500 }}>{item.category}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>${item.amount.toFixed(2)}</span>
                  </div>
                  <div style={{ width: '100%', height: 8, backgroundColor: 'var(--border-color)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: 'var(--tint-color)' }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
