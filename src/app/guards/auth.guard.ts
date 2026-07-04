import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  private autenticado = false;

  constructor(private router: Router) {}

  canActivate(): boolean {
    if (this.autenticado) {
      return true;
    }
    this.router.navigate(['/']);
    return false;
  }
}
