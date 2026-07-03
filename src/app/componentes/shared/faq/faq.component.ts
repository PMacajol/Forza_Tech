import { Component } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';

interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
  abierta: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [NgFor, NgClass],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  preguntas: PreguntaFrecuente[] = [
    {
      pregunta: '¿Cómo puedo agendar una cita?',
      respuesta: 'Puedes agendar tu cita a través de nuestro formulario en línea en la sección "Agendar Cita", llamando al +1 (809) 555-0000 o visitándonos directamente en nuestras instalaciones.',
      abierta: false,
    },
    {
      pregunta: '¿Aceptan seguros médicos?',
      respuesta: 'Sí, trabajamos con la mayoría de las aseguradoras del país. Te recomendamos contactarnos previamente para verificar si tu plan está cubierto.',
      abierta: false,
    },
    {
      pregunta: '¿Cuáles son los horarios de atención?',
      respuesta: 'Abrimos de lunes a viernes de 8:00 AM a 7:00 PM, sábados de 8:00 AM a 2:00 PM. Las urgencias se atienden 24 horas los 7 días de la semana.',
      abierta: false,
    },
    {
      pregunta: '¿Cuánto tiempo dura una consulta?',
      respuesta: 'Las consultas regulares tienen una duración aproximada de 30 a 45 minutos, dependiendo de la especialidad y la complejidad del caso.',
      abierta: false,
    },
    {
      pregunta: '¿Ofrecen servicios de telemedicina?',
      respuesta: 'Sí, contamos con consultas virtuales para varias especialidades. Al agendar tu cita puedes seleccionar la modalidad presencial o virtual.',
      abierta: false,
    },
    {
      pregunta: '¿Qué debo llevar a mi primera consulta?',
      respuesta: 'Te recomendamos traer tu identificación, historial médico previo si lo tienes, lista de medicamentos actuales y cualquier estudio o análisis reciente.',
      abierta: false,
    },
  ];

  togglePregunta(index: number): void {
    this.preguntas[index].abierta = !this.preguntas[index].abierta;
  }
}
