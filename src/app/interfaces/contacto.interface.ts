export interface Contacto {
  id?: number;
  nombre: string;
  correo: string;
  telefono: string;
  mensaje: string;
  fecha: Date;
}

export interface DatosContactoClinica {
  direccion: string;
  telefono: string;
  email: string;
  horarios: HorarioAtencion[];
  redesSociales: RedSocial[];
}

export interface HorarioAtencion {
  dia: string;
  horario: string;
}

export interface RedSocial {
  nombre: string;
  url: string;
  icono: string;
}
