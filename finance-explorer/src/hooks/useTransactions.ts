import { useState, useCallback } from 'react';
import type { Transaction, TransactionType, Category } from '../types';
import { genId, todayISO } from '../utils';

const STORAGE_KEY = 'finance_explorer_txs';

function load(): Transaction[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function persist(txs: Transaction[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
}

export function useTransactions() {
  const [txs, setTxs] = useState<Transaction[]>(load);

  const update = useCallback((next: Transaction[]) => {
    setTxs(next);
    persist(next);
  }, []);

  const add = useCallback(
    (name: string, amt: number, type: TransactionType, cat: Category, date?: string) => {
      const tx: Transaction = {
        id: genId(),
        name: name.trim(),
        amt,
        type,
        cat,
        date: date || todayISO(),
      };
      update([tx, ...load()]);
    },
    [update]
  );

  const remove = useCallback(
    (id: string) => update(load().filter(t => t.id !== id)),
    [update]
  );

  const edit = useCallback(
    (id: string, patch: Partial<Omit<Transaction, 'id'>>) => {
      update(load().map(t => (t.id === id ? { ...t, ...patch } : t)));
    },
    [update]
  );

  const clearAll = useCallback(() => update([]), [update]);

  const summary = {
    income: txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amt, 0),
    expense: txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amt, 0),
    get savings() { return this.income - this.expense; },
    count: txs.length,
  };

  return { txs, add, remove, edit, clearAll, summary };
}
