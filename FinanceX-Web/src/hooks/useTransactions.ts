import { useState, useEffect } from 'react';
import type { Transaction } from '../models/types';

const STORAGE_KEY = 'financex_transactions';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse transactions', e);
      }
    }
  }, []);

  const saveTransactions = (newTransactions: Transaction[]) => {
    setTransactions(newTransactions);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions));
  };

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
    };
    saveTransactions([newTransaction, ...transactions]);
  };

  const deleteAll = () => {
    saveTransactions([]);
  };

  return {
    transactions,
    addTransaction,
    deleteAll,
  };
};
