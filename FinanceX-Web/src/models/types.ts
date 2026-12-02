import { 
  Utensils, Car, ShoppingBag, FileText, GraduationCap, Tv, Activity, MoreHorizontal,
  Banknote, Laptop, Briefcase, TrendingUp, Gift
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type TransactionType = 'Income' | 'Expense';

export interface TransactionCategory {
  id: string;
  name: string;
  icon: LucideIcon;
  type: TransactionType;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // ISO string
  note: string;
}

export const expenseCategories: TransactionCategory[] = [
  { id: '1', name: 'Food', icon: Utensils, type: 'Expense' },
  { id: '2', name: 'Transport', icon: Car, type: 'Expense' },
  { id: '3', name: 'Shopping', icon: ShoppingBag, type: 'Expense' },
  { id: '4', name: 'Bills', icon: FileText, type: 'Expense' },
  { id: '5', name: 'Education', icon: GraduationCap, type: 'Expense' },
  { id: '6', name: 'Entertainment', icon: Tv, type: 'Expense' },
  { id: '7', name: 'Health', icon: Activity, type: 'Expense' },
  { id: '8', name: 'Other', icon: MoreHorizontal, type: 'Expense' },
];

export const incomeCategories: TransactionCategory[] = [
  { id: '9', name: 'Salary', icon: Banknote, type: 'Income' },
  { id: '10', name: 'Freelance', icon: Laptop, type: 'Income' },
  { id: '11', name: 'Business', icon: Briefcase, type: 'Income' },
  { id: '12', name: 'Investments', icon: TrendingUp, type: 'Income' },
  { id: '13', name: 'Gift', icon: Gift, type: 'Income' },
  { id: '14', name: 'Other', icon: MoreHorizontal, type: 'Income' },
];

export const getAllCategories = (type: TransactionType) => {
  return type === 'Income' ? incomeCategories : expenseCategories;
};
