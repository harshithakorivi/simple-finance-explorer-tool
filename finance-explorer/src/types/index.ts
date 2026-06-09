export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Salary'
  | 'Food'
  | 'Travel'
  | 'Shopping'
  | 'Bills'
  | 'Entertainment'
  | 'Health'
  | 'Other';

export interface Transaction {
  id: string;
  name: string;
  amt: number;
  date: string;
  type: TransactionType;
  cat: Category;
}

export interface MonthlyData {
  month: string;        // "2025-06"
  label: string;        // "Jun"
  income: number;
  expense: number;
  savings: number;
}

export interface CategoryData {
  name: Category;
  value: number;
  color: string;
}

export type FilterType = 'all' | 'income' | 'expense';
export type SortField = 'date' | 'amt' | 'name';
export type SortDir = 'asc' | 'desc';
export type AnalyticsTab = 'bar' | 'monthly';
