import { useEffect, useRef, useState } from 'react';

const TABS = ['Innovation', 'Technology', 'Experience'] as const;
type Tab = (typeof TABS)[number];

type Props = { images: Record<Tab, string> };

export default function LimitlessTabs({ images }: Props) {
  const [active, setActive] = useState<Tab>('Innovation');
  const [paused, setPaused] = useState(false);

  // Rotación automática cada 3s; se reinicia al cambiar de tab (incluye clicks)
  // y se pausa mientras el mouse está encima del carrusel.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((current) => TABS[(TABS.indexOf(current) + 1) % TABS.length]);
    }, 3000);
    return () => clearInterval(id);
  }, [active, paused]);

  // Foto anterior: se dibuja debajo para hacer un crossfade suave sin flash del fondo.
  const prevRef = useRef<Tab>(active);
  useEffect(() => {
    prevRef.current = active;
  }, [active]);

  const pause = () => setPaused(true);
  const resume = () => setPaused(false);

  return (
    <>
      <div
        className="flex flex-col gap-5 pt-1.5 text-sm"
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {TABS.map((tab) => (
          <span
            key={tab}
            onClick={() => setActive(tab)}
            className={`cursor-pointer transition-colors duration-200 ${
              active === tab ? 'font-semibold text-cream-2' : 'font-normal text-muted-6'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      <div
        className="relative h-[300px] overflow-hidden rounded-lg bg-charcoal"
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {/* Capa inferior: foto anterior, estática, para el crossfade */}
        <img
          src={images[prevRef.current]}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Capa superior: foto nueva que aparece con un fundido suave */}
        <img
          key={active}
          src={images[active]}
          alt={`${active} preview`}
          className="absolute inset-0 h-full w-full object-cover animate-[fadein_.8s_ease-in-out]"
        />
      </div>
    </>
  );
}
