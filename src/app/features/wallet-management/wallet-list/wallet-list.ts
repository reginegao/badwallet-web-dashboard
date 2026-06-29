import { Component, inject, OnInit } from '@angular/core';
import { WalletApiService, Wallet } from '../wallet-api';
import { XofPipe } from '../../../shared/xof-pipe';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PhonePipe } from '../../../shared/phone-pipe';
import { WalletSearch } from '../wallet-search/wallet-search';
import { WalletDeposit } from '../wallet-deposit/wallet-deposit';
import { WalletWithdraw } from '../wallet-withdraw/wallet-withdraw';

@Component({
  selector: 'app-wallet-list',
  standalone: true,
  imports: [CommonModule, XofPipe, RouterLink, PhonePipe, WalletSearch, WalletDeposit, WalletWithdraw],
  templateUrl: './wallet-list.html',
  styleUrl: './wallet-list.scss'
})
export class WalletList implements OnInit {
  walletApi = inject(WalletApiService);
  wallets: Wallet[] = [];
  page = 0;
  totalPages = 0;

  ngOnInit() { this.loadWallets(); }

  loadWallets() {
    this.walletApi.getWallets(this.page).subscribe({
      next: (data) => {
        this.wallets = data.content || data;
        this.totalPages = data.totalPages || 1;
      },
      error: () => this.wallets = []
    });
  }

  nextPage() { if (this.page < this.totalPages - 1) { this.page++; this.loadWallets(); } }
  prevPage() { if (this.page > 0) { this.page--; this.loadWallets(); } }
}