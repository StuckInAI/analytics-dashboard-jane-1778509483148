export type NavItem = {
  label: string;
  path: string;
  icon: string;
};

export type StatCard = {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  avatar: string;
  joinedAt: string;
  lastActive: string;
};

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  category: string;
};

export type ChartDataPoint = {
  label: string;
  value: number;
  secondary?: number;
};
