import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Facture {
  id: number;
  fournisseur: string;
  montant: number;
  statut: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class BillingApiService {

  private readonly BASE = '/api/external/factures';

  constructor(private http: HttpClient) {}

  // Factures impayées du mois
  getFacturesImpayees(phone: string): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.BASE}/${phone}/unpaid`);
  }

  // Factures avec filtre par fournisseur
  getFacturesByFournisseur(phone: string, fournisseur: string): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.BASE}/${phone}/unpaid?fournisseur=${fournisseur}`);
  }

  // Historique des paiements
  getHistoriquePaiements(phone: string): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.BASE}/${phone}/history`);
  }

  // Payer plusieurs factures
  payerFactures(data: any): Observable<any> {
    return this.http.post<any>('/api/wallets/pay', data);
  }
}