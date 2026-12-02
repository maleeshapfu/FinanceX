import React, { useState } from 'react';
import { getAllCategories } from '../models/types';
import type { Transaction, TransactionType } from '../models/types';

interface Props {
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
  onCancel: () => void;
}

export const AddTransaction: React.FC<Props> = ({ onSave, onCancel }) => {
  const [type, setType] = useState<TransactionType>('Expense');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');

  const categories = getAllCategories(type);

  const handleSave = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert('Please enter a valid amount.');
      return;
    }
    if (!category) {
      alert('Please select a category.');
      return;
    }
    onSave({
      amount: numAmount,
      type,
      category,
      date,
      note,
    });
  };

  return (
    <div className="glass" style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 200,
      display: 'flex', justifyContent: 'center'
    }}>
      <div style={{ width: '100%', maxWidth: 600, padding: 16, overflowY: 'auto' }}>
        <div className="flex-row space-between" style={{ marginBottom: 24, paddingTop: 16 }}>
          <button onClick={onCancel} style={{ background: 'none', border: 'none', color: 'var(--tint-color)', fontSize: 17, cursor: 'pointer' }}>Cancel</button>
          <h2 style={{ margin: 0 }}>Add Transaction</h2>
          <button onClick={handleSave} style={{ background: 'none', border: 'none', color: 'var(--tint-color)', fontSize: 17, fontWeight: 600, cursor: 'pointer' }}>Save</button>
        </div>

        <div className="segmented-picker">
          <button className={type === 'Expense' ? 'active' : ''} onClick={() => { setType('Expense'); setCategory(''); }}>Expense</button>
          <button className={type === 'Income' ? 'active' : ''} onClick={() => { setType('Income'); setCategory(''); }}>Income</button>
        </div>

        <div className="card flex-row gap-4" style={{ padding: '8px 16px' }}>
          <span style={{ fontSize: 24, color: 'var(--text-secondary)' }}>$</span>
          <input 
            type="number" 
            placeholder="Amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ border: 'none', margin: 0, fontSize: 24, padding: '16px 0', background: 'transparent' }}
          />
        </div>

        <div className="card">
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ border: 'none', margin: 0, background: 'transparent', padding: '8px 0' }}
          />
        </div>

        <h3 className="mb-4">Category</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.name)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                background: 'none', border: 'none', cursor: 'pointer',
                opacity: category === cat.name ? 1 : 0.5
              }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: 28,
                backgroundColor: category === cat.name ? 'var(--tint-color)' : 'var(--glass-bg)',
                backdropFilter: 'var(--glass-blur)',
                WebkitBackdropFilter: 'var(--glass-blur)',
                border: '1px solid var(--glass-border)',
                color: category === cat.name ? 'white' : 'var(--text-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 8px var(--shadow-color)'
              }}>
                <cat.icon size={24} />
              </div>
              <span className="caption">{cat.name}</span>
            </button>
          ))}
        </div>

        <h3 className="mb-4">Note (Optional)</h3>
        <input 
          type="text" 
          placeholder="Enter note" 
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>
    </div>
  );
};
