export const Container = (props) => (<div class="mx-auto w-full max-w-[1180px] px-6">{props.children}</div>);
export const Eyebrow = (props) => (<div class="mb-3.5 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-[2px] text-[var(--accent)] before:block before:h-0.5 before:w-6 before:bg-[var(--accent)]">
    {props.children}
  </div>);
export const SectionTitle = (props) => (<h2 class="mb-9 font-display text-[clamp(30px,4vw,44px)] uppercase leading-[1.05] tracking-[0.5px]">
    {props.children}
  </h2>);
