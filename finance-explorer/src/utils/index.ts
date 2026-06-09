import type { Category, MonthlyData, CategoryData, Transaction } from '../types';

// ── Category config ──────────────────────────────
export const CAT_EMOJI: Record<Category, string> = {
  Salary: '💼',
  Food: '🍜',
  Travel: '✈️',
  Shopping: '🛍️',
  Bills: '🧾',
  Entertainment: '🎬',
  Health: '💊',
  Other: '🏷️',
};

export const CAT_COLOR: Record<Category, string> = {
  Salary: '#a78bfa',
  Food: '#f87171',
  Travel: '#34d399',
  Shopping: '#fbbf24',
  Bills: '#e879f9',
  Entertainment: '#38bdf8',
  Health: '#4ade80',
  Other: '#94a3b8',
};

export const CATEGORIES: Category[] = [
  'Salary', 'Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other',
];

// ── Formatters ───────────────────────────────────
export function fmtINR(n: number): string {
  return '₹' + Math.abs(n).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function fmtINRCompact(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1_00_000) return '₹' + (abs / 1_00_000).toFixed(1) + 'L';
  if (abs >= 1_000) return '₹' + (abs / 1_000).toFixed(1) + 'K';
  return '₹' + abs.toLocaleString('en-IN');
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function escHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Analytics helpers ────────────────────────────
export function buildMonthlyData(txs: Transaction[]): MonthlyData[] {
  const map: Record<string, { income: number; expense: number }> = {};
  txs.forEach(t => {
    const key = t.date.slice(0, 7);
    if (!map[key]) map[key] = { income: 0, expense: 0 };
    map[key][t.type] += t.amt;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, d]) => {
      const [y, m] = month.split('-');
      return {
        month,
        label: new Date(+y, +m - 1).toLocaleString('default', { month: 'short' }),
        income: d.income,
        expense: d.expense,
        savings: d.income - d.expense,
      };
    });
}

export function buildCategoryData(txs: Transaction[]): CategoryData[] {
  const map: Partial<Record<Category, number>> = {};
  txs
    .filter(t => t.type === 'expense')
    .forEach(t => { map[t.cat] = (map[t.cat] ?? 0) + t.amt; });
  return (Object.entries(map) as [Category, number][])
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value, color: CAT_COLOR[name] }));
}

// ── CSV export ───────────────────────────────────
export function exportCSV(txs: Transaction[]): void {
  const header = 'Date,Description,Type,Category,Amount\n';
  const rows = txs
    .map(t => `${t.date},"${t.name.replace(/"/g, '""')}",${t.type},${t.cat},${t.amt}`)
    .join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `finance-explorer-${todayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
