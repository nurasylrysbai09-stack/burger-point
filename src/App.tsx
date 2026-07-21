import { createEffect, createSignal, onMount, type JSX } from 'solid-js';
import { BranchesSection } from './components/BranchesSection';
import { DeliveryModal } from './components/DeliveryModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SocialSection } from './components/SocialSection';
import { translations } from './i18n/translations';
import { readStorage, writeStorage } from './lib/storage';
import type { Language, Theme } from './types/domain';

const languages = ['ru', 'kk', 'en'] as const satisfies readonly Language[];
const themes = ['light', 'dark'] as const satisfies readonly Theme[];

export default function App(): JSX.Element {
  const [language, setLanguage] = createSignal<Language>(readStorage('bp-lang', 'ru', languages));
  // Start on the light theme by default; if the visitor has not picked a theme
  // yet, follow their device preference on mount (may switch to dark).
  const hasStoredTheme = themes.includes(localStorage.getItem('bp-theme') as Theme);
  const [theme, setTheme] = createSignal<Theme>(readStorage('bp-theme', 'light', themes));
  const [isDeliveryModalOpen, setDeliveryModalOpen] = createSignal(false);

  onMount(() => {
    if (!hasStoredTheme && matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  });

  const copy = () => translations[language()];

  createEffect(() => {
    document.documentElement.lang = language();
    document.title = copy().title;
    writeStorage('bp-lang', language());
  });

  createEffect(() => {
    document.documentElement.dataset.theme = theme();
  });

  // Persist only an explicit choice, so unset visitors keep following their
  // device preference on every visit until they toggle the theme themselves.
  const toggleTheme = (): void => {
    const next: Theme = theme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    writeStorage('bp-theme', next);
  };

  return (
    <>
      <Header language={language()} theme={theme()} copy={copy()} onLanguageChange={setLanguage} onThemeChange={toggleTheme} />
      <main>
        <Hero copy={copy()} onYandexClick={() => setDeliveryModalOpen(true)} />
        <SocialSection copy={copy()} />
        <BranchesSection copy={copy()} language={language()} />
      </main>
      <Footer copy={copy()} />
      <DeliveryModal open={isDeliveryModalOpen()} copy={copy()} onClose={() => setDeliveryModalOpen(false)} />
    </>
  );
}
