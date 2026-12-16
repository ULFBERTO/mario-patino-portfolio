import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContactIntentService {
  readonly service = signal('');
}
