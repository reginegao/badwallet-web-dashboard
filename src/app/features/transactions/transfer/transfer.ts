import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { WalletApiService } from '../../wallet-management/wallet-api';
import { BalanceStore } from '../../../core/balance-store';
import { differentPhoneValidator, phoneValidator, walletExistsValidator } from '../../../core/validators';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { LoadingComponent } from '../../../shared/loading.component';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, LoadingComponent],
  templateUrl: './transfer.html',
  styleUrl: './transfer.scss'
})
export class Transfer implements OnInit {
  fb = inject(FormBuilder);
  walletApi = inject(WalletApiService);
  balanceStore = inject(BalanceStore);
  toastr = inject(ToastrService);
  loading = false;

  readonly currentPhone = '771234567';

  transferForm = this.fb.group({
    destination: ['', [Validators.required, phoneValidator]],
    amount: [null, [Validators.required, Validators.min(1)]],
    description: ['']
  }, {
    validators: [differentPhoneValidator(this.currentPhone)],
    asyncValidators: [walletExistsValidator(this.walletApi)],
    updateOn: 'change'
  });

  ngOnInit() {
    this.balanceStore.setPhone(this.currentPhone);
  }

  onSubmit() {
    if (this.transferForm.invalid) return;
    this.loading = true;
    const payload = {
      senderPhone: this.currentPhone,
      receiverPhone: this.transferForm.value.destination!,
      amount: this.transferForm.value.amount!,
      description: this.transferForm.value.description || ''
    };
    this.walletApi.transfer(payload).subscribe({
      next: () => {
        this.toastr.success('Transfert effectué avec succès !');
        this.balanceStore.refresh();
        this.transferForm.reset();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}