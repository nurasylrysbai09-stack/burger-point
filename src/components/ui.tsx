import type { JSX, ParentProps } from 'solid-js';

export const Container = (props: ParentProps): JSX.Element => (
  <div class="mx-auto w-full max-w-[1180px] px-6">{props.children}</div>
);

export const Eyebrow = (props: ParentProps): JSX.Element => (
  <div class="mb-3.5 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-[2px] text-[var(--accent)] before:block before:h-0.5 before:w-6 before:bg-[var(--accent)]">
    {props.children}
  </div>
);

export const SectionTitle = (props: ParentProps): JSX.Element => (
  <h2 class="mb-9 font-display text-[clamp(30px,4vw,44px)] uppercase leading-[1.05] tracking-[0.5px]">
    {props.children}
  </h2>
);
