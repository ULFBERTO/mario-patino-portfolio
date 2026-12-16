import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE, SERVICE_INTERESTS } from '../../core/config/site';
import { ContactIntentService } from '../../core/services/contact-intent.service';
import { BadgeComponent, IconComponent, IconName } from '../../shared/components';
import { ContactComponent } from './contact.component';
import { FaqComponent } from './faq.component';
import { RevealDirective } from './reveal.directive';

interface Problem {
  index: string;
  icon: IconName;
  title: string;
  pain: string;
  solution: string;
  serviceId: string;
}

interface Service {
  id: string;
  index: string;
  icon: IconName;
  title: string;
  description: string;
  includes: string[];
  outcome: string;
  tags: string[];
  interest: string;
}

interface Scope {
  code: string;
  title: string;
  description: string;
}

interface ProcessStep {
  index: string;
  title: string;
  description: string;
  deliverable: string;
}

interface Package {
  index: string;
  ref: string;
  title: string;
  forWho: string;
  includes: string[];
  ideal: string;
  cta: string;
  featured: boolean;
}

interface ExperienceItem {
  index: string;
  icon: IconName;
  sector: string;
  tags: string[];
  description: string;
}

interface CaseStudy {
  index: string;
  sector: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
}

interface Principle {
  icon: IconName;
  title: string;
  description: string;
}

interface AboutHighlight {
  index: string;
  title: string;
  description: string;
}

interface StackGroup {
  label: string;
  items: string;
}

interface EducationItem {
  title: string;
  institution: string;
  period: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeComponent, IconComponent, RevealDirective, FaqComponent, ContactComponent],
  templateUrl: './portfolio.component.html',
})
export class PortfolioComponent {
  readonly site = SITE;
  private readonly contactIntent = inject(ContactIntentService);

  readonly heroMetrics = [
    { label: 'Experiencia', value: '+5 años', hint: 'software empresarial' },
    { label: 'Impacto', value: '-70%', hint: 'trabajo manual automatizado' },
    { label: 'Sectores', value: 'Regulados', hint: 'banca · seguros · documental' },
    { label: 'Modalidad', value: 'Bogotá · Remoto', hint: 'proyectos presenciales o remotos' },
  ];

  readonly heroSectors = [
    'Banca y finanzas',
    'Seguros',
    'Gestión documental',
    'Plataformas empresariales',
    'Equipos de tecnología',
  ];

  readonly fitYes: string[] = [
    'Tu empresa ya tiene clientes, usuarios o procesos internos que hoy consumen tiempo de más.',
    'Buscas resultados medibles —menos horas, menos errores, más ventas o mejores decisiones—, no solo una idea.',
    'Estás dispuesto a involucrar a tu equipo en el diagnóstico y en las pruebas.',
  ];

  readonly fitNo: string[] = [
    'Buscas solo la herramienta más barata, sin medir el resultado.',
    'Esperas reemplazar toda tu operación de un día para otro, sin etapas ni pruebas.',
    'Quieres una idea o una presentación, pero no implementarla.',
  ];

