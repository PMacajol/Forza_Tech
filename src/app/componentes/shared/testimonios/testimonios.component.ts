import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

interface Testimonio {
  nombre: string;
  texto: string;
  calificacion: number;
  fecha: string;
}

@Component({
  selector: 'app-testimonios',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './testimonios.component.html',
  styleUrl: './testimonios.component.scss',
})
export class TestimoniosComponent {
  testimonios: Testimonio[] = [
    {
      nombre: 'María Fernández',
      texto: 'Excelente atención de todo el personal. La doctora González me explicó todo con mucha claridad y paciencia. Muy recomendada.',
      calificacion: 5,
      fecha: 'Marzo 2026',
    },
    {
      nombre: 'Juan Pérez',
      texto: 'Desde que llegué me sentí en buenas manos. Instalaciones modernas y limpias. El trato fue profesional y cálido al mismo tiempo.',
      calificacion: 5,
      fecha: 'Febrero 2026',
    },
    {
      nombre: 'Carmen Rivas',
      texto: 'Llevo a mis hijos al pediatra aquí y siempre salen contentos. La doctora Ana es maravillosa con los niños.',
      calificacion: 4,
      fecha: 'Enero 2026',
    },
    {
      nombre: 'Roberto Sánchez',
      texto: 'Me atendieron de urgencia un fin de semana y el servicio fue rápido y eficiente. Gracias al equipo de guardia.',
      calificacion: 5,
      fecha: 'Diciembre 2025',
    },
  ];

  indiceActual = 0;

  get testimonioActual(): Testimonio {
    return this.testimonios[this.indiceActual];
  }

  siguiente(): void {
    this.indiceActual = (this.indiceActual + 1) % this.testimonios.length;
  }

  anterior(): void {
    this.indiceActual = (this.indiceActual - 1 + this.testimonios.length) % this.testimonios.length;
  }

  irAl(indice: number): void {
    this.indiceActual = indice;
  }

  getEstrellas(calificacion: number): string[] {
    return Array(calificacion).fill('★');
  }
}
