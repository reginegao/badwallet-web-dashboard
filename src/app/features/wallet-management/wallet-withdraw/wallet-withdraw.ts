import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { WalletApiService } from '../wallet-api';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { BalanceStore } from '../../../core/balance-store';

@Component({
  selector: 'app-wallet-withdraw',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './wallet-withdraw.html',
  styleUrl: './wallet-withdraw.scss'
})
export class WalletWithdraw implements OnInit {
  fb = inject(FormBuilder);
  walletApi = inject(WalletApiService);
  balanceStore = inject(BalanceStore);
  toastr = inject(ToastrService);
  loading = false;

  withdrawForm = this.fb.group({
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    amount: [null, [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.balanceStore.setPhone('771234567');
  }

  onSubmit() {
    if (this.withdrawForm.invalid) return;
    this.loading = true;
    this.walletApi.withdraw({
      phone: this.withdrawForm.value.phone!,
      amount: this.withdrawForm.value.amount!
    }).subscribe({
      next: () => {
        this.toastr.success('Retrait effectué avec succès !');
        this.balanceStore.refresh();
        this.withdrawForm.reset();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}