  readonly problems: Problem[] = [
    {
      index: '01',
      icon: 'refresh',
      title: 'Tareas repetitivas que consumen al equipo',
      pain: 'Cargar datos, revisar correos, copiar información entre sistemas o armar reportes a mano todos los días.',
      solution: 'Automatización de procesos',
      serviceId: 'servicio-automatizacion',
    },
    {
      index: '02',
      icon: 'search',
      title: 'La información no aparece cuando se necesita',
      pain: 'Contratos, pólizas, facturas y conocimiento interno dispersos en correos y carpetas que nadie encuentra a tiempo.',
      solution: 'Búsqueda inteligente con IA',
      serviceId: 'servicio-ia',
    },
    {
      index: '03',
      icon: 'chart',
      title: 'El CRM no refleja la realidad del negocio',
      pain: 'Oportunidades desactualizadas, seguimientos que dependen de la memoria del vendedor y pronósticos poco confiables.',
      solution: 'CRM y gestión comercial',
      serviceId: 'servicio-crm',
    },
    {
      index: '04',
      icon: 'link',
      title: 'Los sistemas no se hablan entre sí',
      pain: 'El mismo dato se captura varias veces, los cierres se retrasan y los reportes llegan tarde o no cuadran.',
      solution: 'Integración de sistemas y datos',
      serviceId: 'servicio-integraciones',
    },
    {
      index: '05',
      icon: 'clock',
      title: 'El cliente espera más de lo que la operación responde',
      pain: 'Cotizaciones, consultas y solicitudes que tardan días, generan llamadas y hacen perder ventas.',
      solution: 'Portales y plataformas a medida',
      serviceId: 'servicio-plataformas',
    },
    {
      index: '06',
      icon: 'sparkles',
      title: 'Los pilotos de IA no llegan a la operación',
      pain: 'Demostraciones que impresionan, pero que no se integran, no se miden y terminan archivadas.',
      solution: 'IA aplicada de punta a punta',
      serviceId: 'servicio-ia',
    },
  ];

  readonly scopes: Scope[] = [
    {
      code: 'B2B',
      title: 'Entre empresas',
      description:
        'Portales de clientes y proveedores, cotizaciones, pedidos, CRM y operaciones que simplifican la relación con tus socios comerciales.',
    },
    {
      code: 'B2C',
      title: 'Hacia el consumidor final',
      description:
        'Autoservicio, seguimiento de solicitudes, atención ágil y experiencias digitales que fidelizan sin multiplicar tu equipo.',
    },
    {
      code: 'Back office',
      title: 'Procesos internos',
      description:
        'Documentos, datos, reportes y aprobaciones automáticas para que el equipo dedique su tiempo a lo que sí genera valor.',
    },
  ];

