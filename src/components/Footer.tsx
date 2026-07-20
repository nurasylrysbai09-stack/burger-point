import type { JSX } from 'solid-js';
import type { Translation } from '../types/domain';
import { Container } from './ui';

export const Footer = (props: { readonly copy: Translation }): JSX.Element => (
  <footer class="border-t border-[var(--line)] py-8">
    <Container>
      <div class="text-center font-mono text-[13px] text-[var(--muted)]">© 2026 Burger Point · {props.copy.footer}</div>
    </Container>
  </footer>
);
