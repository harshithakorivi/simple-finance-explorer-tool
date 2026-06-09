import React, { useState } from 'react';
import { Search, Pencil, Trash2, Inbox, ArrowUpDown } from 'lucide-react';
import type { Transaction, FilterType, SortField, SortDir } from '../types';
import { CAT_EMOJI, fmtINR } from '../utils';

interface Props {
  txs: Transaction[];
  dark: boolean;
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionList({ txs, dark, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const inputCls = dark
    ? 'w-full pl-9 pr-3 py-2 rounded-xl text-sm font-medium outline-none transition-all bg-white/10 border border-white/15 text-white placeholder-white/35 focus:border-violet-400/70 focus:ring-2 focus:ring-violet-400/20'
    : 'w-full pl-9 pr-3 py-2 rounded-xl text-sm font-medium outline-none transition-all bg-white/80 border border-slate-200 text-slate-800 placeholder-slate-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20';

  const q = search.toLowerCase().trim();

  const filtered = txs
    .filter(t => {
      if (filter !== 'all' && t.type !== filter) return false;
      if (q && !t.name.toLowerCase().includes(q) && !t.cat.toLowerCase().includes(q)) return false;
      return true;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortField === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortField === 'amt') cmp = a.amt - b.amt;
      else if (sortField === 'name') cmp = a.name.localeCompare(b.name);
      return sortDir === 'asc' ? cmp : -cmp;
    });

  function toggleSort(field: SortField) {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  }

  const filterBtnCls = (f: FilterType) =>
    `px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
      filter === f
        ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
        : dark ? 'text-white/50 hover:text-white/80' : 'text-slate-500 hover:text-slate-700'
    }`;

  const sortBtnCls = (f: SortField) =>
    `flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg transition-colors ${
      sortField === f
        ? dark ? 'text-violet-400 bg-violet-500/15' : 'text-violet-600 bg-violet-50'
        : dark ? 'text-white/40 hover:text-white/70' : 'text-slate-400 hover:text-slate-600'
    }`;

  return (
    <div className={`rounded-3xl p-5 shadow-xl ${dark ? 'glass' : 'glass-light'}`}>
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className={`absolute left-3 top-1/2 -translate-y-1/2 ${dark ? 'text-white/35' : 'text-slate-400'}`} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className={inputCls}
          />
        </div>

        {/* Filters */}
        <div className="flex gap-1">
          <button className={filterBtnCls('all')} onClick={() => setFilter('all')}>All</button>
          <button className={filterBtnCls('income')} onClick={() => setFilter('income')}>Income</button>
          <button className={filterBtnCls('expense')} onClick={() => setFilter('expense')}>Expense</button>
        </div>
      </div>

      {/* Sort row */}
      <div className={`flex items-center gap-1 mb-3 pb-3 border-b text-xs
        ${dark ? 'border-white/8 text-white/40' : 'border-slate-100 text-slate-400'}`}
      >
        <span className="mr-1 font-medium">Sort:</span>
        <button className={sortBtnCls('date')} onClick={() => toggleSort('date')}>
          <ArrowUpDown size={10} />Date
        </button>
        <button className={sortBtnCls('amt')} onClick={() => toggleSort('amt')}>
          <ArrowUpDown size={10} />Amount
        </button>
        <button className={sortBtnCls('name')} onClick={() => toggleSort('name')}>
          <ArrowUpDown size={10} />Name
        </button>
        <span className={`ml-auto font-num ${dark ? 'text-white/30' : 'text-slate-400'}`}>
          {filtered.length} results
        </span>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className={`flex flex-col items-center justify-center py-12 gap-2 ${dark ? 'text-white/30' : 'text-slate-400'}`}>
          <Inbox size={40} className="opacity-40" />
          <p className="text-sm font-medium">
            {q ? 'No matches found' : 'No transactions yet — add one above!'}
          </p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
          {filtered.map(t => (
            <div
              key={t.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all duration-200 group
                ${dark
                  ? 'bg-white/4 border-white/8 hover:bg-white/8 hover:border-white/15'
                  : 'bg-white/60 border-slate-100 hover:bg-white/90 hover:border-violet-200/50'
                }`}
            >
              {/* Icon */}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0
                ${t.type === 'income'
                  ? dark ? 'bg-emerald-500/15 border border-emerald-500/25' : 'bg-emerald-50 border border-emerald-200'
                  : dark ? 'bg-rose-500/15 border border-rose-500/25' : 'bg-rose-50 border border-rose-200'
                }`}
              >
                {CAT_EMOJI[t.cat]}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${dark ? 'text-white/90' : 'text-slate-800'}`}>
                  {t.name}
                </p>
                <p className={`text-xs mt-0.5 flex items-center gap-2 ${dark ? 'text-white/40' : 'text-slate-400'}`}>
                  <span>{t.date}</span>
                  <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px]
                    ${t.type === 'income'
                      ? dark ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                      : dark ? 'bg-rose-500/15 text-rose-400' : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    {t.cat}
                  </span>
                </p>
              </div>

              {/* Amount */}
              <p className={`text-sm font-bold font-num flex-shrink-0
                ${t.type === 'income'
                  ? dark ? 'text-emerald-400' : 'text-emerald-600'
                  : dark ? 'text-rose-400' : 'text-rose-600'
                }`}
              >
                {t.type === 'income' ? '+' : '-'}{fmtINR(t.amt)}
              </p>

              {/* Actions */}
              <div className="flex gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onEdit(t)}
                  className={`p-1.5 rounded-lg transition-colors ${dark ? 'hover:bg-white/15 text-white/50 hover:text-white' : 'hover:bg-slate-100 text-slate-400 hover:text-slate-700'}`}
                  aria-label="Edit"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={() => onDelete(t.id)}
                  className={`p-1.5 rounded-lg transition-colors ${dark ? 'hover:bg-rose-500/20 text-white/50 hover:text-rose-400' : 'hover:bg-rose-50 text-slate-400 hover:text-rose-500'}`}
                  aria-label="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
