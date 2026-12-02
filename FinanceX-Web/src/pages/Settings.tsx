import React, { useState, useEffect } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import type { Transaction } from '../models/types';

interface Props {
  transactions: Transaction[];
  onDeleteAll: () => void;
}

export const Settings: React.FC<Props> = ({ transactions, onDeleteAll }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      setIsDarkMode(true);
    } else if (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  const toggleDarkMode = (checked: boolean) => {
    setIsDarkMode(checked);
    const newTheme = checked ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const exportCSV = () => {
    let csvString = "Date,Type,Category,Amount,Note\n";
    transactions.forEach(t => {
      const date = new Date(t.date).toLocaleDateString();
      const type = t.type;
      const category = t.category;
      const amount = t.amount.toFixed(2);
      const note = t.note.replace(/,/g, " ");
      
      csvString += `${date},${type},${category},${amount},${note}\n`;
    });

    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "FinanceX_Data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete all data? This action cannot be undone.")) {
      onDeleteAll();
    }
  };

  return (
    <div>
      <h1 className="mt-4">Settings</h1>

      <div style={{ padding: '0 16px' }}>
        <h3 className="mb-4" style={{ marginTop: 24, color: 'var(--text-secondary)' }}>APPEARANCE</h3>
        <div className="card flex-row space-between">
          <span style={{ fontSize: 17 }}>Dark Mode</span>
          <input 
            type="checkbox" 
            checked={isDarkMode} 
            onChange={(e) => toggleDarkMode(e.target.checked)} 
            style={{ width: 'auto', margin: 0 }}
          />
        </div>

        <h3 className="mb-4" style={{ marginTop: 32, color: 'var(--text-secondary)' }}>DATA MANAGEMENT</h3>
        <button className="card flex-row gap-4" onClick={exportCSV} style={{ width: '100%', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 17, color: 'var(--text-primary)' }}>
          <Upload size={20} />
          <span>Export Data as CSV</span>
        </button>

        <button className="card flex-row gap-4" onClick={handleDelete} style={{ width: '100%', border: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 17, color: 'var(--accent-red)' }}>
          <Trash2 size={20} />
          <span>Delete All Data</span>
        </button>

        <h3 className="mb-4" style={{ marginTop: 32, color: 'var(--text-secondary)' }}>ABOUT</h3>
        <div className="card flex-col gap-4">
          <div className="flex-row space-between">
            <span style={{ fontSize: 17 }}>Version</span>
            <span style={{ color: 'var(--text-secondary)' }}>1.0.0</span>
          </div>
          <div className="flex-row space-between">
            <span style={{ fontSize: 17 }}>App</span>
            <span style={{ color: 'var(--text-secondary)' }}>FinanceX Web</span>
          </div>
        </div>
      </div>
    </div>
  );
};
