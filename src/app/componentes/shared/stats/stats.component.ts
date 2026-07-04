import { Component, OnInit, ElementRef, OnDestroy } from '@angular/core';
import { NgFor } from '@angular/common';
import { ScrollRevealDirective } from '../../../directives/scroll-reveal.directive';

interface Stat {
  valor: number;
  sufijo: string;
  label: string;
  icono: string;
}

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [NgFor, ScrollRevealDirective],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss',
})
export class StatsComponent implements OnInit, OnDestroy {
  stats: Stat[] = [
    { valor: 20, sufijo: '+', label: 'Años de Experiencia', icono: '🏆' },
    { valor: 50, sufijo: 'K+', label: 'Pacientes Atendidos', icono: '❤️' },
    { valor: 30, sufijo: '+', label: 'Doctores Especialistas', icono: '👨‍⚕️' },
    { valor: 15, sufijo: '+', label: 'Especialidades', icono: '🏥' },
  ];

  valoresMostrados: number[] = this.stats.map(() => 0);
  private observer!: IntersectionObserver;
  private contado = false;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.contado) {
            this.contado = true;
            this.stats.forEach((stat, i) => {
              this.animarContador(i, stat.valor);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    this.observer.observe(this.el.nativeElement);
  }

  private animarContador(index: number, objetivo: number): void {
    const duracion = 2000;
    const pasos = 60;
    const incremento = objetivo / pasos;
    let actual = 0;
    const intervalo = setInterval(() => {
      actual += incremento;
      if (actual >= objetivo) {
        this.valoresMostrados[index] = objetivo;
        clearInterval(intervalo);
      } else {
        this.valoresMostrados[index] = Math.round(actual);
      }
    }, duracion / pasos);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
