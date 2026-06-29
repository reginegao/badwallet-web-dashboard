import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Wallet {
  id: number;
  phone: string;
  name: string;
  balance: number;
}

export interface TransferDto {
  senderPhone: string;
  receiverPhone: string;
  amount: number;
  description?: string;
}

export interface DepositDto {
  amount: number;
}

export interface WithdrawDto {
  phone: string;
  amount: number;
}

@Injectable({ providedIn: 'root' })
export class WalletApiService {

  private readonly BASE = '/api/wallets';

  constructor(private http: HttpClient) {}

  // Liste paginée des portefeuilles
  getWallets(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.BASE}?page=${page}&size=${size}`);
  }

  // Créer un portefeuille
  createWallet(data: any): Observable<Wallet> {
    return this.http.post<Wallet>(this.BASE, data);
  }

  // Recherche par téléphone
  getWalletByPhone(phone: string): Observable<Wallet> {
    return this.http.get<Wallet>(`${this.BASE}/${phone}`);
  }

  // Solde
  getBalance(phone: string): Observable<number> {
    return this.http.get<number>(`${this.BASE}/${phone}/balance`);
  }

  // Historique transactions
  getTransactions(phone: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.BASE}/${phone}/transactions`);
  }

  // Dépôt
  deposit(id: number, data: DepositDto): Observable<any> {
    return this.http.post<any>(`${this.BASE}/${id}/deposit`, data);
  }

  // Retrait
  withdraw(data: WithdrawDto): Observable<any> {
    return this.http.post<any>(`${this.BASE}/withdraw`, data);
  }

  // Transfert
  transfer(payload: TransferDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/transfer`, payload);
  }

  // Paiement factures
  payFactures(data: any): Observable<any> {
    return this.http.post<any>(`${this.BASE}/pay-factures`, data);
  }
}