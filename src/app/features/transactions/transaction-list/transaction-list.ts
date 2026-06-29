import { Component, inject, OnInit } from '@angular/core';
import { WalletApiService } from '../../wallet-management/wallet-api';
import { XofPipe } from '../../../shared/xof-pipe';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, XofPipe, FormsModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.scss'
})
export class TransactionList implements OnInit {
  walletApi = inject(WalletApiService);
  transactions: any[] = [];
  filteredTransactions: any[] = [];
  phone = '771234567';
  selectedType = '';
  startDate = '';
  endDate = '';

  ngOnInit() {
    this.walletApi.getTransactions(this.phone).subscribe({
      next: (data) => {
        this.transactions = data;
        this.applyFilters();
      },
      error: () => {
        this.transactions = [];
        this.filteredTransactions = [];
      }
    });
  }

  applyFilters() {
    this.filteredTransactions = this.transactions.filter((t) => {
      const matchType = this.selectedType ? t.type === this.selectedType : true;
      const matchStart = this.startDate ? new Date(t.date) >= new Date(this.startDate) : true;
      const matchEnd = this.endDate ? new Date(t.date) <= new Date(this.endDate) : true;
      return matchType && matchStart && matchEnd;
    });
  }
}