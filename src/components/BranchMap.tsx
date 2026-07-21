import { createEffect, createSignal, onCleanup, onMount, type JSX } from 'solid-js';
import type { Branch, Language } from '../types/domain';

declare global {
  interface Window {
    DG?: {
      then: (callback: () => void) => void;
      map: (id: string, options: { center: [number, number]; zoom: number }) => MapInstance;
      marker: (position: [number, number]) => MarkerInstance;
    };
  }
}

interface MapInstance {
  setView(position: [number, number], zoom: number): void;
  remove(): void;
}
interface MarkerInstance {
  addTo(map: MapInstance): MarkerInstance;
  bindPopup(text: string): MarkerInstance;
  openPopup(): MarkerInstance;
  setLatLng(position: [number, number]): MarkerInstance;
}

interface BranchMapProps {
  readonly branch: Branch;
  readonly language: Language;
  readonly fallback: string;
}

export const BranchMap = (props: BranchMapProps): JSX.Element => {
  let map: MapInstance | undefined;
  let marker: MarkerInstance | undefined;
  let container!: HTMLDivElement;
  const [ready, setReady] = createSignal(false);

  onMount(() => {
    const start = (): void => {
      window.DG?.then(() => {
        if (!window.DG) return;
        const position: [number, number] = [props.branch.lat, props.branch.lng];
        map = window.DG.map(container.id, { center: position, zoom: 17 });
        marker = window.DG.marker(position).addTo(map).bindPopup(props.branch.name[props.language]).openPopup();
        // Flip the reactive flag so `update` re-runs and syncs to whatever
        // branch is active by the time the async 2GIS script finishes loading.
        setReady(true);
      });
    };

    if (window.DG) {
      start();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://maps.api.2gis.ru/2.0/loader.js';
    script.async = true;
    script.onload = start;
    script.onerror = () => { container.textContent = props.fallback; };
    document.head.append(script);
  });

  // Tracks `ready()`, `props.branch` and `props.language`, so it fires both when
  // the map first becomes ready and on every subsequent branch/language change.
  createEffect(() => {
    if (!ready() || !map || !marker) return;
    const position: [number, number] = [props.branch.lat, props.branch.lng];
    map.setView(position, 17);
    marker.setLatLng(position).bindPopup(props.branch.name[props.language]).openPopup();
  });

  onCleanup(() => map?.remove());

  return <div id="burger-point-map" ref={container} class="h-[420px] w-full bg-[var(--surface)]" />;
};
