import type { JSX } from 'solid-js';
import { FiMapPin } from 'solid-icons/fi';
import type { Translation } from '../types/domain';
import { Container } from './ui';

export const Footer = (props: { readonly copy: Translation }): JSX.Element => (
  <footer class="border-t border-[var(--line)] py-8">
    <Container>
      <div class="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center font-mono text-[13px] text-[var(--muted)]">
        <span>© 2026 Burger Point</span>
        <span class="text-[var(--accent)]">·</span>
        <span class="inline-flex items-center gap-1.5"><FiMapPin size={13} class="text-[var(--accent)]" />{props.copy.footer}</span>
      </div>
    </Container>
  </footer>
);
