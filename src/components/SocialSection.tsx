import { For, type JSX } from 'solid-js';
import type { Translation } from '../types/domain';
import { Container, Eyebrow, SectionTitle } from './ui';

const services = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@burger_point_001?_r=1&_t=ZS-97lRsmXCSzY' },
  { label: 'Instagram', href: 'https://www.instagram.com/burger_point_001?igsh=MW41bTdpMDN5NGxvZg==' },
  { label: '2GIS', href: 'https://2gis.kz/almaty/search/Burger%20Point/firm/70000001114290378/76.819612%2C43.264972?m=76.866096%2C43.240279%2F13.1' },
] as const;

export const SocialSection = (props: { readonly copy: Translation }): JSX.Element => (
  <section id="social" class="py-12 md:py-16">
    <Container>
      <Eyebrow>{props.copy.social.eyebrow}</Eyebrow>
      <SectionTitle>{props.copy.social.title}</SectionTitle>
      <div class="grid gap-5 md:grid-cols-3">
        <For each={services}>{(service) => (
          <a target="_blank" rel="noreferrer" href={service.href} class="flex items-center gap-2 rounded-full border border-[var(--pill-border)] px-[18px] py-2.5 text-sm font-bold transition hover:-translate-y-0.5 hover:border-[var(--pill-border-hover)]">
            <span class="size-2 rounded-full bg-[var(--accent)]" />
            {service.label}
          </a>
        )}</For>
      </div>
    </Container>
  </section>
);
