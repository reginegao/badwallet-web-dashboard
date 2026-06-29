import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="loader" *ngIf="visible">Chargement...</div>',
  styles: [`.loader { color: #1a237e; font-weight: 600; margin: 8px 0; }`]
})
export class LoadingComponent {
  @Input() visible = false;
}
