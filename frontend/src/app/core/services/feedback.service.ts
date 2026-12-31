import { Injectable, signal } from '@angular/core';
import { CONTACT_EMAIL } from '../data/portfolio.data';
import { FeedbackSubmission } from '../models/portfolio.models';

/**
 * Static feedback handler for Phase 1.
 * Phase 2 (Java / Spring Boot): replace submit() with HttpClient.post('/api/feedback', payload).
 */
@Injectable({ providedIn: 'root' })
export class FeedbackService {
  readonly lastSubmission = signal<FeedbackSubmission | null>(null);

  submit(name: string, email: string, message: string): FeedbackSubmission {
    const submission: FeedbackSubmission = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };
    this.lastSubmission.set(submission);
    return submission;
  }

  buildMailtoUrl(submission: FeedbackSubmission): string {
    const subject = encodeURIComponent(`[Portfólio] Feedback de ${submission.name}`);
    const body = encodeURIComponent(
      `Nome: ${submission.name}\nE-mail: ${submission.email}\n\nMensagem:\n${submission.message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  reset(): void {
    this.lastSubmission.set(null);
  }
}
