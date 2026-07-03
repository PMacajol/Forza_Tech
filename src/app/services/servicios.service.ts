import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Servicio } from '../interfaces/servicio.interface';
import { SERVICIOS } from '../data/servicios.data';

@Injectable({
  providedIn: 'root',
})
export class ServiciosService {
  obtenerServicios(): Observable<Servicio[]> {
    return of(SERVICIOS);
  }

  obtenerServicioPorId(id: number): Observable<Servicio | undefined> {
    const servicio = SERVICIOS.find((s) => s.id === id);
    return of(servicio);
  }

  obtenerCategorias(): Observable<string[]> {
    const categorias = [...new Set(SERVICIOS.map((s) => s.categoria))];
    return of(categorias);
  }
}
