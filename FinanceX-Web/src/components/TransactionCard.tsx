import React from 'react';
import { getAllCategories } from '../models/types';
import type { Transaction } from '../models/types';

interface Props {
  transaction: Transaction;
}

export const TransactionCard: React.FC<Props> = ({ transaction }) => {
  const category = getAllCategories(transaction.type).find(c => c.name === transaction.category);
  const isIncome = transaction.type === 'Income';

  return (
    <div className="card flex-row space-between" style={{ padding: '12px 16px' }}>
      <div className="flex-row gap-4">
        <div style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          backgroundColor: isIncome ? 'rgba(52, 199, 89, 0.15)' : 'rgba(255, 59, 48, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isIncome ? 'var(--accent-green)' : 'var(--accent-red)'
        }}>
          {category?.icon ? <category.icon size={24} /> : '⋯'}
        </div>
        <div className="flex-col">
          <span style={{ fontWeight: 600, fontSize: 17 }}>{transaction.category}</span>
          {transaction.note && (
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
              {transaction.note}
            </span>
          )}
        </div>
      </div>
      <div className="flex-col" style={{ alignItems: 'flex-end' }}>
        <span style={{ 
          fontWeight: 600, 
          fontSize: 17, 
          color: isIncome ? 'var(--accent-green)' : 'var(--text-primary)' 
        }}>
          {isIncome ? '+' : '-'}${transaction.amount.toFixed(2)}
        </span>
        <span className="caption">
          {new Date(transaction.date).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};
