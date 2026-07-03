import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DoctoresService } from '../../services/doctores.service';
import { Doctor } from '../../interfaces/doctor.interface';
import { CardComponent } from '../shared/card/card.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-doctores',
  standalone: true,
  imports: [NgFor, CardComponent, ScrollRevealDirective],
  templateUrl: './doctores.component.html',
  styleUrl: './doctores.component.scss',
})
export class DoctoresComponent implements OnInit {
  doctores: Doctor[] = [];

  constructor(private doctoresService: DoctoresService) {}

  ngOnInit(): void {
    this.doctoresService.obtenerDoctores().subscribe((data: Doctor[]) => {
      this.doctores = data;
    });
  }
}
