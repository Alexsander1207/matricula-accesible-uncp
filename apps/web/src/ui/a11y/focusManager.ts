/**
 * FocusManager (C4 nivel 3, servicios de accesibilidad; RNF-INT-14, WCAG 2.4.3).
 * Un solo lugar decide adónde va el foco cuando la pantalla cambia, para que nunca
 * se pierda en <body>: el lector de pantalla y el barrido dependen de ello.
 */
const mainHeading = () => document.querySelector<HTMLElement>('main h1');

function focus(el: HTMLElement | null | undefined, preventScroll = false): boolean {
  if (!el || !el.isConnected) return false;
  el.focus({ preventScroll });
  return document.activeElement === el;
}

/** Espera a que React pinte el cambio antes de mover el foco. */
const afterRender = (fn: () => void) => window.setTimeout(fn, 0);

export const focusManager = {
  focus,

  /** Al entrar a una vista (ViewLifecycle): foco al h1 de la vista. */
  focusHeading(heading: HTMLElement | null) {
    focus(heading);
  },

  /** Al abrir un diálogo: guarda el elemento activo y devuelve la función que lo restaura. */
  rememberReturn(): () => void {
    const previous = document.activeElement;
    return () => {
      if (previous instanceof HTMLElement && focus(previous)) return;
      focus(mainHeading());
    };
  },

  /**
   * Tras quitar algo con un botón: si su contenedor sigue en pantalla, enfoca su nuevo
   * control; si desapareció, el del siguiente (o anterior) elemento; si no queda ninguno,
   * el h1 de la vista.
   */
  afterRemoval(trigger: HTMLElement, { item = 'li', control = 'button' }: { item?: string; control?: string } = {}) {
    const container = trigger.closest<HTMLElement>(item);
    const next = container?.nextElementSibling as HTMLElement | null;
    const previous = container?.previousElementSibling as HTMLElement | null;
    afterRender(() => {
      const target =
        (container?.isConnected && container.querySelector<HTMLElement>(control)) ||
        (next?.isConnected && next.querySelector<HTMLElement>(control)) ||
        (previous?.isConnected && previous.querySelector<HTMLElement>(control)) ||
        mainHeading();
      focus(target);
    });
  },

  /** Lleva el foco a un resumen de errores u otro aviso que acaba de aparecer. */
  focusWhenRendered(get: () => HTMLElement | null) {
    afterRender(() => focus(get()));
  },
};
