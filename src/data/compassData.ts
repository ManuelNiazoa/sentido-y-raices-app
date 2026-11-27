import type { HeartCheckOption } from '../types';

export const HEART_CHECK_OPTIONS: HeartCheckOption[] = [
  {
    id: 'tristeza',
    prompt: 'Siento tristeza, nostalgia o vacío por la distancia.',
    franklValue: 'Valores de Actitud y Experiencia · Logoterapia de Viktor Frankl',
    heading: 'Tu dolor tiene nombre y no significa debilidad',
    reflectionParagraphs: [
      'Lo que sientes hoy es una respuesta profundamente humana ante lo que la psicóloga Pauline Boss denomina «pérdida ambigua»: tus hijos y nietos están vivos, los escuchas y los ves en pantalla, pero faltan en el abrazo diario y en la mesa del domingo. Ese contraste duele porque el amor sigue intacto.',
      'Desde la Logoterapia de Viktor Frankl, cuando una situación externa —como la distancia geográfica— no se puede cambiar de inmediato, conservamos nuestra libertad interior para elegir la actitud con la que caminamos frente a ella. Sentir tristeza no es rendirse; es honrar el vínculo, mientras decides cuidarte hoy.',
    ],
    thesisQuote:
      '«No está mal vivir la tristeza, la vivo un rato, pero no agarro cama; después empiezo a hacer otras cosas para levantarme el ánimo.» — Vivencia de madres y abuelas en Yaritagua.',
    actions: [
      {
        title: 'Permítete sentir sin quedarte atrapada en la cama',
        detail:
          'Date permiso para llorar o suspirar un momento concreto del día. Luego, cambia de actividad con intención: arréglate, ponte ropa cómoda y bonita, sal a caminar un rato o visita a una hermana o vecina de confianza.',
      },
      {
        title: 'Transforma los recuerdos en un puente afectivo',
        detail:
          'Mira con cariño una foto o un video bonito de tus hijos o nietos, pon la música que te alegra el día o envíales un mensaje corto de voz diciéndoles simplemente que piensas en ellos y los bendices.',
      },
      {
        title: 'Ocupa tus manos para calmar la mente',
        detail:
          'Tal como relataron las participantes en Yaritagua, las labores prácticas —coser, arreglar una prenda, regar las plantas o preparar algo rico— cortan el círculo de pensamientos repetitivos y te devuelven paz al presente.',
      },
    ],
    suggestedTab: 'preguntas',
    suggestedTabLabel: 'Leer más sobre la tristeza y la distancia',
    suggestedFaqId: 1,
  },
  {
    id: 'salud',
    prompt: 'Me preocupa mi salud física, el sueño o estar sola.',
    franklValue: 'Valores de Experiencia y Autocuidado · Resiliencia Gerontológica',
    heading: 'Cuidar tu cuerpo y pedir apoyo es un acto de valentía',
    reflectionParagraphs: [
      'La investigación realizada en Yaritagua confirmó que el duelo migratorio no solo se siente en el corazón: el organismo también «pasa factura» a través del cansancio, el insomnio, la tensión alta, el vértigo o la pérdida del apetito cuando la sobrecarga emocional se prolonga.',
      'Viktor Frankl recuerda que el ser humano es cuerpo, mente y espíritu unidos. Cuidar tu salud física, acudir al médico o a un especialista en salud mental cuando los bajones son fuertes y tejer una red de vecinos y familiares locales no significa ser una carga: es proteger tu dignidad y tu tranquilidad.',
    ],
    thesisQuote:
      '«Yo me encomiendo a Dios y me acuesto tranquila… siempre sé a qué vecino o familiar acudir cuando necesito una mano.» — Relato comunitario en Municipio Peña.',
    actions: [
      {
        title: 'Sostén una rutina amable de alimentación y descanso',
        detail:
          'Aunque la tristeza a veces quite el hambre, procura cumplir tus comidas, tomar tus tratamientos a la hora y crear un ritual sereno antes de dormir: una infusión tibia, una oración de corazón y soltar las preocupaciones hasta mañana.',
      },
      {
        title: 'Ten a mano tus contactos cercanos de emergencia',
        detail:
          'Anota en la pestaña «Mi Espacio» el teléfono de tus vecinos, hermanas o amistades que viven cerca. Saber exactamente a quién llamar ante un mareo o un malestar disminuye la angustia de sentirte sola.',
      },
      {
        title: 'Acude sin miedo a tu médico o a orientación psicológica',
        detail:
          'Si notas que el sueño falla por semanas, sientes vértigo, palpitaciones o bajones de ánimo persistentes, visita tu ambulatorio, el Hospital Dr. Rafael Rangel o llama a las líneas gratuitas de nuestra Red Regional.',
      },
    ],
    suggestedTab: 'red',
    suggestedTabLabel: 'Ver la Red Regional de Ayuda y líneas gratuitas',
  },
  {
    id: 'proposito',
    prompt: 'Quiero descubrir nuevas metas y fortalecer mi propósito.',
    franklValue: 'Valores de Creación · Voluntad de Sentido de Viktor Frankl',
    heading: 'Esta etapa también puede ser un reencuentro contigo misma',
    reflectionParagraphs: [
      'Uno de los hallazgos más luminosos de la investigación en Yaritagua es que la vejez, aun en medio de la migración familiar, no es una etapa pasiva ni terminada. Muchas madres que dedicaron décadas enteras exclusivamente a criar descubren hoy la oportunidad de preguntarse: «¿qué quiero hacer ahora por mí?».',
      'En la Logoterapia de Viktor Frankl, los «valores de creación» cobran vida cada vez que te entregas con ilusión a una tarea, un aprendizaje o un pequeño proyecto propio. No se trata de inventar un sentido lejano, sino de rescatar tus talentos y despertar deseos que habías dejado en pausa.',
    ],
    thesisQuote:
      '«Después que mis hijos no están, me he encontrado conmigo y eso me gusta… ya entendí que ahorita la persona más importante para mí soy yo.» — Testimonio en Yaritagua.',
    actions: [
      {
        title: 'Elige una actividad propia que te ilusione cada semana',
        detail:
          'Puede ser un curso de costura o manualidades, cuidar un huerto o plantas en casa, iniciar un pequeño emprendimiento, caminar con amigas, participar en un grupo parroquial o aprender algo nuevo que siempre te dio curiosidad.',
      },
      {
        title: 'Regálate un gesto diario de cuidado personal',
        detail:
          'Arreglarte el cabello, escuchar música y bailar un momento en casa, hacer ejercicio suave o tomar un café tranquila no son lujos egoístas: son recordatorios concretos de que tu vida tiene valor propio hoy.',
      },
      {
        title: 'Escribe tu gratitud y tu propósito de hoy',
        detail:
          'Agradecer cada mañana por el sol, los alimentos, la salud o una llamada fortalece el optimismo realista. Usa «Mi Espacio» para registrar una meta sencilla que te motive a levantarte cada día.',
      },
    ],
    suggestedTab: 'espacio',
    suggestedTabLabel: 'Escribir mi propósito en Mi Espacio',
  },
];
