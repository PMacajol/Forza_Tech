import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Cita } from '../interfaces/cita.interface';

@Injectable({
  providedIn: 'root',
})
export class CitasService {
  private citas: Cita[] = [];
  private nextId = 1;

  agendarCita(cita: Cita): Observable<Cita> {
    const nuevaCita: Cita = { ...cita, id: this.nextId++ };
    this.citas.push(nuevaCita);
    return of(nuevaCita);
  }

  obtenerCitas(): Observable<Cita[]> {
    return of([...this.citas]);
  }
}
