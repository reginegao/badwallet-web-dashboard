import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BalanceStore } from '../../core/balance-store';
import { XofPipe } from '../../shared/xof-pipe';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, XofPipe, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent implements OnInit {
  balanceStore = inject(BalanceStore);
  role: 'client' | 'agent' = (localStorage.getItem('badwallet-role') as 'client' | 'agent') ?? 'client';

  ngOnInit() {
    this.balanceStore.setPhone('771234567');
  }

  toggleRole() {
    this.role = this.role === 'client' ? 'agent' : 'client';
    localStorage.setItem('badwallet-role', this.role);
    window.location.reload();
  }
}