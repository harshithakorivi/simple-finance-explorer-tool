import React from 'react';
import { TrendingUp, TrendingDown, PiggyBank, LayoutList } from 'lucide-react';
import { fmtINR } from '../utils';

interface Props {
  income: number;
  expense: number;
  savings: number;
  count: number;
  dark: boolean;
}

interface CardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  gradient: string;
  border: string;
  valueColor: string;
  dark: boolean;
}

function SummaryCard({ label, value, icon, gradient, border, valueColor }: CardProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl p-5 transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl cursor-default
        ${gradient} ${border}
      `}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-widest opacity-60">{label}</span>
        <span className="opacity-70">{icon}</span>
      </div>
      <p className={`text-2xl font-bold font-num tracking-tight ${valueColor}`}>{value}</p>
    </div>
  );
}

export function SummaryCards({ income, expense, savings, count, dark }: Props) {
  const glass = dark
    ? 'backdrop-blur-xl bg-white/5 border'
    : 'backdrop-blur-xl bg-white/50 border';

  const cards = [
    {
      label: 'Total income',
      value: fmtINR(income),
      icon: <TrendingUp size={18} className="text-emerald-400" />,
      gradient: dark
        ? `${glass} border-emerald-500/25 bg-emerald-500/10`
        : `${glass} border-emerald-400/30 bg-emerald-50/60`,
      border: '',
      valueColor: dark ? 'text-emerald-400' : 'text-emerald-600',
    },
    {
      label: 'Total expenses',
      value: fmtINR(expense),
      icon: <TrendingDown size={18} className="text-rose-400" />,
      gradient: dark
        ? `${glass} border-rose-500/25 bg-rose-500/10`
        : `${glass} border-rose-400/30 bg-rose-50/60`,
      border: '',
      valueColor: dark ? 'text-rose-400' : 'text-rose-600',
    },
    {
      label: 'Savings',
      value: fmtINR(Math.abs(savings)),
      icon: <PiggyBank size={18} className={savings >= 0 ? 'text-violet-400' : 'text-rose-400'} />,
      gradient: dark
        ? `${glass} border-violet-500/25 bg-violet-500/10`
        : `${glass} border-violet-400/30 bg-violet-50/60`,
      border: '',
      valueColor: savings >= 0
        ? (dark ? 'text-violet-400' : 'text-violet-600')
        : (dark ? 'text-rose-400' : 'text-rose-600'),
    },
    {
      label: 'Transactions',
      value: count.toString(),
      icon: <LayoutList size={18} className="text-sky-400" />,
      gradient: dark
        ? `${glass} border-sky-500/25 bg-sky-500/10`
        : `${glass} border-sky-400/30 bg-sky-50/60`,
      border: '',
      valueColor: dark ? 'text-sky-400' : 'text-sky-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map(c => (
        <SummaryCard key={c.label} {...c} dark={dark} />
      ))}
    </div>
  );
}
