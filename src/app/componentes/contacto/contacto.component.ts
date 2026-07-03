import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { DATOS_CONTACTO_CLINICA } from '../../data/contacto.data';
import { DatosContactoClinica } from '../../interfaces/contacto.interface';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [NgFor],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss',
})
export class ContactoComponent {
  datosContacto: DatosContactoClinica = DATOS_CONTACTO_CLINICA;
}
