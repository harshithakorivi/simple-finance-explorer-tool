import React, { useState } from 'react';
import { Sun, Moon, Download, Trash2, Wallet } from 'lucide-react';
import { SummaryCards } from './components/SummaryCards';
import { AddTransaction } from './components/AddTransaction';
import { Charts } from './components/Charts';
import { TransactionList } from './components/TransactionList';
import { EditModal } from './components/EditModal';
import { Toast, showToast } from './components/Toast';
import { useTransactions } from './hooks/useTransactions';
import { useTheme } from './hooks/useTheme';
import { exportCSV } from './utils';
import type { Transaction } from './types';

export default function App() {
  const { txs, add, remove, edit, clearAll, summary } = useTransactions();
  const { dark, toggle } = useTheme();
  const [editTx, setEditTx] = useState<Transaction | null>(null);

  function handleAdd(...args: Parameters<typeof add>) {
    add(...args);
    showToast('Transaction added!', 'success');
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this transaction?')) return;
    remove(id);
    showToast('Transaction deleted.', 'info');
  }

  function handleClear() {
    if (!txs.length) { showToast('Nothing to clear.', 'info'); return; }
    if (!confirm('Delete ALL transactions? This cannot be undone.')) return;
    clearAll();
    showToast('All transactions cleared.', 'info');
  }

  function handleExport() {
    if (!txs.length) { showToast('No transactions to export.', 'info'); return; }
    exportCSV(txs);
    showToast('CSV exported!', 'success');
  }

  function handleEdit(id: string, patch: Partial<Omit<Transaction, 'id'>>) {
    edit(id, patch);
    showToast('Transaction updated!', 'success');
  }

  const bgClass = dark
    ? 'min-h-screen bg-gradient-to-br from-[#0d0d1a] via-[#1a0d2e] to-[#0d1a2e]'
    : 'min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#ede9fe] to-[#fce7f3]';

  const btnCls = dark
    ? 'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all glass border border-white/12 text-white/70 hover:text-white hover:bg-white/10'
    : 'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all glass-light border border-white/60 text-slate-600 hover:text-slate-900 hover:bg-white/70';

  return (
    <div className={bgClass}>
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="blob w-[500px] h-[500px] bg-violet-600/40 -top-40 -left-40" style={{ animationDelay: '0s' }} />
        <div className="blob w-[400px] h-[400px] bg-blue-600/35 top-1/3 -right-20" style={{ animationDelay: '-3s' }} />
        <div className="blob w-[350px] h-[350px] bg-pink-600/35 -bottom-20 left-1/4" style={{ animationDelay: '-6s' }} />
        <div className="blob w-[300px] h-[300px] bg-cyan-500/30 bottom-1/4 right-1/4" style={{ animationDelay: '-9s' }} />
      </div>

      {/* App content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-6 pb-16">

        {/* ── Header ── */}
        <header className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-violet-400
              shadow-xl ${dark ? 'glass border border-white/12' : 'glass-light border border-white/70'}`}
              style={{ boxShadow: '0 0 20px rgba(139,92,246,0.35)' }}
            >
              <Wallet size={22} />
            </div>
            <div>
              <h1 className={`text-2xl font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-800'}`}>
                Finance Explorer
              </h1>
              <p className={`text-xs mt-0.5 ${dark ? 'text-white/45' : 'text-slate-500'}`}>
                Personal money manager
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={handleExport} className={btnCls} title="Export CSV">
              <Download size={13} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button onClick={handleClear} className={`${btnCls} ${dark ? 'hover:text-rose-400 hover:border-rose-500/30' : 'hover:text-rose-500 hover:border-rose-300'}`} title="Clear all">
              <Trash2 size={13} />
              <span className="hidden sm:inline">Clear all</span>
            </button>
            <button
              onClick={toggle}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all
                ${dark
                  ? 'glass border border-white/12 text-yellow-400 hover:bg-white/10'
                  : 'glass-light border border-white/60 text-slate-600 hover:bg-white/70'
                }`}
              aria-label="Toggle theme"
              title={dark ? 'Switch to light' : 'Switch to dark'}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        {/* ── Summary ── */}
        <SummaryCards
          income={summary.income}
          expense={summary.expense}
          savings={summary.savings}
          count={summary.count}
          dark={dark}
        />

        {/* ── Add Transaction ── */}
        <AddTransaction onAdd={handleAdd} dark={dark} />

        {/* ── Charts ── */}
        <Charts txs={txs} dark={dark} />

        {/* ── Transaction List ── */}
        <TransactionList
          txs={txs}
          dark={dark}
          onEdit={setEditTx}
          onDelete={handleDelete}
        />
      </div>

      {/* ── Edit Modal ── */}
      <EditModal
        tx={editTx}
        dark={dark}
        onSave={handleEdit}
        onClose={() => setEditTx(null)}
      />

      {/* ── Toast ── */}
      <Toast />
    </div>
  );
}
