import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import type { TransactionType, Category } from '../types';
import { CATEGORIES, CAT_EMOJI, todayISO } from '../utils';

interface Props {
  onAdd: (name: string, amt: number, type: TransactionType, cat: Category, date: string) => void;
  dark: boolean;
}

export function AddTransaction({ onAdd, dark }: Props) {
  const [name, setName] = useState('');
  const [amt, setAmt] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [cat, setCat] = useState<Category>('Food');
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState('');

  const inputCls = dark
    ? 'w-full px-3 py-2.5 rounded-xl text-sm font-medium outline-none transition-all bg-white/10 border border-white/15 text-white placeholder-white/35 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-400/20'
    : 'w-full px-3 py-2.5 rounded-xl text-sm font-medium outline-none transition-all bg-white/80 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20';

  const labelCls = `block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark ? 'text-white/50' : 'text-slate-500'}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim()) { setError('Please enter a description.'); return; }
    const parsed = parseFloat(amt);
    if (!parsed || parsed <= 0) { setError('Please enter a valid amount.'); return; }
    onAdd(name.trim(), parsed, type, cat, date);
    setName('');
    setAmt('');
  }

  return (
    <div className={`rounded-3xl p-6 mb-6 ${dark ? 'glass' : 'glass-light'} shadow-xl`}>
      <h2 className={`text-sm font-bold uppercase tracking-widest mb-5 flex items-center gap-2 ${dark ? 'text-white/70' : 'text-slate-600'}`}>
        <PlusCircle size={16} className="text-violet-400" />
        Add transaction
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 items-end">
          {/* Description */}
          <div className="xl:col-span-2">
            <label className={labelCls}>Description</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Swiggy dinner..."
              className={inputCls}
            />
          </div>

          {/* Amount */}
          <div>
            <label className={labelCls}>Amount (₹)</label>
            <input
              type="number"
              value={amt}
              onChange={e => setAmt(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={inputCls}
            />
          </div>

          {/* Date */}
          <div>
            <label className={labelCls}>Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className={inputCls}
            />
          </div>

          {/* Type */}
          <div>
            <label className={labelCls}>Type</label>
            <select
              value={type}
              onChange={e => setType(e.target.value as TransactionType)}
              className={inputCls}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className={labelCls}>Category</label>
            <select
              value={cat}
              onChange={e => setCat(e.target.value as Category)}
              className={inputCls}
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{CAT_EMOJI[c]} {c}</option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="mt-3 text-xs text-rose-400 font-medium">{error}</p>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white
              bg-gradient-to-r from-violet-600 to-violet-500
              hover:from-violet-500 hover:to-violet-400
              shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50
              transition-all duration-200 hover:-translate-y-0.5"
          >
            <PlusCircle size={15} />
            Add transaction
          </button>
        </div>
      </form>
    </div>
  );
}
