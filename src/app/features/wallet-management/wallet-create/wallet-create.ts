import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { WalletApiService } from '../wallet-api';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoadingComponent } from '../../../shared/loading.component';

@Component({
  selector: 'app-wallet-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, LoadingComponent],
  templateUrl: './wallet-create.html',
  styleUrl: './wallet-create.scss'
})
export class WalletCreate {
  fb = inject(FormBuilder);
  walletApi = inject(WalletApiService);
  toastr = inject(ToastrService);
  router = inject(Router);
  loading = false;

  createForm = this.fb.group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
    email: ['', [Validators.required, Validators.email]]
  });

  onSubmit() {
    if (this.createForm.invalid) return;
    this.loading = true;
    this.walletApi.createWallet(this.createForm.value).subscribe({
      next: () => {
        this.toastr.success('Portefeuille créé avec succès !');
        this.router.navigate(['/admin/wallets']);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}