  readonly services: Service[] = [
    {
      id: 'servicio-automatizacion',
      index: '01',
      icon: 'refresh',
      title: 'Automatización de procesos y tareas administrativas',
      description:
        'Elimino el trabajo manual repetitivo que frena a tu equipo: carga de datos, validaciones, reportes, notificaciones y flujos de aprobación que hoy se hacen a mano.',
      includes: [
        'Flujos automáticos entre correo, documentos, facturación y sistemas internos',
        'Reglas de negocio, alertas y trazabilidad de cada paso',
        'Reportes e indicadores actualizados sin intervención humana',
      ],
      outcome: 'Menos errores, menos horas administrativas y más tiempo para lo que sí genera valor.',
      tags: ['Back office', 'Operaciones'],
      interest: SERVICE_INTERESTS.automation,
    },
    {
      id: 'servicio-ia',
      index: '02',
      icon: 'sparkles',
      title: 'Implementaciones de IA aplicada',
      description:
        'Asistentes y búsqueda inteligente sobre la información real de tu empresa. Respuestas fundamentadas en tus documentos, con control y sin inventos.',
      includes: [
        'Asistente interno que consulta contratos, pólizas, políticas y documentación técnica',
        'Clasificación, resumen y extracción de datos de documentos automáticamente',
        'Permisos por rol y supervisión humana en los puntos críticos',
        'Indicadores de precisión y uso para medir el retorno',
      ],
      outcome: 'Información confiable en segundos, atención más ágil y decisiones mejor soportadas.',
      tags: ['IA aplicada', 'Documentos'],
      interest: SERVICE_INTERESTS.ai,
    },
    {
      id: 'servicio-crm',
      index: '03',
      icon: 'chart',
      title: 'CRM y gestión comercial',
      description:
        'Diseño e implemento el CRM que tu operación comercial necesita —o integro el que ya tienes— para que cada oportunidad tenga un seguimiento real y medible.',
      includes: [
        'Embudo de ventas alineado a tu proceso comercial real',
        'Seguimientos, cotizaciones y recordatorios automatizados',
        'Conexión con facturación, inventario y otros sistemas internos',
        'Tableros de conversión y desempeño por vendedor y producto',
      ],
      outcome:
        'Ninguna oportunidad se pierde por falta de seguimiento y tu pronóstico de ventas se vuelve confiable.',
      tags: ['CRM', 'Ventas'],
      interest: SERVICE_INTERESTS.crm,
    },
    {
      id: 'servicio-plataformas',
      index: '04',
      icon: 'layers',
      title: 'Plataformas y portales a medida',
      description:
        'Portales y plataformas web para clientes, proveedores o equipos internos: solicitudes, pedidos, documentos y seguimiento en un solo lugar, disponibles 24/7.',
      includes: [
        'Portal B2B: pedidos, cotizaciones, facturas, aprobaciones y soporte',
        'Portal B2C: autoservicio, seguimiento de solicitudes y atención',
        'Control de accesos por rol y protección de datos sensibles',
        'Diseño pensado para que clientes y equipos realmente lo usen',
      ],
      outcome:
        'Menos llamadas y correos, mayor retención y una experiencia que diferencia a tu empresa.',
      tags: ['B2B', 'B2C', 'Plataformas web'],
      interest: SERVICE_INTERESTS.platform,
    },
    {
      id: 'servicio-integraciones',
      index: '05',
      icon: 'nodes',
      title: 'Integración de sistemas y datos',
      description:
        'Hago que tus aplicaciones, CRM, sistemas de facturación, bases de datos y servicios en la nube trabajen como un solo sistema, con información consistente y disponible.',
      includes: [
        'Conexión segura entre sistemas nuevos y heredados',
        'Consolidación y depuración de datos para reportes confiables',
        'Automatización de cargas, cierres y sincronizaciones',
        'Monitoreo, alertas y recuperación ante errores',
      ],
      outcome: 'Un solo dato de verdad, cierres más rápidos y cero doble digitación.',
      tags: ['Integraciones', 'Datos'],
      interest: SERVICE_INTERESTS.integration,
    },
    {
      id: 'servicio-consultoria',
      index: '06',
      icon: 'shield',
      title: 'Consultoría, arquitectura y acompañamiento',
      description:
        'Acompaño a empresas y equipos técnicos que necesitan ordenar su tecnología, reducir riesgos o acelerar su capacidad de entrega.',
      includes: [
        'Diagnóstico técnico y mapa de oportunidades priorizado',
        'Diseño de arquitectura, seguridad y estrategia de nube',
        'Acompañamiento a equipos y proveedores en migraciones críticas',
        'Documentación, buenas prácticas y transferencia de conocimiento',
      ],
      outcome:
        'Decisiones técnicas alineadas al negocio, menor riesgo y un equipo interno más fuerte.',
      tags: ['Consultoría', 'Arquitectura'],
      interest: SERVICE_INTERESTS.consulting,
    },
  ];

  readonly processSteps: ProcessStep[] = [
    {
      index: '01',
      title: 'Diagnóstico',
      description:
        'Conversamos sobre tus procesos, sistemas y objetivos. Identificamos dónde se pierde tiempo, dinero y oportunidades, y priorizamos.',
      deliverable: 'Mapa de oportunidades priorizado',
    },
    {
      index: '02',
      title: 'Diseño de la solución',
      description:
        'Definimos alcance, arquitectura y criterios de éxito. Proponemos un piloto que demuestre valor rápido y de forma medible.',
      deliverable: 'Propuesta técnica y plan por etapas',
    },
    {
      index: '03',
      title: 'Implementación',
      description:
        'Construimos e integramos por entregas cortas y verificables. Pruebas con usuarios, seguridad y capacitación desde el primer día.',
      deliverable: 'Solución en producción y documentada',
    },
    {
      index: '04',
      title: 'Acompañamiento',
      description:
        'Medimos resultados, ajustamos lo necesario y preparamos a tu equipo para operar y evolucionar la solución con autonomía.',
      deliverable: 'Transferencia de conocimiento y soporte',
    },
  ];

