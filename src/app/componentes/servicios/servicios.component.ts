import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { ServiciosService } from '../../services/servicios.service';
import { Servicio } from '../../interfaces/servicio.interface';
import { CardComponent } from '../shared/card/card.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [NgFor, CardComponent, ScrollRevealDirective],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.scss',
})
export class ServiciosComponent implements OnInit {
  servicios: Servicio[] = [];

  constructor(private serviciosService: ServiciosService) {}

  ngOnInit(): void {
    this.serviciosService.obtenerServicios().subscribe((data: Servicio[]) => {
      this.servicios = data;
    });
  }
}
