import React from 'react';
import { LayoutDashboard, List, PieChart, Settings, Plus } from 'lucide-react';

export type Tab = 'dashboard' | 'transactions' | 'statistics' | 'settings';

interface Props {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
  onAddClick: () => void;
}

export const Navigation: React.FC<Props> = ({ activeTab, onChange, onAddClick }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: List },
    { id: 'statistics', label: 'Statistics', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Add Button */}
      <div className="mobile-only" style={{
        position: 'fixed', bottom: 100, right: 24, zIndex: 100,
      }}>
        <button className="add-btn shadow-lg" onClick={onAddClick}>
          <Plus size={28} />
        </button>
      </div>

      {/* Adaptive Navigation Bar (Bottom on Mobile, Sidebar on Desktop) */}
      <nav className="glass adaptive-nav">
        <div className="nav-brand desktop-only">
          <h2>FinanceX</h2>
        </div>
        
        <div className="nav-links">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id as Tab)}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={24} />
                <span className="nav-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="desktop-only nav-footer">
          <button className="add-btn-desktop shadow-lg" onClick={onAddClick}>
            <Plus size={20} />
            <span>Add Transaction</span>
          </button>
        </div>
      </nav>
    </>
  );
};
