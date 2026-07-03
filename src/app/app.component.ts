import { Component } from '@angular/core';
import {
  RouterOutlet,
  Router,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
} from '@angular/router';
import { NgIf } from '@angular/common';
import { filter } from 'rxjs/operators';
import {
  trigger,
  style,
  transition,
  group,
  query,
  animate,
} from '@angular/animations';
import { HeaderComponent } from './componentes/shared/header/header.component';
import { FooterComponent } from './componentes/shared/footer/footer.component';
import { LoaderComponent } from './componentes/shared/loader/loader.component';
import { BackToTopComponent } from './componentes/shared/back-to-top/back-to-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, LoaderComponent, BackToTopComponent, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        style({ position: 'relative' }),
        query(':enter, :leave', [
          style({
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
          }),
        ], { optional: true }),
        group([
          query(':leave', [
            animate('0.25s ease', style({ opacity: 0, transform: 'translateY(8px)' })),
          ], { optional: true }),
          query(':enter', [
            style({ opacity: 0, transform: 'translateY(-8px)' }),
            animate('0.35s ease', style({ opacity: 1, transform: 'translateY(0)' })),
          ], { optional: true }),
        ]),
      ]),
    ]),
  ],
})
export class AppComponent {
  title = 'clinica-medica-web';
  cargando = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(
        filter(
          (event) =>
            event instanceof NavigationStart ||
            event instanceof NavigationEnd ||
            event instanceof NavigationCancel ||
            event instanceof NavigationError
        )
      )
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.cargando = true;
        } else {
          this.cargando = false;
        }
      });
  }

  prepareRoute(outlet: RouterOutlet): string {
    return outlet?.activatedRouteData?.['animation'] || '';
  }
}
