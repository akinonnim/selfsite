import { Component, ElementRef, ViewChild, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import {
  CONTACT_EMAIL,
  CV_FILE_PATH,
  EXPERIENCES,
  PROJECTS,
  TECH_TABS,
} from '../../core/data/portfolio.data';
import { I18nService } from '../../core/services/i18n.service';
import { ThemeService } from '../../core/services/theme.service';

interface TerminalLine {
  id: number;
  kind: 'command' | 'output' | 'accent';
  text: string;
}

@Component({
  selector: 'app-terminal-modal',
  standalone: true,
  imports: [DialogModule, FormsModule],
  templateUrl: './terminal-modal.component.html',
  styleUrl: './terminal-modal.component.css',
})
export class TerminalModalComponent {
  private readonly i18n = inject(I18nService);
  private readonly themeService = inject(ThemeService);

  readonly visible = input<boolean>(false);
  readonly visibleChange = output<boolean>();

  @ViewChild('termInput') private termInput?: ElementRef<HTMLInputElement>;
  @ViewChild('termScroll') private termScroll?: ElementRef<HTMLDivElement>;

  protected commandInput = '';
  protected readonly quickCommands = [
    'help',
    'whoami',
    'skills',
    'projects',
    'experience',
    'contact',
    'clear',
  ];

  private lineSeq = 1;
  protected readonly history = signal<TerminalLine[]>([
    {
      id: 0,
      kind: 'accent',
      text: 'AKIN.DEV Interactive Shell v2.1 — digite "help" ou clique em um comando abaixo.',
    },
  ]);

  protected onShow(): void {
    setTimeout(() => this.termInput?.nativeElement.focus(), 80);
  }

  protected onVisibleChange(val: boolean): void {
    this.visibleChange.emit(val);
  }

  protected runQuick(cmd: string): void {
    this.commandInput = cmd;
    this.execute();
  }

  protected execute(): void {
    const raw = this.commandInput.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    this.appendLine('command', `akin@portfolio:~$ ${raw}`);
    this.commandInput = '';

    switch (cmd) {
      case 'help':
        this.appendLine(
          'output',
          [
            'Comandos disponíveis:',
            '  whoami      — resumo sobre Wesley Oliveira',
            '  skills      — stack técnica principal',
            '  experience  — trajetória profissional',
            '  projects    — projetos em destaque',
            '  contact     — canais de contato',
            '  cv          — abrir currículo em PDF',
            '  theme       — alternar modo claro/escuro',
            '  lang        — alternar PT / EN',
            '  clear       — limpar terminal',
          ].join('\n')
        );
        break;

      case 'whoami':
      case 'about':
        this.appendLine(
          'output',
          'Wesley Alves Oliveira (Akin Dev)\nDesenvolvedor Full Stack | Java 21 | Spring Boot 3 | Angular 20 | TypeScript\nSão Paulo/SP — Tecnólogo em ADS (Fatec Zona Sul) • Educador bilíngue voluntário\nIdiomas: Português (Nativo), Inglês (Profissional Completo), Espanhol (Intermediário).'
        );
        break;

      case 'skills': {
        const lines = TECH_TABS.map(
          (t) => `  [${t.label}] ${t.items.map((i) => i.name).join(', ')}`
        );
        this.appendLine('output', lines.join('\n'));
        break;
      }

      case 'experience': {
        const lines = EXPERIENCES.map(
          (e) => `  • ${e.company} — ${this.i18n.t(e.role)} (${this.i18n.t(e.period)})`
        );
        this.appendLine('output', lines.join('\n'));
        break;
      }

      case 'projects': {
        const lines = PROJECTS.map(
          (p) => `  • ${this.i18n.t(p.title)} [${p.stack.join(', ')}]\n    ${p.repoUrl}`
        );
        this.appendLine('output', lines.join('\n'));
        break;
      }

      case 'contact':
        this.appendLine(
          'output',
          `  LinkedIn : https://www.linkedin.com/in/wesley-g-oliveira/\n  GitHub   : https://github.com/akinonnim\n  E-mail   : ${CONTACT_EMAIL}`
        );
        break;

      case 'cv':
        if (typeof window !== 'undefined') {
          window.open(CV_FILE_PATH, '_blank', 'noopener,noreferrer');
        }
        this.appendLine('accent', 'Abrindo Curriculo_Wesley_Oliveira.pdf em nova aba...');
        break;

      case 'theme':
        this.themeService.toggle();
        this.appendLine('accent', `Tema alterado para: ${this.themeService.theme()}`);
        break;

      case 'lang':
        this.i18n.toggle();
        this.appendLine('accent', `Idioma alterado para: ${this.i18n.lang().toUpperCase()}`);
        break;

      case 'clear':
        this.history.set([]);
        break;

      default:
        this.appendLine(
          'output',
          `Comando não reconhecido: "${raw}". Digite "help" para ver as opções.`
        );
    }

    setTimeout(() => {
      const container = this.termScroll?.nativeElement;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
      this.termInput?.nativeElement.focus();
    }, 20);
  }

  private appendLine(kind: TerminalLine['kind'], text: string): void {
    this.history.update((items) => [
      ...items,
      { id: this.lineSeq++, kind, text },
    ]);
  }
}
