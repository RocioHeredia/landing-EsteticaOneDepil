export interface TreatmentItem {
  id: string;
  nombre: string;
  descripcion: string;
  beneficio: string;
}

export interface TreatmentCategory {
  id: string;
  nombre: string;
  descripcionCorta: string;
  icono: string;
  tratamientos: TreatmentItem[];
}

export const categorias: TreatmentCategory[] = [
  {
    id: 'faciales',
    nombre: 'Tratamientos Faciales',
    descripcionCorta: 'Rejuvenecimiento, volumen, luminosidad y remodelación del rostro con tecnología de vanguardia.',
    icono: 'face_retouching_natural',
    tratamientos: [
      {
        id: 'rellenos',
        nombre: 'Rellenos',
        descripcion: 'Se aplica ácido hialurónico mediante micro-inyecciones en la piel que permiten reponer el ácido hialurónico perdido, remodelar formas y contornos del rostro y labios.',
        beneficio: 'Otorga volumen en las áreas modificadas por el envejecimiento, logrando contornos más definidos y juveniles.',
      },
      {
        id: 'dermapen',
        nombre: 'Dermapen',
        descripcion: 'Utiliza un dispositivo que provoca punciones, induciendo la liberación de factores de crecimiento como colágeno y elastina.',
        beneficio: 'Rejuvenece la piel, mejora su calidad, firmeza y textura de forma natural.',
      },
      {
        id: 'profhilo',
        nombre: 'Profhilo',
        descripcion: 'Utiliza la mayor concentración de ácido hialurónico para trabajar en la regeneración de la piel desde lo más profundo.',
        beneficio: 'Es preventivo en personas jóvenes y anti-envejecimiento para personas de edad más avanzada.',
      },
      {
        id: 'mesoterapia',
        nombre: 'Mesoterapia',
        descripcion: 'Tratamiento de estética facial por excelencia que se logra a través de microinyecciones de vitaminas y otros principios activos.',
        beneficio: 'Logra darle a la piel un aspecto más hidratado, terso y luminoso.',
      },
      {
        id: 'plasma',
        nombre: 'Plasma Rico en Plaquetas',
        descripcion: 'A través de una muestra de sangre del paciente se obtiene plasma rico en plaquetas, que luego se inyecta en áreas específicas.',
        beneficio: 'Combate signos de envejecimiento y regenera todo tipo de tejidos de forma natural.',
      },
      {
        id: 'alquimia',
        nombre: 'Alquimia',
        descripcion: 'Consiste en una limpieza facial profunda con punta de diamante.',
        beneficio: 'Exfolia, hidrata y nutre la piel en profundidad con resultados inmediatos.',
      },
      {
        id: 'botox',
        nombre: 'Botox',
        descripcion: 'Método muy seguro que utiliza toxina botulínica para reducir la función de los nervios, limitando el movimiento que provoca arrugas.',
        beneficio: 'Suaviza líneas de expresión y reduce arrugas sin efecto relleno. Previene, corrige y rehabilita alteraciones de la piel.',
      },
      {
        id: 'hifu',
        nombre: 'HIFU',
        descripcion: 'Tecnología que utiliza ondas de ultrasonido para calentar las capas profundas de la piel y el tejido muscular, provocando una contracción inmediata de las fibras de colágeno.',
        beneficio: 'Genera un efecto de lifting sin cirugía, tensando la piel y definiendo el óvalo facial de forma no invasiva.',
      },
      {
        id: 'hollywood-peel',
        nombre: 'Hollywood Peel',
        descripcion: 'Combina la aplicación de una máscara de carbón activo con tecnología láser, la cual explota las partículas de carbón sobre la piel para realizar una exfoliación profunda.',
        beneficio: 'Cierra poros, unifica el tono de la piel y aporta luminosidad instantánea sin tiempo de recuperación.',
      },
      {
        id: 'peeling',
        nombre: 'Peeling Químico',
        descripcion: 'Consiste en la aplicación de diferentes ácidos sobre la piel para provocar una renovación controlada de las capas superficiales.',
        beneficio: 'Elimina células muertas, atenúa manchas, mejora la textura de la piel y ayuda a tratar secuelas de acné.',
      },
      {
        id: 'endymed-radio',
        nombre: 'Endymed Radiofrecuencia',
        descripcion: 'Utiliza tecnología de radiofrecuencia 3DEEP que calienta de forma segura y profunda la dermis para estimular la producción de nuevo colágeno.',
        beneficio: 'Combate la flacidez y mejora la elasticidad cutánea, logrando una piel más firme y joven.',
      },
      {
        id: 'endymed-intensif',
        nombre: 'Endymed Intensif',
        descripcion: 'Combina micro-agujas de oro con radiofrecuencia, entregando energía directamente en la dermis profunda a través de pequeñas punciones.',
        beneficio: 'Ideal para tratar cicatrices de acné, estrías y arrugas profundas, renovando la piel desde el interior.',
      },
      {
        id: 'endymed-fsr',
        nombre: 'Endymed FSR',
        descripcion: 'Tratamiento de radiofrecuencia fraccionada que trabaja tanto en la epidermis como en la dermis simultáneamente.',
        beneficio: 'Mejora notablemente la textura rugosa de la piel, reduce poros abiertos y suaviza líneas finas de expresión.',
      },
      {
        id: 'armonizacion',
        nombre: 'Armonización Facial',
        descripcion: 'Conjunto de procedimientos personalizados (rellenos, toxina botulínica e hilos) que buscan equilibrar las facciones del rostro de forma integral.',
        beneficio: 'Resalta la belleza natural, corrige asimetrías y mejora las proporciones faciales buscando un aspecto rejuvenecido y fresco.',
      },
      {
        id: 'bioestimuladores',
        nombre: 'Bioestimuladores',
        descripcion: 'Sustancias inyectables (hidroxiapatita de calcio o ácido poliláctico) que activan la producción natural de colágeno propio del cuerpo.',
        beneficio: 'Recuperan la estructura y firmeza de la piel de forma progresiva, con resultados de larga duración y apariencia natural.',
      },
    ],
  },
  {
    id: 'corporales',
    nombre: 'Tratamientos Corporales',
    descripcionCorta: 'Modelado corporal, reducción de grasa localizada y tratamiento de flacidez sin cirugía ni tiempo de recuperación.',
    icono: 'self_improvement',
    tratamientos: [
      {
        id: 'cm-slim',
        nombre: 'CM Slim',
        descripcion: 'Tecnología de alta intensidad que estimula el crecimiento muscular y reduce el porcentaje de grasa de forma simultánea.',
        beneficio: 'Perfecto para lograr un cuerpo tonificado. Estimula el crecimiento muscular y reduce grasa localizada.',
      },
      {
        id: 'criolipolisis',
        nombre: 'Criolipólisis',
        descripcion: 'Tecnología que expone las células de grasa a temperaturas extremadamente bajas, provocando su destrucción natural.',
        beneficio: 'Elimina células de grasa de forma no invasiva, sin dolor y sin tiempo de recuperación.',
      },
      {
        id: 'ultracavitacion',
        nombre: 'Ultracavitación',
        descripcion: 'Utiliza ultrasonido de alta frecuencia para romper las membranas de las células de grasa.',
        beneficio: 'Modela el contorno general del cuerpo y reduce la celulitis de forma efectiva y progresiva.',
      },
      {
        id: 'meso-corporal',
        nombre: 'Mesoterapia Corporal',
        descripcion: 'Mediante microinyecciones de sustancias que estimulan el metabolismo, se trata la grasa localizada y la celulitis.',
        beneficio: 'Elimina grasa localizada y reduce celulitis. Resultados visibles desde las primeras sesiones.',
      },
      {
        id: 'encurve',
        nombre: 'EnCurve',
        descripcion: 'Tecnología que destruye las células grasas de forma natural a través de energía electromagnética de radiofrecuencia.',
        beneficio: 'Logra reducir toda la circunferencia en hombres y mujeres. Indoloro, sin anestesia y sin tiempo de recuperación.',
      },
      {
        id: 'endymed-corporal',
        nombre: 'Endymed Corporal',
        descripcion: 'Trabaja con radiofrecuencia produciendo un calentamiento dérmico profundo que alcanza fibras de colágeno, generando un efecto tensor inmediato y a largo plazo.',
        beneficio: 'Rejuvenecimiento corporal completo: flacidez, celulitis y estrías. Logra una piel suave y firme en zonas como brazos, abdomen, piernas y glúteos.',
      },
      {
        id: 'radiofrecuencia',
        nombre: 'Radiofrecuencia',
        descripcion: 'Estimula la producción de colágeno y elastina mediante el calentamiento profundo de los tejidos de forma controlada y segura.',
        beneficio: 'Combate la flacidez corporal, mejora la circulación sanguínea y reduce la apariencia de la celulitis. Piel más firme y tensa desde las primeras sesiones.',
      },
      {
        id: 'hifu-corporal',
        nombre: 'HIFU Corporal',
        descripcion: 'Actúa eliminando los depósitos de grasa localizada de forma permanente sin pasar por el quirófano, mediante ultrasonido focalizado de alta intensidad.',
        beneficio: 'Reducción de medidas notable y tensado de la piel para evitar la flacidez. Ideal para abdomen, flancos y muslos.',
      },
    ],
  },
  {
    id: 'depilacion',
    nombre: 'Depilación Definitiva',
    descripcionCorta: 'Tecnología láser de última generación para resultados permanentes y duraderos en mujeres y hombres.',
    icono: 'bolt',
    tratamientos: [
      {
        id: 'depilacion-laser',
        nombre: 'Depilación Láser Definitiva',
        descripcion: 'La depilación láser es el tratamiento más eficaz para eliminar el vello de forma permanente. Utilizamos tecnología láser de última generación, segura y efectiva para todo tipo de piel y zona del cuerpo.',
        beneficio: 'Resultados permanentes y duraderos para mujeres y hombres. Sin dolor, mínimo tiempo de recuperación y efectivo en todas las zonas del cuerpo.',
      },
    ],
  },
];

export const marqueeItems: string[] = [
  'Asesoramiento personalizado', 'Profesionales que te acompañan',
  'Cambios naturales y sin cirugía',
];
