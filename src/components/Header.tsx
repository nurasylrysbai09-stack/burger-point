import { For, Show, type JSX } from 'solid-js';
import { FiMoon, FiSun } from 'solid-icons/fi';
import type { Language, Theme, Translation } from '../types/domain';
import { Container } from './ui';

interface HeaderProps {
  readonly language: Language;
  readonly theme: Theme;
  readonly copy: Translation;
  readonly onLanguageChange: (language: Language) => void;
  readonly onThemeChange: () => void;
}

const languages = ['ru', 'kk', 'en'] as const satisfies readonly Language[];

export const Header = (props: HeaderProps): JSX.Element => (
  <header class="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-xl">
    <Container>
      <div class="flex items-center justify-between gap-4 py-4">
        <a href="#top" class="flex items-center gap-2.5 font-display text-xl uppercase tracking-wide">
          <span>BURGER</span><span class="text-[var(--accent)]">•</span><span>POINT</span>
        </a>

        <nav class="hidden items-center gap-8 text-sm font-semibold md:flex">
          <a class="text-[var(--muted)] transition hover:text-[var(--text)]" href="#social">{props.copy.nav.social}</a>
          <a class="text-[var(--muted)] transition hover:text-[var(--text)]" href="#branches">{props.copy.nav.branches}</a>
        </nav>

        <div class="flex items-center gap-2.5">
          <div class="flex items-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] p-1">
            <For each={languages}>{(language) => (
              <button
                type="button"
                class="rounded-full px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase transition"
                classList={{
                  'bg-[var(--accent)] text-[#0a0b08]': props.language === language,
                  'text-[var(--muted)] hover:text-[var(--text)]': props.language !== language,
                }}
                onClick={() => props.onLanguageChange(language)}
              >
                {language}
              </button>
            )}</For>
          </div>

          <button
            type="button"
            aria-label="Toggle theme"
            class="grid size-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] text-[var(--accent)] transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
            onClick={props.onThemeChange}
          >
            <Show when={props.theme === 'dark'} fallback={<FiMoon size={17} />}>
              <FiSun size={17} />
            </Show>
          </button>
        </div>
      </div>
    </Container>
  </header>
);
