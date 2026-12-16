import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE, SERVICE_INTEREST_OPTIONS } from '../../core/config/site';
import { ContactIntentService } from '../../core/services/contact-intent.service';
import { copyText } from '../../core/utils/clipboard';
import { IconComponent } from '../../shared/components';
import { RevealDirective } from './reveal.directive';

type ContactStatus =
  | ''
  | 'validation'
  | 'whatsapp'
  | 'email'
  | 'copied'
  | 'copy-error';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IconComponent, RevealDirective],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly site = SITE;
  readonly serviceOptions = SERVICE_INTEREST_OPTIONS;
  readonly intent = inject(ContactIntentService);

  readonly name = signal('');
  readonly company = signal('');
  readonly email = signal('');
  readonly message = signal('');
  readonly touched = signal(false);
  readonly status = signal<ContactStatus>('');

  private readonly emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  readonly nameError = computed(() => this.touched() && this.name().trim().length < 2);
  readonly emailError = computed(
    () => this.touched() && !this.emailPattern.test(this.email().trim()),
  );
  readonly messageError = computed(() => this.touched() && this.message().trim().length < 10);

  readonly isValid = computed(
    () =>
      this.name().trim().length >= 2 &&
      this.emailPattern.test(this.email().trim()) &&
      this.message().trim().length >= 10,
  );

  sendWhatsApp(): void {
    if (!this.validate()) return;
    const url = `${this.site.whatsappUrl}?text=${encodeURIComponent(this.buildMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    this.flash('whatsapp');
  }

  sendEmail(): void {
    if (!this.validate()) return;
    const service = this.intent.service();
    const subject = `Consulta desde el portafolio${service ? ` — ${service}` : ''}`;
    const body = this.buildMessage();
    window.location.href = `mailto:${this.site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.flash('email');
  }

  async copyMessage(): Promise<void> {
    if (!this.validate()) return;
    const copied = await copyText(this.buildMessage());
    this.flash(copied ? 'copied' : 'copy-error');
  }

  private validate(): boolean {
    this.touched.set(true);
    if (this.isValid()) {
      this.status.set('');
      return true;
    }
    this.flash('validation');
    return false;
  }

  private buildMessage(): string {
    const name = this.name().trim();
    const company = this.company().trim().replace(/\.+$/, '');
    const service = this.intent.service();

    const lines: string[] = [
      `Hola Mario, soy ${name}${company ? ` de ${company}` : ''}.`,
    ];
    if (service) {
      lines.push(`Me interesa: ${service}.`);
    }
    lines.push('', this.message().trim(), '', `Mi correo: ${this.email().trim()}`);
    return lines.join('\n');
  }

  private flash(next: ContactStatus): void {
    this.status.set(next);
    window.setTimeout(() => {
      if (this.status() === next) this.status.set('');
    }, 6000);
  }
}