  readonly packages: Package[] = [
    {
      index: '01',
      ref: 'Explorar',
      title: 'Diagnóstico y hoja de ruta',
      forWho: 'Para empresas que necesitan claridad antes de invertir.',
      includes: [
        'Sesiones de trabajo con líderes y equipos clave',
        'Mapa de procesos y oportunidades de automatización',
        'Priorización por impacto, esfuerzo y retorno',
        'Propuesta de solución con alcance y siguientes pasos',
      ],
      ideal: 'Tienes muchas ideas o cuellos de botella, pero aún no sabes por dónde empezar.',
      cta: 'Solicitar diagnóstico',
      featured: false,
    },
    {
      index: '02',
      ref: 'Ejecutar',
      title: 'Implementación a medida',
      forWho: 'Para empresas con un proceso priorizado y urgencia de resultados.',
      includes: [
        'Diseño y construcción de la solución',
        'Integración con tus sistemas actuales',
        'Pruebas con usuarios y puesta en producción',
        'Capacitación y documentación para tu equipo',
      ],
      ideal: 'Ya identificaste el problema y necesitas una solución funcionando bien y a tiempo.',
      cta: 'Hablar de mi proyecto',
      featured: true,
    },
    {
      index: '03',
      ref: 'Evolucionar',
      title: 'Acompañamiento y evolución',
      forWho: 'Para empresas que quieren un aliado técnico continuo.',
      includes: [
        'Soporte y mantenimiento evolutivo',
        'Nuevas automatizaciones y mejoras por etapas',
        'Monitoreo, seguridad y optimización continua',
        'Asesoría técnica para tu equipo o proveedores',
      ],
      ideal: 'Ya tienes una solución en marcha y quieres que siga mejorando, segura y estable.',
      cta: 'Explorar acompañamiento',
      featured: false,
    },
  ];

  readonly experience: ExperienceItem[] = [
    {
      index: '01',
      icon: 'shield',
      sector: 'Banca y servicios financieros',
      tags: ['Migración crítica', 'Seguridad', 'Continuidad'],
      description:
        'Lideré la migración de sistemas bancarios monolíticos hacia una arquitectura moderna, con estrictos controles de seguridad, auditoría y cumplimiento normativo. Resultado: cero incidentes críticos en producción durante la migración.',
    },
    {
      index: '02',
      icon: 'layers',
      sector: 'Seguros',
      tags: ['Modernización', 'Integración', 'Cumplimiento'],
      description:
        'Modernicé una plataforma multi-compañía del sector asegurador, conectando sistemas heredados mediante una capa de integración segura y documentación de arquitectura lista para auditoría.',
    },
    {
      index: '03',
      icon: 'file',
      sector: 'Gestión documental',
      tags: ['IA aplicada', 'Automatización', 'Documentos'],
      description:
        'Evolucioné una plataforma de gestión documental e implementé búsqueda inteligente sobre documentos y automatización de procesos críticos, reduciendo la intervención manual en un 70%.',
    },
    {
      index: '04',
      icon: 'code',
      sector: 'Múltiples industrias',
      tags: ['Desarrollo a medida', 'End-to-end'],
      description:
        'Desarrollé soluciones web completas para distintas industrias, desde el levantamiento de requisitos hasta el despliegue y soporte en producción, con foco en seguridad y adopción.',
    },
  ];

