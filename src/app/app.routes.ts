import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componentes/home/home.component').then((m) => m.HomeComponent),
    title: 'Inicio | Clínica Médica',
  },
  {
    path: 'sobre-nosotros',
    loadComponent: () =>
      import('./componentes/sobre-nosotros/sobre-nosotros.component').then(
        (m) => m.SobreNosotrosComponent
      ),
    title: 'Sobre Nosotros | Clínica Médica',
  },
  {
    path: 'servicios',
    loadComponent: () =>
      import('./componentes/servicios/servicios.component').then(
        (m) => m.ServiciosComponent
      ),
    title: 'Servicios | Clínica Médica',
  },
  {
    path: 'doctores',
    loadComponent: () =>
      import('./componentes/doctores/doctores.component').then(
        (m) => m.DoctoresComponent
      ),
    title: 'Doctores | Clínica Médica',
  },
  {
    path: 'agendar-cita',
    loadComponent: () =>
      import('./componentes/agendar-cita/agendar-cita.component').then(
        (m) => m.AgendarCitaComponent
      ),
    title: 'Agendar Cita | Clínica Médica',
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./componentes/contacto/contacto.component').then(
        (m) => m.ContactoComponent
      ),
    title: 'Contacto | Clínica Médica',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
