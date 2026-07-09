import { useEffect, useRef } from 'react';
import { createScope, type ScopeConstructorCallback } from 'animejs';

/**
 * Ejecuta animaciones de anime.js dentro de un scope ligado al ciclo de vida
 * del componente: todo lo que se cree dentro del callback (animate, timeline,
 * event listeners, media queries...) se revierte solo al desmontar o al
 * volver a ejecutar el efecto, evitando fugas de memoria entre renders.
 *
 * Uso:
 *   const root = useRef<HTMLDivElement>(null);
 *   useAnimeScope(root, () => {
 *     animate('.box', { x: 100, duration: 800 });
 *   });
 */
export function useAnimeScope<T extends HTMLElement>(
  root: React.RefObject<T | null>,
  setup: ScopeConstructorCallback,
  deps: React.DependencyList = []
) {
  const setupRef = useRef(setup);
  setupRef.current = setup;

  useEffect(() => {
    if (!root.current) return;

    const scope = createScope({ root: root.current }).add((self) => setupRef.current(self));

    return () => scope.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
