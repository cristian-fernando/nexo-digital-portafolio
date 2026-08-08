import { CaseStudy, ServiceEcosystem } from '../types';

export const HERO_METRICS = [
  { label: 'Visibilidad Incrementada', value: '+340%' },
  { label: 'Conversión Directa WhatsApp', value: '4.8x' },
  { label: 'Tiempo Promedio Lanzamiento', value: '7 Días' },
  { label: 'Retorno de Inversión', value: '< 30 Días' },
];

export const PROBLEM_STATS = [
  {
    icon: 'SearchX',
    title: 'Búsquedas sin resultado',
    stat: '84%',
    desc: 'de los consumidores buscan en Google antes de visitar un local o contratar un proveedor. Si no figuras, eliges darle el cliente a tu competencia.',
  },
  {
    icon: 'MapPinOff',
    title: 'Desconfianza inicial',
    stat: '72%',
    desc: 'de los clientes potenciales descartan una empresa industrial o restaurante si solo ven un perfil personal informal en redes sociales sin sitio oficial.',
  },
  {
    icon: 'PhoneOff',
    title: 'Pérdida de solicitudes 24/7',
    stat: '3 de cada 5',
    desc: 'oportunidades comerciales ocurren fuera del horario laboral. Sin un formulario o canal automatizado, se pierden en la noche.',
  },
];

