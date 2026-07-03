import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { ServiciosService } from '../../services/servicios.service';
import { Servicio } from '../../interfaces/servicio.interface';
import { ButtonComponent } from '../shared/button/button.component';
import { CardComponent } from '../shared/card/card.component';
import { FaqComponent } from '../shared/faq/faq.component';
import { TestimoniosComponent } from '../shared/testimonios/testimonios.component';
import { StatsComponent } from '../shared/stats/stats.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    NgFor,
    ButtonComponent,
    CardComponent,
    FaqComponent,
    TestimoniosComponent,
    StatsComponent,
    ScrollRevealDirective,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  serviciosDestacados: Servicio[] = [];

  constructor(private serviciosService: ServiciosService) {}

  ngOnInit(): void {
    this.serviciosService.obtenerServicios().subscribe((servicios: Servicio[]) => {
      this.serviciosDestacados = servicios.slice(0, 4);
    });
  }
}
