import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DarkModeService {
  private readonly darkModeSignal = signal<boolean>(false);
  readonly darkMode = this.darkModeSignal.asReadonly();

  constructor() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      this.darkModeSignal.set(true);
      document.body.classList.add('dark-mode');
    }
  }

  toggle(): void {
    const nuevo = !this.darkModeSignal();
    this.darkModeSignal.set(nuevo);
    localStorage.setItem('darkMode', String(nuevo));
    if (nuevo) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}