export const SOLUTIONS_DATA: ServiceEcosystem[] = [
  {
    id: 'restaurante',
    title: 'Ecosistema Digital Gastronómico',
    subtitle: 'Convierte búsquedas hambrientas en mesas reservadas y pedidos directos.',
    badge: 'Restaurantes, Cafés & Bares',
    iconName: 'Utensils',
    features: [
      {
        title: 'Sitio Web Ultrarrápido & Mobile-First',
        description: 'Optimizado para cargar en menos de 1 segundo en teléfonos inteligentes con botones táctiles inmediatos.',
        icon: 'Smartphone',
      },
      {
        title: 'Menú Digital Interactivo QR',
        description: 'Catálogo de platillos HD con fotos apetitosas, alérgenos, precios actualizados y pedidos directos a mesa o delivery.',
        icon: 'QrCode',
      },
      {
        title: 'Presencia Pro en Google Maps & Waze',
        description: 'Optimizamos tu ficha comercial de Google Business para aparecer en los primeros 3 resultados locales de la ciudad.',
        icon: 'MapPin',
      },
      {
        title: 'Reservas & WhatsApp Integrado',
        description: 'El cliente solicita mesa o pedido directo a tu línea institucional sin pagar comisiones excesivas a terceros.',
        icon: 'MessageSquare',
      },
      {
        title: 'Galería Fotográfica HD',
        description: 'Muestra la experiencia visual de tu local, platillos estrella y ambiente para atraer a turistas y ejecutivos.',
        icon: 'Camera',
      },
      {
        title: 'Gestor de Reseñas de Clientes',
        description: 'Consolida opiniones 5 estrellas de Google y TripAdvisor directamente en tu web para generar máxima confianza.',
        icon: 'Star',
      },
    ],
    mockupData: {
      heading: 'Bistró & Parrilla La Cantera',
      subheading: 'Cocina de Autor · San José Centro',
      badgeText: 'Abierto Ahora · ⭐ 4.9 en Google (380+ opiniones)',
      items: [
        'Menú Interactivo QR en cada mesa',
        'Ubicación exacta con Waze y Google Maps',
        'Botón de Reserva Directa por WhatsApp',
        'Fotos Profesionales de Platillos',
      ],
    },
  },
  {
    id: 'industria',
    title: 'Ecosistema Industrial & B2B',
    subtitle: 'Demuestra tu capacidad técnica y capta licitaciones y proyectos corporativos.',
    badge: 'Metalmecánica, Ingeniería, Fabricación & Construcción',
    iconName: 'Factory',
    features: [
      {
        title: 'Portal Corporativo de Alta Confianza',
        description: 'Diseño SaaS sobrio y potente que refleja solidez financiera, cumplimiento normativo y excelencia técnica.',
        icon: 'Building2',
      },
      {
        title: 'Portafolio de Proyectos & Obras',
        description: 'Showcase detallado de trabajos realizados, capacidad instalada, materiales utilizados y clientes atendidos.',
        icon: 'Briefcase',
      },
      {
        title: 'Formulario Inteligente de Cotización (RFQ)',
        description: 'Recibe planos, especificaciones de material y solicitudes formalizadas directamente a tu correo corporativo.',
        icon: 'FileText',
      },
      {
        title: 'Fichas Técnicas & Hojas de Servicios',
        description: 'Descargas PDF y visualizadores interactivos para que ingenieros y directores de compras evalúen tu oferta.',
        icon: 'Cpu',
      },
      {
        title: 'Posicionamiento en Búsquedas B2B',
        description: 'Optimizamos palabras clave como "fabricación de estructuras metálicas", "servicio de torno CNC" o "mantenimiento industrial".',
        icon: 'Search',
      },
      {
        title: 'Certificaciones & Seguridad Industrial',
        description: 'Muestra de forma prominente tu cumplimiento con normas ISO, políticas de prevención y experiencia de tu equipo.',
        icon: 'ShieldCheck',
      },
    ],
    mockupData: {
      heading: 'Ingeniería & Estructuras InduTech',
      subheading: 'Fabricación Metalmecánica y Mantenimiento Industrial B2B',
      badgeText: 'Proveedor Certificado · Operaciones a Nivel Nacional',
      items: [
        'Catálogo de Capacidad Maquinaria (CNC, Láser, Soldadura)',
        'Módulo RFQ para Adjuntar Planos y Especificaciones',
        'Galería de Proyectos Industriales Concluidos',
        'Descarga Instantánea de Dossier Corporativo PDF',
      ],
    },
  },
  {
    id: 'servicios',
    title: 'Ecosistema de Servicios & Mantenimiento',
    subtitle: 'Convierte tu reputación técnica en un canal predecible de llamadas y servicios.',
    badge: 'Mantenimiento, Climatización, Logística & Instalaciones',
    iconName: 'Wrench',
    features: [
      {
        title: 'Landings de Captación Directa',
        description: 'Páginas enfocadas en solucionar emergencias o servicios programados con llamadas de 1 clic.',
        icon: 'Zap',
      },
      {
        title: 'Calculador / Tarifario Orientativo',
        description: 'Permite al cliente filtrar su necesidad y solicitar visita técnica con datos claros.',
        icon: 'Calculator',
      },
      {
        title: 'Garantía & Cobertura Geográfica',
        description: 'Mapas de zonas de atención y políticas de garantía visibles para despejar dudas.',
        icon: 'CheckCircle2',
      },
      {
        title: 'Testimonios & Casos de Éxito',
        description: 'Demostración visual con imágenes Antes / Después de instalaciones y reparaciones.',
        icon: 'Users',
      },
    ],
    mockupData: {
      heading: 'Servicios Técnicos ClimaControl',
      subheading: 'Mantenimiento e Instalación HVAC Residencial e Industrial',
      badgeText: 'Atención Técnica Inmediata · Garantía de 12 Meses',
      items: [
        'Botón de Asistencia Telefónica Directa',
        'Galería de Instalaciones Realizadas',
        'Formulario para Diagnóstico Sin Costo',
        'Verificación de Cobertura en Mapa',
      ],
    },
  },
  {
    id: 'profesional',
    title: 'Ecosistema para Profesionales',
    subtitle: 'Posiciona tu nombre como referente y capta asesorías o clientes de alto valor.',
    badge: 'Consultores, Arquitectos, Abogados & Médicos',
    iconName: 'UserCheck',
    features: [
      {
        title: 'Marca Personal de Alto Impacto',
        description: 'Sitio sobrio y moderno que respalda tu trayectoria profesional y especialidad.',
        icon: 'Award',
      },
      {
        title: 'Agenda Virtual Integrada',
        description: 'Permite a tus clientes agendar citas o consultas sin llamadas interminables.',
        icon: 'Calendar',
      },
      {
        title: 'Publicaciones & Artículos de Especialidad',
        description: 'Muestra tu conocimiento técnico y resuelve las dudas principales de tus prospectos.',
        icon: 'BookOpen',
      },
      {
        title: 'Casos Reales & Credenciales',
        description: 'Validación de títulos, registros profesionales y proyectos destacados.',
        icon: 'CheckBadge',
      },
    ],
    mockupData: {
      heading: 'Arq. Roberto Méndez & Asociados',
      subheading: 'Arquitectura Comercial e Interiorismo Corporativo',
      badgeText: 'Más de 14 Años de Trayectoria · 120+ Proyectos Ejecutados',
      items: [
        'Renderings y Recorridos de Proyectos',
        'Agendamiento de Cita de Diagnóstico',
        'Metodología de Trabajo y Entregables',
        'Publicaciones de Tendencias de Diseño',
      ],
    },
  },
];

