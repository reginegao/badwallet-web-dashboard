import { Component, inject, OnInit } from '@angular/core';
import { BillingApiService, Facture } from '../billing-api';
import { WalletApiService } from '../../wallet-management/wallet-api';
import { XofPipe } from '../../../shared/xof-pipe';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { BalanceStore } from '../../../core/balance-store';

@Component({
  selector: 'app-bill-list',
  standalone: true,
  imports: [CommonModule, XofPipe, FormsModule],
  templateUrl: './bill-list.html',
  styleUrl: './bill-list.scss'
})
export class BillList implements OnInit {
  billingApi = inject(BillingApiService);
  walletApi = inject(WalletApiService);
  balanceStore = inject(BalanceStore);
  toastr = inject(ToastrService);
  factures: Facture[] = [];
  selected: number[] = [];
  phone = '771234567';
  loading = false;
  fournisseur = '';
  fournisseurs = ['WOYAFAL', 'ISM', 'SENELEC', 'FREE'];

  ngOnInit() {
    this.loadFactures();
  }

  loadFactures() {
    const request = this.fournisseur
      ? this.billingApi.getFacturesByFournisseur(this.phone, this.fournisseur)
      : this.billingApi.getFacturesImpayees(this.phone);

    request.subscribe({
      next: (data) => this.factures = data,
      error: () => this.factures = []
    });
  }

  onFilterChange() {
    this.loadFactures();
  }

  toggleSelect(id: number) {
    if (this.selected.includes(id)) {
      this.selected = this.selected.filter(s => s !== id);
    } else {
      this.selected.push(id);
    }
  }

  payerSelection() {
    if (this.selected.length === 0) return;
    this.loading = true;
    this.walletApi.payFactures({ phone: this.phone, factureIds: this.selected }).subscribe({
      next: () => {
        this.toastr.success('Factures payées avec succès !');
        this.balanceStore.refresh();
        this.factures = this.factures.filter(f => !this.selected.includes(f.id));
        this.selected = [];
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}