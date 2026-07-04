import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';

export type ToastType = 'success' | 'error' | 'info';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [NgClass],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
})
export class ToastComponent {
  @Input() message = '';
  @Input() type: ToastType = 'success';
  @Input() visible = false;
  @Output() dismiss = new EventEmitter<void>();

  close(): void {
    this.dismiss.emit();
  }
}
