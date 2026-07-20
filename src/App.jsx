import { createEffect, createSignal } from 'solid-js';
import { BranchesSection } from './components/BranchesSection';
import { DeliveryModal } from './components/DeliveryModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SocialSection } from './components/SocialSection';
import { translations } from './i18n/translations';
import { readStorage, writeStorage } from './lib/storage';
const languages = ['ru', 'kk', 'en'];
const themes = ['light', 'dark'];
export default function App() {
    const preferredTheme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    const [language, setLanguage] = createSignal(readStorage('bp-lang', 'ru', languages));
    const [theme, setTheme] = createSignal(readStorage('bp-theme', preferredTheme, themes));
    const [isDeliveryModalOpen, setDeliveryModalOpen] = createSignal(false);
    const copy = () => translations[language()];
    createEffect(() => {
        document.documentElement.lang = language();
        document.title = copy().title;
        writeStorage('bp-lang', language());
    });
    createEffect(() => {
        document.documentElement.dataset.theme = theme();
        writeStorage('bp-theme', theme());
    });
    return (<>
      <Header language={language()} theme={theme()} copy={copy()} onLanguageChange={setLanguage} onThemeChange={() => setTheme(theme() === 'dark' ? 'light' : 'dark')}/>
      <main>
        <Hero copy={copy()} onYandexClick={() => setDeliveryModalOpen(true)}/>
        <SocialSection copy={copy()}/>
        <BranchesSection copy={copy()} language={language()}/>
      </main>
      <Footer copy={copy()}/>
      <DeliveryModal open={isDeliveryModalOpen()} copy={copy()} onClose={() => setDeliveryModalOpen(false)}/>
    </>);
}
