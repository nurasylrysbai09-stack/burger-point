import { createSignal, For, onMount, type JSX } from 'solid-js';

export const BurgerIllustration = (props: { readonly price: string }): JSX.Element => {
  const [visible, setVisible] = createSignal(false);
  onMount(() => requestAnimationFrame(() => setVisible(true)));

  const layer = 'w-full rounded-[50%/40%] opacity-0 translate-y-10 scale-90 transition-all duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]';
  const shown = () => visible() ? '!translate-y-0 !scale-100 !opacity-100' : '';

  // Sesame seeds scattered on the top bun.
  const seeds = [
    { left: '24%', top: '38%', rot: '-24deg' },
    { left: '42%', top: '26%', rot: '14deg' },
    { left: '58%', top: '30%', rot: '-8deg' },
    { left: '72%', top: '44%', rot: '22deg' },
    { left: '34%', top: '54%', rot: '8deg' },
    { left: '64%', top: '56%', rot: '-18deg' },
  ] as const;

  return (
    <div class="relative hidden h-[460px] items-center justify-center md:flex">
      {/* soft accent glow */}
      <div
        aria-hidden="true"
        class={`bp-glow pointer-events-none absolute left-1/2 top-1/2 size-[380px] rounded-full bg-[radial-gradient(circle,var(--accent)_0%,transparent_68%)] opacity-0 blur-2xl transition-opacity duration-1000 ${visible() ? '!opacity-100' : ''}`}
        style={{ animation: visible() ? 'bp-glow 6s ease-in-out infinite 0.6s' : 'none' }}
      />

      <div
        class="bp-float relative w-[340px]"
        style={{ animation: visible() ? 'bp-float 5.5s ease-in-out infinite 0.9s' : 'none' }}
      >
        {/* rising steam */}
        <div aria-hidden="true" class="pointer-events-none absolute -top-8 left-0 right-0 flex justify-center gap-6">
          <For each={[0, 1, 2]}>{(i) => (
            <span
              class="bp-steam block h-8 w-1.5 rounded-full bg-[var(--text)]/25 blur-[2px] opacity-0"
              style={{ animation: visible() ? `bp-steam ${2.6 + i * 0.4}s ease-out infinite ${0.8 + i * 0.5}s` : 'none' }}
            />
          )}</For>
        </div>

        {/* top bun with sesame seeds */}
        <div class={`${layer} ${shown()} relative z-[7] mb-[-18px] h-[92px] rounded-[50%/62%_62%_18%_18%] bg-gradient-to-b from-[#f2cf78] via-[#e3b458] to-[#cf9a3c] shadow-[inset_0_6px_10px_rgb(255_255_255/35%)] [transition-delay:50ms]`}>
          <For each={seeds}>{(seed) => (
            <span
              class="absolute h-1.5 w-[7px] rounded-full bg-[#fff6e2]/90 shadow-[0_1px_1px_rgb(120_80_20/35%)]"
              style={{ left: seed.left, top: seed.top, transform: `rotate(${seed.rot})` }}
            />
          )}</For>
        </div>

        {/* lettuce */}
        <div class={`${layer} ${shown()} relative z-[6] mb-[-14px] h-[36px] rounded-[50%/60%_60%_10%_10%] bg-gradient-to-b from-[#7ed957] to-[#4caf38] [transition-delay:150ms]`} />

        {/* cheese with drips */}
        <div class={`${layer} ${shown()} relative z-[5] mb-[-10px] h-[26px] bg-gradient-to-b from-[#ffd93d] to-[#f5b301] [clip-path:polygon(0_0,100%_0,96%_100%,72%_60%,50%_100%,28%_58%,4%_100%)] [transition-delay:250ms]`} />

        {/* patty */}
        <div class={`${layer} ${shown()} relative z-[4] mb-[-14px] h-[48px] rounded-[40%/45%] bg-gradient-to-b from-[#6b4429] to-[#43281a] shadow-[inset_0_-4px_8px_rgb(0_0_0/30%)] [transition-delay:350ms]`} />

        {/* tomato */}
        <div class={`${layer} ${shown()} relative z-[3] mb-[-10px] h-[22px] rounded-[50%/60%_60%_20%_20%] bg-gradient-to-b from-[#f0604a] to-[#d0392a] [transition-delay:450ms]`} />

        {/* bottom bun */}
        <div class={`${layer} ${shown()} relative z-[2] h-[64px] rounded-[20%_20%_50%_50%/20%_20%_65%_65%] bg-gradient-to-b from-[#dcb15f] to-[#b17f34] [transition-delay:550ms]`} />

        <div class="absolute -right-12 top-2.5 rotate-6 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-[13px] shadow-[0_10px_30px_rgb(0_0_0/12%)] lg:-right-24">
          No. 01
          <b class="block text-lg text-[var(--accent)]">{props.price}</b>
        </div>
      </div>
    </div>
  );
};
