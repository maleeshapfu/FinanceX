import React from 'react';

interface Props {
  title: string;
  amount: number;
  color: string;
}

export const StatCard: React.FC<Props> = ({ title, amount, color }) => {
  return (
    <div className="card flex-col gap-2" style={{ flex: 1 }}>
      <span className="caption">{title}</span>
      <span style={{ fontSize: 20, fontWeight: 700, color }}>
        ${amount.toFixed(2)}
      </span>
    </div>
  );
};
