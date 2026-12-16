export const SITE = {
  brand: 'Mario Patiño',
  fullName: 'Mario Alejandro Patiño Ortiz',
  initials: 'MP',
  role: 'Automatización e IA aplicada',
  email: 'mariopatino1301@outlook.com',
  phoneDisplay: '+57 310 289 4029',
  phoneRaw: '+573102894029',
  whatsappUrl: 'https://wa.me/573102894029',
  linkedinUrl:
    'https://www.linkedin.com/in/mario-alejandro-pati%C3%B1o-ortiz-68658a187',
  location: 'Bogotá, Colombia',
  timezone: 'GMT-5',
  year: 2026,
} as const;

export const SERVICE_INTERESTS = {
  automation: 'Automatización de procesos',
  ai: 'Implementación de IA aplicada',
  crm: 'CRM y gestión comercial',
  platform: 'Plataforma o portal a medida (B2B / B2C)',
  integration: 'Integración de sistemas y datos',
  consulting: 'Consultoría y acompañamiento técnico',
  unsure: 'Todavía no lo tengo claro',
} as const;

export type ServiceInterest = (typeof SERVICE_INTERESTS)[keyof typeof SERVICE_INTERESTS];

export const SERVICE_INTEREST_OPTIONS: ServiceInterest[] = Object.values(SERVICE_INTERESTS);
