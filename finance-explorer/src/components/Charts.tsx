import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { BarChart2, PieChart as PieIcon } from 'lucide-react';
import type { Transaction } from '../types';
import type { AnalyticsTab } from '../types';
import { buildMonthlyData, buildCategoryData, fmtINR, fmtINRCompact } from '../utils';

interface Props {
  txs: Transaction[];
  dark: boolean;
}

interface TooltipProps {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
  dark: boolean;
}

function CustomTooltip({ active, payload, label, dark }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className={`px-3 py-2 rounded-xl text-xs font-medium shadow-xl border
      ${dark ? 'bg-slate-900/90 border-white/10 text-white' : 'bg-white/90 border-slate-200 text-slate-800'}
      backdrop-blur-xl`}
    >
      {label && <p className="font-bold mb-1 opacity-70">{label}</p>}
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: {fmtINR(p.value)}
        </p>
      ))}
    </div>
  );
}

function PieTooltip({ active, payload, dark }: TooltipProps) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div className={`px-3 py-2 rounded-xl text-xs font-medium shadow-xl border
      ${dark ? 'bg-slate-900/90 border-white/10 text-white' : 'bg-white/90 border-slate-200 text-slate-800'}
      backdrop-blur-xl`}
    >
      <p style={{ color: p.color }} className="font-bold">{p.name}</p>
      <p>{fmtINR(p.value)}</p>
    </div>
  );
}

export function Charts({ txs, dark }: Props) {
  const [tab, setTab] = useState<AnalyticsTab>('bar');

  const monthly = buildMonthlyData(txs).slice(-6);
  const catData = buildCategoryData(txs);

  const axisColor = dark ? 'rgba(255,255,255,0.35)' : 'rgba(30,27,75,0.45)';
  const gridColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(30,27,75,0.07)';

  const tabCls = (active: boolean) =>
    `px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
      active
        ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
        : dark
          ? 'text-white/50 hover:text-white/80'
          : 'text-slate-500 hover:text-slate-700'
    }`;

  const panelCls = `rounded-3xl p-5 shadow-xl ${dark ? 'glass' : 'glass-light'}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
      {/* ── Pie Chart ── */}
      <div className={panelCls}>
        <div className="flex items-center gap-2 mb-4">
          <PieIcon size={15} className="text-violet-400" />
          <h2 className={`text-sm font-bold uppercase tracking-widest ${dark ? 'text-white/70' : 'text-slate-600'}`}>
            Expense breakdown
          </h2>
        </div>

        {catData.length === 0 ? (
          <div className={`flex items-center justify-center h-[220px] text-sm ${dark ? 'text-white/30' : 'text-slate-400'}`}>
            No expense data yet
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={catData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {catData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip dark={dark} />} />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span className={`text-xs font-medium ${dark ? 'text-white/70' : 'text-slate-600'}`}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* ── Bar / Monthly ── */}
      <div className={panelCls}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart2 size={15} className="text-violet-400" />
            <h2 className={`text-sm font-bold uppercase tracking-widest ${dark ? 'text-white/70' : 'text-slate-600'}`}>
              Monthly overview
            </h2>
          </div>
          <div className="flex gap-1">
            <button className={tabCls(tab === 'bar')} onClick={() => setTab('bar')}>Bar</button>
            <button className={tabCls(tab === 'monthly')} onClick={() => setTab('monthly')}>Table</button>
          </div>
        </div>

        {tab === 'bar' ? (
          monthly.length === 0 ? (
            <div className={`flex items-center justify-center h-[200px] text-sm ${dark ? 'text-white/30' : 'text-slate-400'}`}>
              No data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthly} barGap={4}>
                <XAxis dataKey="label" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: axisColor, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmtINRCompact} width={55} />
                <Tooltip
                  content={<CustomTooltip dark={dark} />}
                  cursor={{ fill: dark ? 'rgba(255,255,255,0.04)' : 'rgba(30,27,75,0.04)' }}
                />
                <Bar dataKey="income" name="Income" fill="#34d399" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#f87171" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )
        ) : (
          <div className="overflow-y-auto max-h-[200px] space-y-0">
            {monthly.length === 0 ? (
              <p className={`text-sm text-center py-8 ${dark ? 'text-white/30' : 'text-slate-400'}`}>No data yet</p>
            ) : (
              [...monthly].reverse().map(m => (
                <div
                  key={m.month}
                  className={`flex justify-between items-center py-2.5 border-b text-sm
                    ${dark ? 'border-white/8' : 'border-slate-100'}`}
                >
                  <span className={`font-semibold text-xs ${dark ? 'text-white/80' : 'text-slate-700'}`}>
                    {new Date(m.month + '-01').toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </span>
                  <span className="flex gap-4 font-num text-xs font-medium">
                    <span className={dark ? 'text-emerald-400' : 'text-emerald-600'}>+{fmtINR(m.income)}</span>
                    <span className={dark ? 'text-rose-400' : 'text-rose-600'}>-{fmtINR(m.expense)}</span>
                    <span className={m.savings >= 0 ? (dark ? 'text-violet-400' : 'text-violet-600') : (dark ? 'text-rose-400' : 'text-rose-600')}>
                      {m.savings >= 0 ? '+' : '-'}{fmtINR(Math.abs(m.savings))}
                    </span>
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
