import { For, type JSX } from 'solid-js';
import { FiShoppingBag, FiStar } from 'solid-icons/fi';
import { FaBrandsYandex } from 'solid-icons/fa';
import { SiGlovo } from 'solid-icons/si';
import type { Translation } from '../types/domain';
import { BurgerIllustration } from './BurgerIllustration';
import { Container, Eyebrow } from './ui';

interface HeroProps {
  readonly copy: Translation;
  readonly onYandexClick: () => void;
}

const buttonBase = 'inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] px-6 py-3.5 text-[15px] font-bold transition hover:-translate-y-0.5 active:scale-95';

export const Hero = (props: HeroProps): JSX.Element => (
  <section id="top" class="pb-0 pt-10 md:py-12">
    <Container>
      <div class="grid items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <Eyebrow>{props.copy.hero.eyebrow}</Eyebrow>
          <h1 class="mb-5 font-display text-[clamp(40px,6vw,74px)] uppercase leading-[1.05] tracking-[0.5px]">
            {props.copy.hero.titleBefore}{' '}
            <span class="text-[var(--accent)]">{props.copy.hero.titleAccent}</span>{' '}
            {props.copy.hero.titleAfter}
          </h1>
          <p class="mb-8 max-w-[480px] text-lg leading-relaxed text-[var(--muted)]">{props.copy.hero.lead}</p>

          <div class="mb-9 flex flex-wrap gap-3.5">
            <a target="_blank" rel="noreferrer" href="https://glovo.go.link/open?link_type=store&store_id=581774&adjust_t=s321jkn" class={`${buttonBase} border-transparent bg-[#2ac759] text-[#0a0b08] hover:bg-[#22b34c]`}><SiGlovo size={17} />{props.copy.cta.glovo}</a>
            <button type="button" class={`${buttonBase} border-transparent bg-[#ffd400] text-[#0a0b08] hover:bg-[#e6c400]`} onClick={props.onYandexClick}><FaBrandsYandex size={16} />{props.copy.cta.yandex}</button>
            <a target="_blank" rel="noreferrer" href="https://wolt.com/ru/kaz/almaty/restaurant/burgerpoint-1" class={`${buttonBase} border-transparent bg-[#4de0ff] text-[#0a0b08] hover:bg-[#3ac8e0]`}><FiShoppingBag size={16} />{props.copy.cta.wolt}</a>
            <a target="_blank" rel="noreferrer" href="https://docs.google.com/forms/d/e/1FAIpQLSeH5iXeWvQ3XHcAwdjzDX3gblfD9ibWUWJI_TfsR_Q6CyFb_Q/viewform?usp=publish-editor" class={`${buttonBase} border-[var(--accent)] bg-transparent text-[var(--accent)] hover:bg-[rgb(24_150_68_/_8%)]`}><FiStar size={16} />{props.copy.cta.review}</a>
          </div>

          <div class="flex gap-5 sm:gap-8">
            <For each={props.copy.hero.stats}>{(stat) => (
              <div class="font-mono">
                <b class="block text-[26px] text-[var(--accent)]">{stat.value}</b>
                <span class="text-xs uppercase tracking-wider text-[var(--muted)]">{stat.label}</span>
              </div>
            )}</For>
          </div>
        </div>

        <BurgerIllustration price={props.copy.hero.price} />
      </div>
    </Container>
  </section>
);