  readonly cases: CaseStudy[] = [
    {
      index: '01',
      sector: 'Banca',
      title: 'Migración crítica sin detener la operación',
      challenge:
        'Sistemas bancarios monolíticos que frenaban la evolución, con altos requisitos de seguridad, auditoría y continuidad.',
      solution:
        'Migración por etapas a una arquitectura moderna, con controles de seguridad, trazabilidad y acompañamiento al equipo.',
      result: 'Cero incidentes críticos en producción durante toda la migración.',
    },
    {
      index: '02',
      sector: 'Gestión documental',
      title: 'Respuestas en segundos sobre miles de documentos',
      challenge:
        'Información dispersa en documentos que el equipo tardaba demasiado en consultar y procesar.',
      solution:
        'Búsqueda inteligente con IA sobre los documentos de la empresa y automatización de procesos críticos.',
      result: 'Reducción del 70% en la intervención manual de los procesos automatizados.',
    },
    {
      index: '03',
      sector: 'Seguros',
      title: 'Modernizar sin romper lo que ya funcionaba',
      challenge:
        'Plataforma heredada difícil de integrar con otros sistemas y de documentar para auditoría.',
      solution:
        'Arquitectura híbrida con integración segura, controles de acceso y documentación técnica desde el diseño.',
      result: 'Mayor estabilidad operativa y documentación lista para auditoría.',
    },
  ];

  readonly principles: Principle[] = [
    {
      icon: 'shield',
      title: 'Seguridad y confidencialidad desde el diseño',
      description: 'Controles de acceso, cifrado y trazabilidad para información sensible.',
    },
    {
      icon: 'target',
      title: 'Foco en impacto de negocio',
      description: 'Cada iniciativa se mide con indicadores claros, no con entregables sueltos.',
    },
    {
      icon: 'users',
      title: 'Tu equipo no queda dependiendo de mí',
      description: 'Documentación, capacitación y transferencia de conocimiento en cada entrega.',
    },
    {
      icon: 'message',
      title: 'Comunicación clara, sin jerga',
      description: 'Traduzco lo técnico en decisiones que cualquier líder puede evaluar.',
    },
  ];

  readonly aboutHighlights: AboutHighlight[] = [
    {
      index: 'A',
      title: 'Estrategia y ejecución en la misma persona',
      description:
        'Diseño la solución y también la implemento. Sin brechas entre la propuesta y el resultado.',
    },
    {
      index: 'B',
      title: 'Experiencia en entornos regulados',
      description:
        'Banca, seguros y gestión documental: entiendo auditoría, continuidad y manejo de datos sensibles.',
    },
    {
      index: 'C',
      title: 'IA con criterio de negocio',
      description:
        'Primero el problema y el retorno; después la tecnología. Si la IA no aporta, lo digo con claridad.',
    },
    {
      index: 'D',
      title: 'Liderazgo y transferencia',
      description:
        'He liderado equipos y migraciones críticas, y dejo a tu equipo capacitado para operar la solución.',
    },
  ];

  readonly education: EducationItem[] = [
    {
      title: 'Diseño y Desarrollo de Software',
      institution: 'SENA',
      period: '2019 – 2020',
    },
    {
      title: 'Matemática Computacional',
      institution: 'UNIR · en curso',
      period: '2026 – 2030 (previsto)',
    },
    {
      title: 'Certificación en Python',
      institution: 'Cymetria',
      period: '2023',
    },
  ];

  readonly stack: StackGroup[] = [
    {
      label: 'IA aplicada',
      items: 'RAG, agentes con LLM, LangChain, LangGraph, n8n, búsqueda semántica, Qdrant.',
    },
    {
      label: 'Desarrollo',
      items: 'Python (Django, FastAPI), TypeScript, Angular, React, Vue, .NET, Node.js.',
    },
    {
      label: 'Datos e integración',
      items: 'PostgreSQL, SQL Server, Oracle, MongoDB, APIs REST, ETL con Airflow.',
    },
    {
      label: 'Cloud y DevOps',
      items: 'Google Cloud, AWS, Azure, Docker, Kubernetes, CI/CD, seguridad (RBAC, TLS).',
    },
  ];

  requestService(interest: string, event: Event): void {
    event.preventDefault();
    this.contactIntent.service.set(interest);
    const target = document.getElementById('contacto');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.location.hash !== '#contacto') {
      window.history.replaceState(null, '', '#contacto');
    }
  }
}
