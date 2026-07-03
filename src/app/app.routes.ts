import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componentes/home/home.component').then((m) => m.HomeComponent),
    title: 'Inicio | Clínica Médica',
    data: { animation: 'HomePage' },
  },
  {
    path: 'sobre-nosotros',
    loadComponent: () =>
      import('./componentes/sobre-nosotros/sobre-nosotros.component').then(
        (m) => m.SobreNosotrosComponent
      ),
    title: 'Sobre Nosotros | Clínica Médica',
    data: { animation: 'SobreNosotrosPage' },
  },
  {
    path: 'servicios',
    loadComponent: () =>
      import('./componentes/servicios/servicios.component').then(
        (m) => m.ServiciosComponent
      ),
    title: 'Servicios | Clínica Médica',
    data: { animation: 'ServiciosPage' },
  },
  {
    path: 'doctores',
    loadComponent: () =>
      import('./componentes/doctores/doctores.component').then(
        (m) => m.DoctoresComponent
      ),
    title: 'Doctores | Clínica Médica',
    data: { animation: 'DoctoresPage' },
  },
  {
    path: 'agendar-cita',
    loadComponent: () =>
      import('./componentes/agendar-cita/agendar-cita.component').then(
        (m) => m.AgendarCitaComponent
      ),
    title: 'Agendar Cita | Clínica Médica',
    data: { animation: 'AgendarCitaPage' },
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./componentes/contacto/contacto.component').then(
        (m) => m.ContactoComponent
      ),
    title: 'Contacto | Clínica Médica',
    data: { animation: 'ContactoPage' },
  },
  {
    path: 'no-encontrado',
    loadComponent: () =>
      import('./componentes/no-encontrado/no-encontrado.component').then(
        (m) => m.NoEncontradoComponent
      ),
    title: 'Página no encontrada | Clínica Médica',
    data: { animation: 'NoEncontradoPage' },
  },
  {
    path: '**',
    redirectTo: 'no-encontrado',
  },
];
