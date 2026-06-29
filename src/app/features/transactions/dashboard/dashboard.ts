import { Component, inject, OnInit } from '@angular/core';
import { BalanceStore } from '../../../core/balance-store';
import { WalletApiService } from '../../wallet-management/wallet-api';
import { XofPipe } from '../../../shared/xof-pipe';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { PhonePipe } from '../../../shared/phone-pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [XofPipe, RouterLink, CommonModule, BaseChartDirective, PhonePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  balanceStore = inject(BalanceStore);
  walletApi = inject(WalletApiService);
  transactions: any[] = [];
  phone = '771234567';
  role: 'client' | 'agent' = (localStorage.getItem('badwallet-role') as 'client' | 'agent') ?? 'client';
  chartData = {
    labels: ['Dépenses', 'Revenus'],
    datasets: [{ data: [320000, 480000], backgroundColor: ['#ef4444', '#22c55e'] }]
  };
  chartOptions = { responsive: true, plugins: { legend: { display: false } } };

  ngOnInit() {
    this.balanceStore.setPhone(this.phone);
    this.walletApi.getTransactions(this.phone).subscribe({
      next: (data) => this.transactions = data.slice(0, 5),
      error: () => this.transactions = []
    });
  }
}