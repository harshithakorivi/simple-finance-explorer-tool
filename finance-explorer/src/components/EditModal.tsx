import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import type { Transaction, TransactionType, Category } from '../types';
import { CATEGORIES, CAT_EMOJI } from '../utils';

interface Props {
  tx: Transaction | null;
  dark: boolean;
  onSave: (id: string, patch: Partial<Omit<Transaction, 'id'>>) => void;
  onClose: () => void;
}

export function EditModal({ tx, dark, onSave, onClose }: Props) {
  const [name, setName] = useState('');
  const [amt, setAmt] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [cat, setCat] = useState<Category>('Food');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (tx) {
      setName(tx.name);
      setAmt(tx.amt.toString());
      setType(tx.type);
      setCat(tx.cat);
      setDate(tx.date);
    }
  }, [tx]);

  if (!tx) return null;

  function handleSave() {
    const parsed = parseFloat(amt);
    if (!name.trim() || !parsed || parsed <= 0) return;
    onSave(tx!.id, { name: name.trim(), amt: parsed, type, cat, date });
    onClose();
  }

  const inputCls = dark
    ? 'w-full px-3 py-2.5 rounded-xl text-sm font-medium outline-none transition-all bg-white/10 border border-white/15 text-white placeholder-white/35 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-400/20'
    : 'w-full px-3 py-2.5 rounded-xl text-sm font-medium outline-none transition-all bg-white/80 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20';

  const labelCls = `block text-xs font-semibold uppercase tracking-wider mb-1.5 ${dark ? 'text-white/50' : 'text-slate-500'}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className={`w-full max-w-md rounded-3xl p-6 shadow-2xl animate-slide-up
          ${dark ? 'glass border border-white/15' : 'glass-light border border-white/70'}`}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-slate-800'}`}>
            Edit transaction
          </h3>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${dark ? 'hover:bg-white/10 text-white/60' : 'hover:bg-slate-100 text-slate-500'}`}
          >
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="col-span-2">
            <label className={labelCls}>Description</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Amount (₹)</label>
            <input type="number" value={amt} onChange={e => setAmt(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Type</label>
            <select value={type} onChange={e => setType(e.target.value as TransactionType)} className={inputCls}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Category</label>
            <select value={cat} onChange={e => setCat(e.target.value as Category)} className={inputCls}>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>{CAT_EMOJI[c]} {c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
              ${dark ? 'bg-white/10 hover:bg-white/15 text-white/80' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold text-white
              bg-gradient-to-r from-violet-600 to-violet-500
              hover:from-violet-500 hover:to-violet-400
              shadow-lg shadow-violet-500/30 transition-all"
          >
            <Check size={14} />
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
