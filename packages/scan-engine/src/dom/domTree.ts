import type { ScanGroupSpec } from '../core/tree';

const INTERACTIVE = [
  'a[href]', 'button', 'input:not([type="hidden"])', 'select', 'textarea', 'summary',
  '[role="button"]', '[role="switch"]', '[role="link"]', '[role="checkbox"]', '[role="radio"]', '[tabindex]:not([tabindex="-1"])',
].join(',');

const LANDMARK_PRIORITY: [string, number, string][] = [
  ['main', 10, 'Contenido'],
  ['aside', 20, 'Complementario'],
  ['header', 30, 'Menú'],
  ['nav', 30, 'Navegación'],
  ['footer', 40, 'Pie de página'],
];

let seq = 0;
export function scanId(el: Element): string {
  const h = el as HTMLElement;
  if (!h.dataset.scanId) h.dataset.scanId = `s${++seq}`;
  return h.dataset.scanId;
}

export function isVisible(el: Element): boolean {
  const h = el as HTMLElement;
  if (h.closest('[hidden],[inert],[aria-hidden="true"]')) return false;
  if (typeof h.checkVisibility === 'function') return h.checkVisibility({ visibilityProperty: true } as CheckVisibilityOptions);
  const r = h.getBoundingClientRect();
  return r.width > 0 || r.height > 0;
}

function usable(el: Element): boolean {
  const h = el as HTMLElement & { disabled?: boolean };
  if (h.disabled || h.getAttribute('aria-disabled') === 'true') return false;
  if (h.closest('[data-scan-skip]')) return false;
  if (h instanceof HTMLInputElement && h.type === 'radio' && !h.checked) {
    // Los radios se barren todos: cada uno es una opción.
    return isVisible(h);
  }
  return isVisible(h);
}

export function labelOf(el: Element): string {
  const h = el as HTMLElement;
  const explicit = h.dataset.scanLabel ?? h.getAttribute('aria-label');
  if (explicit) return explicit.trim();
  const labelled = h.getAttribute('aria-labelledby');
  if (labelled) {
    const t = labelled.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim();
    if (t) return t;
  }
  if (h instanceof HTMLInputElement && h.labels?.[0]) return h.labels[0].textContent?.trim() ?? '';
  return (h.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** Raíz del barrido: el diálogo modal abierto más reciente, o el documento. */
export function activeRoot(root: HTMLElement): { el: HTMLElement; dialog: HTMLDialogElement | null } {
  const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[open]'));
  const top = dialogs.at(-1);
  return top ? { el: top, dialog: top } : { el: root, dialog: null };
}

/** Lee los grupos del DOM según los atributos data-scan-* y, si falta, por punto de referencia. */
export function readGroups(container: HTMLElement): { groups: ScanGroupSpec[]; elements: Map<string, HTMLElement> } {
  const elements = new Map<string, HTMLElement>();
  const groups: ScanGroupSpec[] = [];
  const claimed = new Set<Element>();

  const groupEls = Array.from(container.querySelectorAll<HTMLElement>('[data-scan-group]')).filter((g) => isVisible(g) && !g.closest('[data-scan-skip]'));
  for (const g of groupEls) {
    // Un grupo anidado pertenece al grupo más cercano.
    const items = Array.from(g.querySelectorAll<HTMLElement>(INTERACTIVE)).filter(
      (el) => el.closest('[data-scan-group]') === g && usable(el),
    );
    items.forEach((el) => claimed.add(el));
    const landmark = LANDMARK_PRIORITY.find(([sel]) => g.closest(sel));
    const priority = Number(g.dataset.scanPriority ?? landmark?.[1] ?? 10);
    const id = scanId(g);
    elements.set(id, g);
    groups.push({
      id,
      label: g.dataset.scanLabel ?? labelOf(g).slice(0, 40),
      priority,
      items: items.map((el) => {
        const iid = scanId(el);
        elements.set(iid, el);
        return { id: iid, label: labelOf(el), repeat: el.hasAttribute('data-scan-repeat') };
      }),
    });
  }

  // Elementos interactivos sin grupo: se agrupan por punto de referencia.
  const loose = Array.from(container.querySelectorAll<HTMLElement>(INTERACTIVE)).filter(
    (el) => !claimed.has(el) && !el.closest('[data-scan-group]') && usable(el),
  );
  const byLandmark = new Map<string, { priority: number; label: string; els: HTMLElement[] }>();
  for (const el of loose) {
    const lm = LANDMARK_PRIORITY.find(([sel]) => el.closest(sel));
    const key = lm?.[0] ?? 'body';
    const entry = byLandmark.get(key) ?? { priority: lm?.[1] ?? 15, label: lm?.[2] ?? 'Contenido', els: [] };
    entry.els.push(el);
    byLandmark.set(key, entry);
  }
  for (const [key, entry] of byLandmark) {
    groups.push({
      id: `lm-${key}`,
      label: entry.label,
      priority: entry.priority + 0.5,
      items: entry.els.map((el) => {
        const iid = scanId(el);
        elements.set(iid, el);
        return { id: iid, label: labelOf(el), repeat: el.hasAttribute('data-scan-repeat') };
      }),
    });
  }
  return { groups, elements };
}