export const BENEFITS = [
  {
    icon: 'Eye',
    title: 'Visibilidad Donde Importa',
    description: 'Aparece exactamente cuando tus clientes potenciales buscan lo que tú vendes en Google, Google Maps y dispositivos móviles.',
    metric: '+300% alcance local',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    icon: 'ShieldCheck',
    title: 'Confianza e Imagen Premium',
    description: 'Pasa de ser perceived como un negocio informal en redes a una empresa consolidada y confiable con un portal de nivel SaaS.',
    metric: 'Sensación 100% Pro',
    color: 'from-indigo-500/20 to-blue-500/20',
  },
  {
    icon: 'Clock',
    title: 'Vendedor Digital 24 Horas',
    description: 'Tu sitio web responde preguntas, muestra tu catálogo, genera presupuestos y recibe datos de contacto a cualquier hora.',
    metric: 'Atención los 365 días',
    color: 'from-cyan-500/20 to-teal-500/20',
  },
  {
    icon: 'Sparkles',
    title: 'Diferenciación de la Competencia',
    description: 'Mientras tus competidores solo tienen una página de Facebook desactualizada, tú posees un ecosistema moderno e interactivo.',
    metric: 'Ventaja competitiva',
    color: 'from-blue-600/20 to-purple-500/20',
  },
  {
    icon: 'MessageCircle',
    title: 'Contacto Directo Sin Intermediarios',
    description: 'Recibe solicitudes directo a tu WhatsApp corporativo o correo sin pagar comisiones por ventas ni tarifas ocultas.',
    metric: '0% comisiones',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: 'TrendingUp',
    title: 'Crecimiento Medible y Escalable',
    description: 'Conoce cuántas personas visitan tu perfil, de dónde vienen y cuántos se convierten en clientes reales cada semana.',
    metric: 'Métricas transparentes',
    color: 'from-sky-500/20 to-blue-600/20',
  },
];

