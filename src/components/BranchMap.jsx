import { createEffect, onCleanup, onMount } from 'solid-js';
export const BranchMap = (props) => {
    let map;
    let marker;
    let container;
    const update = () => {
        if (!map || !marker)
            return;
        const position = [props.branch.lat, props.branch.lng];
        map.setView(position, 17);
        marker.setLatLng(position).bindPopup(props.branch.name[props.language]).openPopup();
    };
    onMount(() => {
        const start = () => {
            window.DG?.then(() => {
                if (!window.DG)
                    return;
                const position = [props.branch.lat, props.branch.lng];
                map = window.DG.map(container.id, { center: position, zoom: 17 });
                marker = window.DG.marker(position).addTo(map).bindPopup(props.branch.name[props.language]).openPopup();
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
    createEffect(update);
    onCleanup(() => map?.remove());
    return <div id="burger-point-map" ref={container} class="h-[420px] w-full bg-[var(--surface)]"/>;
};
