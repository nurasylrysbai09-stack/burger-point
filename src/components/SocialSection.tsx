import { For, type JSX } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import type { IconTypes } from 'solid-icons';
import { FiMapPin } from 'solid-icons/fi';
import { SiInstagram, SiTiktok } from 'solid-icons/si';
import type { Translation } from '../types/domain';
import { Container, Eyebrow, SectionTitle } from './ui';

const services: readonly { label: string; href: string; icon: IconTypes }[] = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@burger_point_001?_r=1&_t=ZS-97lRsmXCSzY', icon: SiTiktok },
  { label: 'Instagram', href: 'https://www.instagram.com/burger_point_001?igsh=MW41bTdpMDN5NGxvZg==', icon: SiInstagram },
  { label: '2GIS', href: 'https://2gis.kz/almaty/search/Burger%20Point/firm/70000001114290378/76.819612%2C43.264972?m=76.866096%2C43.240279%2F13.1', icon: FiMapPin },
];

export const SocialSection = (props: { readonly copy: Translation }): JSX.Element => (
  <section id="social" class="py-12 md:py-16">
    <Container>
      <Eyebrow>{props.copy.social.eyebrow}</Eyebrow>
      <SectionTitle>{props.copy.social.title}</SectionTitle>
      <div class="grid gap-5 md:grid-cols-3">
        <For each={services}>{(service) => (
          <a target="_blank" rel="noreferrer" href={service.href} class="group flex items-center gap-3 rounded-full border border-[var(--pill-border)] px-[18px] py-2.5 text-sm font-bold transition hover:-translate-y-0.5 hover:border-[var(--accent)]">
            <span class="grid size-8 place-items-center rounded-full bg-[var(--surface-2)] text-[var(--accent)] transition group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)]">
              <Dynamic component={service.icon} size={16} />
            </span>
            {service.label}
          </a>
        )}</For>
      </div>
    </Container>
  </section>
);
