import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Doctor } from '../interfaces/doctor.interface';
import { DOCTORES } from '../data/doctores.data';

@Injectable({
  providedIn: 'root',
})
export class DoctoresService {
  obtenerDoctores(): Observable<Doctor[]> {
    return of(DOCTORES);
  }

  obtenerDoctorPorId(id: number): Observable<Doctor | undefined> {
    const doctor = DOCTORES.find((d) => d.id === id);
    return of(doctor);
  }

  obtenerDoctoresPorEspecialidad(especialidad: string): Observable<Doctor[]> {
    const filtrados = DOCTORES.filter(
      (d) => d.especialidad.toLowerCase() === especialidad.toLowerCase()
    );
    return of(filtrados);
  }
}
