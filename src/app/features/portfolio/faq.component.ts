import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IconComponent } from '../../shared/components';
import { RevealDirective } from './reveal.directive';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, RevealDirective],
  templateUrl: './faq.component.html',
})
export class FaqComponent {
  readonly openIndex = signal<number | null>(0);

  readonly faqs: FaqItem[] = [
    {
      question: '¿Trabajan con mis sistemas actuales o hay que reemplazarlos?',
      answer:
        'Primero busco aprovechar e integrar lo que ya tienes. Solo recomiendo reemplazar cuando el costo o el riesgo de mantenerlo supera el beneficio. La idea es mejorar tu operación sin detenerla.',
    },
    {
      question: '¿Cómo protegen la información de la empresa?',
      answer:
        'Aplico controles de acceso por rol, cifrado, trazabilidad y mínimo privilegio. Los asistentes de IA se alimentan únicamente de las fuentes aprobadas y respetan los permisos de cada usuario. Puedo trabajar bajo acuerdos de confidencialidad.',
    },
    {
      question: '¿La IA puede inventar respuestas o tomar decisiones por su cuenta?',
      answer:
        'No en una solución bien diseñada. Las respuestas se fundamentan en tus documentos, con validaciones y supervisión humana en los puntos críticos. La IA propone y acelera; las decisiones importantes siguen bajo control de tu equipo.',
    },
    {
      question: '¿Cuánto tiempo toma ver resultados?',
      answer:
        'Depende del alcance, pero siempre trabajo por etapas. Priorizamos un primer entregable medible que demuestre valor y luego expandimos. En el diagnóstico acordamos qué indicador mejorar y cómo lo vamos a medir.',
    },
    {
      question: '¿Trabajan con empresas fuera de Colombia?',
      answer:
        'Sí. Trabajo desde Bogotá (GMT-5) de forma remota con empresas de cualquier lugar, con reuniones y comunicación en español.',
    },
    {
      question: '¿Qué pasa cuando termina el proyecto?',
      answer:
        'Tu equipo recibe documentación y capacitación para operar la solución con autonomía. Si lo necesitas, continúo con un acompañamiento para mejoras, soporte y nuevas automatizaciones.',
    },
  ];

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
