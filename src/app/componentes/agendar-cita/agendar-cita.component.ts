import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { CitasService } from '../../services/citas.service';
import { ServiciosService } from '../../services/servicios.service';
import { Servicio } from '../../interfaces/servicio.interface';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-agendar-cita',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgFor, ButtonComponent],
  templateUrl: './agendar-cita.component.html',
  styleUrl: './agendar-cita.component.scss',
})
export class AgendarCitaComponent implements OnInit {
  citaForm: FormGroup;
  enviado = false;
  especialidades: string[] = [];
  citaConfirmada: { nombre: string; especialidad: string; fecha: string; hora: string } | null = null;

  constructor(
    private fb: FormBuilder,
    private citasService: CitasService,
    private serviciosService: ServiciosService
  ) {
    this.citaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern('^[+\\d\\s()-]{7,20}$')]],
      especialidad: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      mensaje: [''],
    });
  }

  ngOnInit(): void {
    this.serviciosService.obtenerServicios().subscribe((servicios: Servicio[]) => {
      this.especialidades = servicios.map((s: Servicio) => s.nombre);
    });
  }

  onSubmit(): void {
    this.enviado = true;

    if (this.citaForm.invalid) {
      return;
    }

    const cita = this.citaForm.value;
    this.citasService.agendarCita(cita).subscribe(() => {
      this.citaConfirmada = {
        nombre: cita.nombre,
        especialidad: cita.especialidad,
        fecha: cita.fecha,
        hora: cita.hora,
      };
      this.citaForm.reset();
      this.enviado = false;
    });
  }

  get f() {
    return this.citaForm.controls;
  }

  reiniciarFormulario(): void {
    this.citaConfirmada = null;
    this.enviado = false;
  }
}
