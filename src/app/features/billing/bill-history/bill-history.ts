import { Component, inject, OnInit } from '@angular/core';
import { BillingApiService, Facture } from '../billing-api';
import { XofPipe } from '../../../shared/xof-pipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bill-history',
  standalone: true,
  imports: [CommonModule, XofPipe],
  templateUrl: './bill-history.html',
  styleUrl: './bill-history.scss'
})
export class BillHistory implements OnInit {
  billingApi = inject(BillingApiService);
  historique: Facture[] = [];
  phone = '771234567';

  ngOnInit() {
    this.billingApi.getHistoriquePaiements(this.phone).subscribe({
      next: (data) => this.historique = data,
      error: () => this.historique = []
    });
  }
}