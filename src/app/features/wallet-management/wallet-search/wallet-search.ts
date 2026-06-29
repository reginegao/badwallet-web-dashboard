import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { WalletApiService, Wallet } from '../wallet-api';
import { XofPipe } from '../../../shared/xof-pipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wallet-search',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, XofPipe],
  templateUrl: './wallet-search.html',
  styleUrl: './wallet-search.scss'
})
export class WalletSearch {
  fb = inject(FormBuilder);
  walletApi = inject(WalletApiService);
  wallet: Wallet | null = null;
  notFound = false;

  searchForm = this.fb.group({
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]]
  });

  search() {
    if (this.searchForm.invalid) return;
    this.notFound = false;
    this.walletApi.getWalletByPhone(this.searchForm.value.phone!).subscribe({
      next: (data) => this.wallet = data,
      error: () => { this.wallet = null; this.notFound = true; }
    });
  }
}