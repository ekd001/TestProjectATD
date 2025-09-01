import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-edit',
  imports: [],
  templateUrl: './card-edit.html',
  styleUrl: './card-edit.css'
})
export class CardEdit {
  @Input() type: 'new' | 'update' = 'new';
  @Input() cardTitle = 'Card';

  isOpen = true;
  submitting = false;
  loading = false;

  toggle() {
    this.isOpen = !this.isOpen;
  }
}
