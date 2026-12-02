import React from 'react';

export type Tab = 'dashboard' | 'transactions' | 'statistics' | 'settings';

interface Props {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
  onAddClick: () => void;
}

export const BottomNav: React.FC<Props> = ({ activeTab, onChange, onAddClick }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'transactions', label: 'Transactions', icon: '🧾' },
    { id: 'statistics', label: 'Statistics', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <>
      <div style={{
        position: 'fixed',
        bottom: 100,
        right: 'calc(50% - 280px)',
        zIndex: 100,
      }}>
        <button 
          onClick={onAddClick}
          style={{
            width: 56, height: 56, borderRadius: 28,
            backgroundColor: 'var(--tint-color)',
            color: 'white', border: 'none',
            fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px var(--shadow-color)',
            cursor: 'pointer'
          }}
        >
          +
        </button>
      </div>
      
      <div className="glass" style={{
        position: 'fixed',
        bottom: 0,
        width: '100%',
        maxWidth: 600,
        display: 'flex',
        justifyContent: 'space-around',
        padding: '12px 0 24px 0',
        zIndex: 90
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id as Tab)}
            style={{
              background: 'none', border: 'none', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 4, cursor: 'pointer',
              color: activeTab === tab.id ? 'var(--tint-color)' : 'var(--text-secondary)'
            }}
          >
            <span style={{ fontSize: 24 }}>{tab.icon}</span>
            <span style={{ fontSize: 10, fontWeight: 500 }}>{tab.label}</span>
          </button>
        ))}
      </div>
    </>
  );
};
