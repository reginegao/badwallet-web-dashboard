import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { WalletApiService } from '../wallet-api';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { BalanceStore } from '../../../core/balance-store';

@Component({
  selector: 'app-wallet-deposit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './wallet-deposit.html',
  styleUrl: './wallet-deposit.scss'
})
export class WalletDeposit implements OnInit {
  fb = inject(FormBuilder);
  walletApi = inject(WalletApiService);
  balanceStore = inject(BalanceStore);
  toastr = inject(ToastrService);
  loading = false;

  depositForm = this.fb.group({
    walletId: [null, Validators.required],
    amount: [null, [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.balanceStore.setPhone('771234567');
  }

  onSubmit() {
    if (this.depositForm.invalid) return;
    this.loading = true;
    this.walletApi.deposit(this.depositForm.value.walletId!, { amount: this.depositForm.value.amount! }).subscribe({
      next: () => {
        this.toastr.success('Dépôt effectué avec succès !');
        this.balanceStore.refresh();
        this.depositForm.reset();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}