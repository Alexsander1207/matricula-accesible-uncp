import { useEffect, useRef } from 'react';
import { copy } from '../copy';
import { useAnnouncer } from './announcer';
import { focusManager } from './focusManager';

/**
 * ViewLifecycle (ADR-08): al entrar a una vista fija el título del documento,
 * lleva el foco al h1, limpia la región de estado y avisa al motor de barrido.
 */
export function useViewLifecycle(title: string) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    document.title = `${title} · ${copy.appName}`;
    useAnnouncer.getState().clear();
    focusManager.focusHeading(headingRef.current);
    window.dispatchEvent(new CustomEvent('scan:view', { detail: { title } }));
  }, [title]);
  return headingRef;
}
