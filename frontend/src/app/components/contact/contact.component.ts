import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { TextareaModule } from 'primeng/textarea';
import {
  SOCIAL_LINKS,
  TOP_RESOURCES,
  UI_COPY,
} from '../../core/data/portfolio.data';
import { ScrollRevealDirective } from '../../core/directives/scroll-reveal.directive';
import { FeedbackService } from '../../core/services/feedback.service';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MessageModule,
    TextareaModule,
    ScrollRevealDirective,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly messageService = inject(MessageService);
  protected readonly i18n = inject(I18nService);
  protected readonly feedbackService = inject(FeedbackService);

  protected readonly copy = UI_COPY;
  protected readonly socials = SOCIAL_LINKS;
  protected readonly resources = TOP_RESOURCES;
  protected readonly copied = signal(false);

  protected readonly feedbackForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected onSubmit(): void {
    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    const { name, email, message } = this.feedbackForm.getRawValue();
    this.feedbackService.submit(name, email, message);
    this.feedbackForm.reset();

    this.messageService.add({
      severity: 'success',
      summary: this.i18n.t(this.copy['feedbackSuccessTitle']),
      detail:
        this.i18n.lang() === 'pt'
          ? 'Mensagem preparada com sucesso.'
          : 'Message prepared successfully.',
      life: 3500,
    });
  }

  protected resetFeedback(): void {
    this.feedbackService.reset();
  }

  protected async copyEmail(email: string): Promise<void> {
    if (typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(email);
      this.copied.set(true);
      this.messageService.add({
        severity: 'info',
        summary: this.i18n.t(this.copy['copied']),
        detail: email,
        life: 2500,
      });
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      this.copied.set(false);
    }
  }
}