export const STEPS = [
  {
    number: '01',
    title: 'Conocemos tu negocio',
    subtitle: 'Auditoría y Estrategia Inicial',
    description: 'Entrevistamos tu negocio para entender qué vendes, quiénes son tus clientes objetivo y qué te diferencia. No usamos plantillas genéricas.',
    icon: 'Search',
    details: ['Análisis de competidores locales', 'Definición del cliente ideal', 'Revisión de presencia actual'],
  },
  {
    number: '02',
    title: 'Diseñamos tu solución',
    subtitle: 'Prototipo y Estructura Visual',
    description: 'Creamos la arquitectura visual y los contenidos estratégicos. Te mostramos cómo lucirá tu marca digitalizada antes de programar.',
    icon: 'Layout',
    details: ['Estructura centrada en conversión', 'Diseño responsive adaptado a celulares', 'Redacción de textos persuasivos'],
  },
  {
    number: '03',
    title: 'Construimos tu presencia',
    subtitle: 'Desarrollo Técnico y Optimización',
    description: 'Desarrollamos tu sitio ultrarrápido, configuramos tu perfil en Google Maps, integraremos menú o catálogo y conectamos tu WhatsApp.',
    icon: 'Code2',
    details: ['Programación rápida y segura', 'Optimización SEO para Google', 'Integración de WhatsApp y formularios'],
  },
  {
    number: '04',
    title: 'Te ayudamos a crecer',
    subtitle: 'Lanzamiento y Captación de Clientes',
    description: 'Lanzamos tu sitio oficial, verificamos que todo funcione impecablemente y te entregamos herramientas sencillas para actualizar tus datos.',
    icon: 'Rocket',
    details: ['Publicación en dominio propio (.com)', 'Capacitación a tu equipo', 'Soporte técnico continuo'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'restaurante-don-mario',
    title: 'De local tradicional invisible en internet a ser el #1 recomendado para turistas',
    category: 'Restaurante',
    clientName: 'Restaurante & Parrilla Don Mario',
    before: {
      title: 'Situación Antes',
      description: 'Tenían solo un perfil de Facebook con fotos borrosas tomadas con celular. Los turistas que caminaban a 2 cuadras buscando en Google Maps terminaban en la competencia.',
      metrics: ['0 reservas online', 'Sin menú en digital', 'Inexistente en Google Maps'],
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
    },
    after: {
      title: 'Resultado con Nexo Digital',
      description: 'Lanzamos su web gastronómica con menú interactivo QR, ficha de Google Maps verificada y enlace directo de WhatsApp para reservas.',
      metrics: ['+280% visitas turísticas', '4.9/5 estrellas en Google', '45+ reservas semanales por WhatsApp'],
      features: ['Menú Digital QR', 'Integración Waze & Maps', 'Galería de Platillos HD', 'Botón de Reserva Inmediata'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    },
    testimonial: {
      quote: 'Antes dependíamos solo de la gente que pasaba por la acera. Ahora los turistas llegan directamente con el mapa en la mano diciendo que vieron nuestro menú en internet.',
      author: 'Mario Benítez',
      role: 'Propietario de Don Mario',
    },
  },
  {
    id: 'metalmecanica-vanguardia',
    title: 'De conseguir trabajos solo por recomendación a cerrar contratos corporativos',
    category: 'Industrial',
    clientName: 'Estructuras & Torno MetalVanguardia',
    before: {
      title: 'Situación Antes',
      description: 'Taller industrial de alta capacidad técnica sin sitio web. Cuando intentaban licitar para empresas grandes, perdían por no tener una presentación corporativa seria.',
      metrics: ['Clientes solo locales', 'Sin portafolio digital', 'Cotizaciones informales por voz'],
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    },
    after: {
      title: 'Resultado con Nexo Digital',
      description: 'Diseñamos un portal corporativo industrial con portafolio de proyectos concluidos, fichas técnicas de maquinaria y formulario inteligente para solicitar presupuestos.',
      metrics: ['3 nuevos contratos B2B en 60 días', 'Solicitud de cotizaciones nacional', 'Dossier descargable en PDF'],
      features: ['Portafolio de Obras', 'Formulario RFQ con adjuntos', 'Fichas de Maquinaria CNC', 'Certificados de Calidad'],
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    },
    testimonial: {
      quote: 'Nos dio un nivel de profesionalismo tremendo. Los gerentes de compras ahora ven nuestra capacidad técnica antes de llamarnos y la negociación es mucho más rápida.',
      author: 'Ing. Carlos Ramos',
      role: 'Gerente Operativo',
    },
  },
];

export const CALCULATOR_QUESTIONS = [
  {
    id: 'búsquedas',
    question: 'Si buscas hoy el nombre de tu negocio o tu rubro en Google Maps desde un celular desconocido:',
    options: [
      { text: 'No aparecemos o aparece información desactualizada / desordenada', score: 0 },
      { text: 'Aparece solo una página de Facebook o Instagram', score: 1 },
      { text: 'Aparecemos bien con fotos, horarios y sitio web oficial', score: 3 },
    ],
  },
  {
    id: 'catalogo',
    question: '¿Cómo le muestras actualmente tus productos, servicios o menú a un cliente potencial?',
    options: [
      { text: 'Tienen que ir físicamente a nuestro local o llamar por teléfono', score: 0 },
      { text: 'Les enviamos fotos sueltas o un PDF pesado por WhatsApp', score: 1 },
      { text: 'Tenemos una página o menú digital rápido con fotos HD y precios', score: 3 },
    ],
  },
  {
    id: 'cotizaciones',
    question: '¿Qué ocurre cuando un cliente quiere solicitar una cotización o hacer una reserva a las 10:00 PM?',
    options: [
      { text: 'Tiene que esperar al día siguiente a que abramos para comunicarse', score: 0 },
      { text: 'Nos manda un mensaje personal si tiene el número del dueño', score: 1 },
      { text: 'El sitio web recibe su solicitud automáticamente y le da tranquilidad', score: 3 },
    ],
  },
];
