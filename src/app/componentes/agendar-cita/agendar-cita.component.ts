import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';
import { CitasService } from '../../services/citas.service';
import { ServiciosService } from '../../services/servicios.service';
import { Servicio } from '../../interfaces/servicio.interface';
import { ButtonComponent } from '../shared/button/button.component';
import { ToastComponent, ToastType } from '../shared/toast/toast.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-agendar-cita',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIf,
    NgFor,
    ButtonComponent,
    ToastComponent,
    ScrollRevealDirective,
  ],
  templateUrl: './agendar-cita.component.html',
  styleUrl: './agendar-cita.component.scss',
})
export class AgendarCitaComponent implements OnInit {
  citaForm: FormGroup;
  enviado = false;
  especialidades: string[] = [];
  toastVisible = false;
  toastMessage = '';
  toastType: ToastType = 'success';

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
      this.mostrarToast('Corrige los errores del formulario antes de enviar.', 'error');
      return;
    }

    const cita = this.citaForm.value;
    this.citasService.agendarCita(cita).subscribe(() => {
      this.mostrarToast('Cita agendada exitosamente. Te contactaremos pronto.', 'success');
      this.citaForm.reset();
      this.enviado = false;
    });
  }

  private mostrarToast(mensaje: string, tipo: ToastType): void {
    this.toastMessage = mensaje;
    this.toastType = tipo;
    this.toastVisible = true;
    setTimeout(() => (this.toastVisible = false), 4000);
  }

  cerrarToast(): void {
    this.toastVisible = false;
  }

  get f() {
    return this.citaForm.controls;
  }
}
