import { createEffect, Show, type JSX } from 'solid-js';
import { FiShoppingBag, FiX } from 'solid-icons/fi';
import { SiGlovo } from 'solid-icons/si';
import type { Translation } from '../types/domain';

interface DeliveryModalProps {
  readonly open: boolean;
  readonly copy: Translation;
  readonly onClose: () => void;
}

export const DeliveryModal = (props: DeliveryModalProps): JSX.Element => {
  createEffect(() => {
    document.body.style.overflow = props.open ? 'hidden' : '';
  });

  return (
    <Show when={props.open}>
      <div class="fixed inset-0 z-[999] grid place-items-center bg-[var(--overlay-bg)] p-6" onClick={(event) => event.currentTarget === event.target && props.onClose()}>
        <div role="dialog" aria-modal="true" class="relative w-full max-w-[560px] rounded-[28px] border border-[var(--modal-border)] bg-[var(--modal-bg)] p-8 text-center shadow-[0_30px_90px_var(--modal-shadow)]">
          <button type="button" aria-label={props.copy.modal.close} onClick={props.onClose} class="absolute right-[18px] top-[18px] grid size-9 place-items-center rounded-full border border-[var(--modal-border)] bg-[var(--surface-2)] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"><FiX size={18} /></button>
          <h3 class="mb-[18px] font-display text-3xl uppercase">{props.copy.modal.title}</h3>
          <p class="mb-[26px] leading-7 text-[var(--muted)]">{props.copy.modal.text}</p>
          <div class="flex flex-wrap justify-center gap-3">
            <a target="_blank" rel="noreferrer" href="https://glovo.go.link/open?link_type=store&store_id=581774&adjust_t=s321jkn" class="inline-flex min-w-36 items-center justify-center gap-2 rounded-full bg-[#2ac759] px-6 py-3.5 font-bold text-[#0a0b08]"><SiGlovo size={17} />{props.copy.cta.glovo}</a>
            <a target="_blank" rel="noreferrer" href="https://wolt.com/ru/kaz/almaty/restaurant/burgerpoint-1" class="inline-flex min-w-36 items-center justify-center gap-2 rounded-full bg-[#4de0ff] px-6 py-3.5 font-bold text-[#0a0b08]"><FiShoppingBag size={16} />{props.copy.cta.wolt}</a>
          </div>
        </div>
      </div>
    </Show>
  );
};
