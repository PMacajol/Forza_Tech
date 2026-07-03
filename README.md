# Clínica Médica Web

Aplicación web corporativa para una clínica médica desarrollada en Angular 19 con componentes standalone.

## Requisitos

- Node.js 20+
- Angular CLI 19+

## Instalación y Ejecución

```bash
npm install
ng serve
```

Navegar a `http://localhost:4200/`. La aplicación recarga automáticamente con cualquier cambio.

## Build

```bash
ng build
```

Los archivos compilados se generan en `dist/`.

## Estructura del Proyecto

```
src/
├── app/
│   ├── componentes/
│   │   ├── shared/           # Componentes reutilizables
│   │   │   ├── header/       # Navbar fijo con menú responsive
│   │   │   ├── footer/       # Footer con enlaces y contacto
│   │   │   ├── button/       # Botón reusable con variantes
│   │   │   └── card/         # Tarjeta reusable con estilos
│   │   ├── home/             # Página principal (hero, bienvenida, especialidades)
│   │   ├── sobre-nosotros/   # Historia, misión, visión, valores
│   │   ├── servicios/        # Cards de servicios médicos
│   │   ├── doctores/         # Listado de doctores mock
│   │   ├── agendar-cita/     # Formulario reactivo con validaciones
│   │   └── contacto/         # Información de contacto, horarios, mapa
│   ├── interfaces/           # Interfaces TypeScript (Doctor, Servicio, Cita, Contacto)
│   ├── data/                 # Datos mock estáticos
│   └── services/             # Servicios @Injectable con Observable
├── index.html
├── main.ts
└── styles.scss               # Variables CSS globales y estilos base
```

## Decisiones Técnicas

- **Standalone Components**: Sin módulos NgModule, usando el enfoque moderno de Angular 19.
- **SCSS**: Preprocesador con variables CSS para temas y diseño responsive mobile-first.
- **Carga Lazy**: Todos los componentes de páginas cargan con `loadComponent` para reducir el bundle inicial.
- **Datos Mock**: Interfaces tipadas + arrays estáticos + servicios con `Observable` (rxjs `of()`) para facilitar migración futura a backend real.
- **Formulario Reactivo**: `ReactiveFormsModule` con validaciones síncronas y mensajes de error por campo.
- **Diseño Responsive**: Flexbox/Grid con media queries para mobile, tablet y desktop.
- **Sin dependencias externas**: Solo Angular + RxJS, sin librerías de UI de terceros.

## Páginas

| Ruta              | Componente       | Descripción                          |
|-------------------|------------------|--------------------------------------|
| `/`               | HomeComponent    | Hero, bienvenida, especialidades     |
| `/sobre-nosotros`  | SobreNosotros    | Historia, misión, visión, valores    |
| `/servicios`      | Servicios        | Cards de servicios médicos           |
| `/doctores`       | Doctores         | Perfiles del equipo médico           |
| `/agendar-cita`   | AgendarCita      | Formulario de agendamiento           |
| `/contacto`       | Contacto         | Datos de contacto y mapa             |
