import type { NationalHelpline, RegionalCenter } from '../types';

const makeWaLink = (rawNumber: string, serviceName: string): string => {
  const digits = rawNumber.replace(/\D/g, '');
  const intl = digits.startsWith('0') ? `58${digits.slice(1)}` : digits;
  const text = encodeURIComponent(
    `Hola, buen día. Me comunico desde la guía Sentido y Raíces buscando orientación emocional en ${serviceName}.`
  );
  return `https://wa.me/${intl}?text=${text}`;
};

const makeTelLink = (rawNumber: string): string => {
  const digits = rawNumber.replace(/\D/g, '');
  return `tel:${digits}`;
};

export const REGIONAL_CENTERS: RegionalCenter[] = [
  {
    id: 'yaritagua-rangel',
    city: 'Yaritagua (Municipio Peña)',
    state: 'Estado Yaracuy',
    name: 'Hospital Dr. Rafael Rangel y Ambulatorios Locales',
    services: 'Servicio de Psicología, Medicina General y Atención Primaria de Salud.',
    guidance:
      'Primera referencia presencial en el Municipio Peña. Ideal para chequeos de tensión arterial, episodios de vértigo, alteraciones del sueño y solicitud de referencia o consulta de psicología en red pública local.',
    mapsQuery: 'Hospital Dr. Rafael Rangel Yaritagua Yaracuy Venezuela',
  },
  {
    id: 'san-felipe-placido',
    city: 'San Felipe',
    state: 'Estado Yaracuy',
    name: 'Hospital Central Dr. Plácido Daniel Rodríguez Rivero',
    services: 'Servicio de Psiquiatría y Salud Mental.',
    guidance:
      'Centro hospitalario de referencia estadal en Yaracuy para evaluaciones especializadas en salud mental, acompañamiento en cuadros depresivos o de ansiedad severa y seguimiento farmacológico supervisado.',
    mapsQuery: 'Hospital Central Dr. Placido Daniel Rodriguez Rivero San Felipe Yaracuy Venezuela',
  },
  {
    id: 'lara-barquisimeto-cabudare',
    city: 'Barquisimeto / Cabudare',
    state: 'Estado Lara',
    name: 'Unidades de Atención Psicológica Comunitaria Universitarias (UNY / UCLA) y Hospital Central Universitario Dr. Antonio María Pineda',
    services:
      'Extensión comunitaria universitaria (Universidad Yacambú / UCLA) y Departamento de Salud Mental del Hospital Central Universitario Dr. Antonio María Pineda.',
    guidance:
      'Red de apoyo regional centro-occidental de fácil acceso desde Yaritagua. Ofrece psicoterapia comunitaria, evaluación psicológica y atención especializada en salud mental.',
    mapsQuery: 'Hospital Central Universitario Dr. Antonio Maria Pineda Barquisimeto Lara Venezuela',
  },
];

export const NATIONAL_HELPLINES: NationalHelpline[] = [
  {
    id: 'lapsi-fpv',
    name: 'Línea de Ayuda Psicológica (LAPSI)',
    organization: 'Federación de Psicólogos de Venezuela (FPV)',
    description:
      'Primeros auxilios psicológicos gratuitos, contención emocional y orientación profesional para momentos de tristeza intensa, ansiedad o crisis.',
    schedule: 'Atención nacional vía telefónica y WhatsApp',
    costLabel: 'Servicio gratuito',
    phones: [
      {
        display: '0424-2907338',
        telHref: makeTelLink('0424-2907338'),
        whatsappHref: makeWaLink('0424-2907338', 'LAPSI - Federación de Psicólogos de Venezuela'),
      },
    ],
  },
  {
    id: 'seapsi-fpv',
    name: 'Servicio SEAPSI',
    organization: 'Federación de Psicólogos de Venezuela (FPV)',
    description:
      'Consultas psicológicas presenciales y en línea con psicólogos acreditados para acompañamiento continuo del duelo migratorio y bienestar emocional.',
    schedule: 'Previa cita · Modalidad presencial y en línea',
    costLabel: 'Costos solidarios',
    phones: [
      {
        display: '0424-2041281',
        telHref: makeTelLink('0424-2041281'),
        whatsappHref: makeWaLink('0424-2041281', 'Servicio SEAPSI (FPV)'),
      },
    ],
  },
  {
    id: 'psf-venezuela',
    name: 'Psicólogos Sin Fronteras Venezuela',
    organization: 'Psicólogos Sin Fronteras',
    description:
      'Acompañamiento psicológico especializado en duelo migratorio, pérdidas múltiples y apoyo emocional a personas mayores y familias.',
    schedule: 'Atención telefónica y mensajería directa',
    costLabel: 'Orientación especializada',
    phones: [
      {
        display: '0412-5507600',
        telHref: makeTelLink('0412-5507600'),
        whatsappHref: makeWaLink('0412-5507600', 'Psicólogos Sin Fronteras Venezuela'),
      },
      {
        display: '0424-2925604',
        telHref: makeTelLink('0424-2925604'),
        whatsappHref: makeWaLink('0424-2925604', 'Psicólogos Sin Fronteras Venezuela'),
      },
    ],
  },
  {
    id: 'psicodata-ucab',
    name: 'Telepsicología Gratuita',
    organization: 'Psicodata UCAB / Venemergencia',
    description:
      'Orientación psicológica gratuita por WhatsApp para escuchar, acompañar y ofrecer herramientas prácticas de afrontamiento emocional.',
    schedule: 'Lunes a domingo, de 8:00 a.m. a 6:00 p.m.',
    costLabel: 'Gratuita por WhatsApp',
    whatsappPreferred: true,
    phones: [
      {
        display: '0422-0351828',
        telHref: makeTelLink('0422-0351828'),
        whatsappHref: makeWaLink('0422-0351828', 'Telepsicología Gratuita Psicodata UCAB / Venemergencia'),
      },
    ],
  },
  {
    id: 'psicolinea-ucab',
    name: 'PsicoLínea UCAB',
    organization: 'Universidad Católica Andrés Bello',
    description:
      'Atención psicológica gratuita de escucha y orientación emocional dirigida a la comunidad en toda Venezuela.',
    schedule: 'Jueves, de 8:00 a.m. a 5:00 p.m.',
    costLabel: 'Servicio gratuito',
    phones: [
      {
        display: '0414-1217882',
        telHref: makeTelLink('0414-1217882'),
        whatsappHref: makeWaLink('0414-1217882', 'PsicoLínea UCAB'),
      },
      {
        display: '0424-1723981',
        telHref: makeTelLink('0424-1723981'),
        whatsappHref: makeWaLink('0424-1723981', 'PsicoLínea UCAB'),
      },
    ],
  },
];
