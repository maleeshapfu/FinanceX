import React, { useState } from 'react';
import { Inbox } from 'lucide-react';
import type { Transaction } from '../models/types';
import { TransactionCard } from '../components/TransactionCard';

interface Props {
  transactions: Transaction[];
}

export const TransactionsList: React.FC<Props> = ({ transactions }) => {
  const [filter, setFilter] = useState<'All' | 'Income' | 'Expense'>('All');
  const [search, setSearch] = useState('');

  const filtered = transactions.filter(t => {
    if (filter !== 'All' && t.type !== filter) return false;
    if (search && !t.category.toLowerCase().includes(search.toLowerCase()) && !t.note.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <h1 className="mt-4">Transactions</h1>
      
      <div style={{ padding: '0 16px' }}>
        <div className="segmented-picker">
          <button className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>All</button>
          <button className={filter === 'Income' ? 'active' : ''} onClick={() => setFilter('Income')}>Income</button>
          <button className={filter === 'Expense' ? 'active' : ''} onClick={() => setFilter('Expense')}>Expense</button>
        </div>

        <input 
          type="text" 
          placeholder="Search category or note" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filtered.length === 0 ? (
          <div className="flex-col" style={{ alignItems: 'center', padding: '40px 0', opacity: 0.5 }}>
            <Inbox size={48} style={{ marginBottom: 16, color: 'var(--text-secondary)' }} />
            <h3>No Transactions</h3>
            <span>Try changing your filter.</span>
          </div>
        ) : (
          filtered.map(t => <TransactionCard key={t.id} transaction={t} />)
        )}
      </div>
    </div>
  );
};
