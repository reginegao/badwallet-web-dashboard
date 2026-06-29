import { Routes } from '@angular/router';
import { roleGuard } from './core/role-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  // Espace Client
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/transactions/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'transactions',
    loadComponent: () =>
      import('./features/transactions/transaction-list/transaction-list').then(m => m.TransactionList)
  },
  {
    path: 'transfer',
    loadComponent: () =>
      import('./features/transactions/transfer/transfer').then(m => m.Transfer)
  },
  {
    path: 'bills',
    loadComponent: () =>
      import('./features/billing/bill-list/bill-list').then(m => m.BillList)
  },
  {
    path: 'bills/current',
    loadComponent: () =>
      import('./features/billing/bill-list/bill-list').then(m => m.BillList)
  },
  {
    path: 'bills/history',
    loadComponent: () =>
      import('./features/billing/bill-history/bill-history').then(m => m.BillHistory)
  },

  // Espace Agent
  {
    path: 'admin/wallets',
    loadComponent: () =>
      import('./features/wallet-management/wallet-list/wallet-list').then(m => m.WalletList),
    canActivate: [roleGuard],
    data: { role: 'agent' }
  },
  {
    path: 'admin/wallets/create',
    loadComponent: () =>
      import('./features/wallet-management/wallet-create/wallet-create').then(m => m.WalletCreate),
    canActivate: [roleGuard],
    data: { role: 'agent' }
  },

  // Route 404
  { path: '**', redirectTo: 'dashboard' }
];