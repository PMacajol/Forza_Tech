import { DatosContactoClinica } from '../interfaces/contacto.interface';

export const DATOS_CONTACTO_CLINICA: DatosContactoClinica = {
  direccion: 'Av. Independencia #123, Esquina José Reyes, Santo Domingo, República Dominicana',
  telefono: '+1 (809) 555-0000',
  email: 'contacto@clinicamedica.com',
  horarios: [
    { dia: 'Lunes a Viernes', horario: '8:00 AM - 7:00 PM' },
    { dia: 'Sábados', horario: '8:00 AM - 2:00 PM' },
    { dia: 'Domingos', horario: 'Urgencias 24 horas (solo emergencias)' },
  ],
  redesSociales: [
    { nombre: 'Facebook', url: 'https://facebook.com/clinicamedica', icono: 'facebook' },
    { nombre: 'Instagram', url: 'https://instagram.com/clinicamedica', icono: 'instagram' },
    { nombre: 'Twitter/X', url: 'https://twitter.com/clinicamedica', icono: 'twitter' },
    { nombre: 'WhatsApp', url: 'https://wa.me/18095550000', icono: 'whatsapp' },
  ],
};
