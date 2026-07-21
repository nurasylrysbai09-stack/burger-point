import { createSignal, For, type JSX } from 'solid-js';
import { FiArrowUpRight, FiClock, FiMapPin, FiPhone } from 'solid-icons/fi';
import { branches } from '../data/branches';
import type { Language, Translation } from '../types/domain';
import { BranchMap } from './BranchMap';
import { Container, Eyebrow, SectionTitle } from './ui';

export const BranchesSection = (props: { readonly copy: Translation; readonly language: Language }): JSX.Element => {
  const [activeIndex, setActiveIndex] = createSignal(1);
  const activeBranch = () => branches[activeIndex()] ?? branches[0];

  return (
    <section id="branches" class="py-12 md:py-16">
      <Container>
        <Eyebrow>{props.copy.branches.eyebrow}</Eyebrow>
        <SectionTitle>{props.copy.branches.title}</SectionTitle>

        <div class="grid items-center gap-7 md:grid-cols-2">
          <div class="overflow-hidden rounded-[18px] border border-[var(--line)] bg-[var(--surface)]">
            <a target="_blank" rel="noreferrer" href={activeBranch().link} class="flex items-center justify-center gap-1.5 bg-[var(--surface-2)] p-2.5 text-center font-mono text-xs text-[var(--accent)] transition hover:brightness-110">
              {props.copy.branches.openIn2gis}
              <FiArrowUpRight size={14} />
            </a>
            <BranchMap branch={activeBranch()} language={props.language} fallback={props.copy.branches.mapUnavailable} />
          </div>

          <div class="flex flex-col gap-3.5">
            <For each={branches}>{(branch, index) => (
              <button
                type="button"
                class="rounded-[14px] border bg-[var(--surface)] px-5 py-[18px] text-left transition"
                classList={{
                  'border-[var(--accent)]': activeIndex() === index(),
                  'border-[var(--line)] hover:border-[var(--accent)]': activeIndex() !== index(),
                }}
                onClick={() => setActiveIndex(index())}
              >
                <h3 class="text-base font-extrabold">{branch.name[props.language]}</h3>
                <p class="mt-1.5 flex items-start gap-1.5 text-[13px] text-[var(--muted)]">
                  <FiMapPin size={14} class="mt-0.5 shrink-0 text-[var(--accent)]" />
                  {branch.address[props.language]}
                </p>
                <p class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--accent)]">
                  <span class="flex items-center gap-1.5"><FiClock size={13} />{branch.hours}</span>
                  <span class="flex items-center gap-1.5"><FiPhone size={13} />{branch.phone}</span>
                </p>
              </button>
            )}</For>
          </div>
        </div>
      </Container>
    </section>
  );
};
