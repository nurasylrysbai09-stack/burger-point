import { createSignal, onMount, type JSX } from 'solid-js';

export const BurgerIllustration = (props: { readonly price: string }): JSX.Element => {
  const [visible, setVisible] = createSignal(false);
  onMount(() => requestAnimationFrame(() => setVisible(true)));

  const layer = 'w-full rounded-[50%/40%] opacity-0 translate-y-10 scale-90 transition-all duration-700 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]';
  const shown = () => visible() ? '!translate-y-0 !scale-100 !opacity-100' : '';

  return (
    <div class="relative hidden h-[460px] items-center justify-center md:flex">
      <div class="relative w-[340px]">
        <div class={`${layer} ${shown()} relative z-[7] mb-[-18px] h-[90px] bg-gradient-to-b from-[#e8c56d] to-[#c99a3d] [transition-delay:50ms]`} />
        <div class={`${layer} ${shown()} relative z-[6] mb-[-14px] h-[34px] rounded-[50%/60%_60%_10%_10%] bg-[var(--accent)] [transition-delay:150ms]`} />
        <div class={`${layer} ${shown()} relative z-[5] mb-[-10px] h-[26px] bg-[#ffcb3d] [clip-path:polygon(0_0,100%_0,96%_100%,4%_100%)] [transition-delay:250ms]`} />
        <div class={`${layer} ${shown()} relative z-[4] mb-[-14px] h-[46px] bg-[#5a3a26] [transition-delay:350ms]`} />
        <div class={`${layer} ${shown()} relative z-[3] mb-[-10px] h-[22px] rounded-[50%/60%_60%_20%_20%] bg-[#e0503a] [transition-delay:450ms]`} />
        <div class={`${layer} ${shown()} relative z-[2] h-16 rounded-[20%_20%_50%_50%/20%_20%_60%_60%] bg-gradient-to-b from-[#dcb15f] to-[#b8873a] [transition-delay:550ms]`} />

        <div class="absolute -right-12 top-2.5 rotate-6 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-[13px] lg:-right-24">
          No. 01
          <b class="block text-lg text-[var(--accent)]">{props.price}</b>
        </div>
      </div>
    </div>
  );
};
