export interface Testimonial {
  id: string;
  nombre: string;
  tratamiento: string;
  texto: string;
  estrellas: number;
}

export const testimonios: Testimonial[] = [
  {
    id: 'test-1',
    nombre: 'María L.',
    tratamiento: 'Depilación Láser',
    texto: 'Llevaba años buscando una solución definitiva. En One Depil encontré un equipo increíble y resultados que superaron todas mis expectativas. ¡Ya no recuerdo lo que es depilarme con cera!',
    estrellas: 5,
  },
  {
    id: 'test-2',
    nombre: 'Valentina R.',
    tratamiento: 'Botox',
    texto: 'Me acerqué con mucho miedo a probar el botox por primera vez, pero el equipo me explicó todo con paciencia. El resultado fue completamente natural y exactamente lo que buscaba.',
    estrellas: 5,
  },
  {
    id: 'test-3',
    nombre: 'Camila T.',
    tratamiento: 'Armonización Facial',
    texto: 'La armonización facial fue un antes y un después para mí. Se notó muchísimo la diferencia pero de forma muy sutil. Mis amigas me preguntan qué hice porque me ven diferente, ¡de la mejor manera!',
    estrellas: 5,
  },
  {
    id: 'test-4',
    nombre: 'Luciana M.',
    tratamiento: 'Criolipólisis',
    texto: 'Después de meses sin poder eliminar esa grasa localizada en el abdomen, decidí probar la criolipólisis. Los resultados en pocas sesiones fueron increíbles. El trato del personal también fue excelente.',
    estrellas: 5,
  },
  {
    id: 'test-5',
    nombre: 'Sofía B.',
    tratamiento: 'HIFU',
    texto: 'Tenía mucha flacidez después del embarazo y el HIFU fue una revelación. La piel se tensó notablemente sin ningún procedimiento invasivo. Súper recomendado.',
    estrellas: 5,
  },
];
