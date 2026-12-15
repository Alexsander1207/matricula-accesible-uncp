/** Árbol de barrido de dos niveles (especificación §3). Puro: no toca el DOM. */
export interface ScanItemSpec {
  id: string;
  label: string;
  repeat?: boolean;
}

export interface ScanGroupSpec {
  id: string;
  label: string;
  priority: number;
  items: ScanItemSpec[];
}

export type ScanNode =
  | { kind: 'group'; id: string; label: string; children: ScanNode[] }
  | { kind: 'item'; id: string; label: string; repeat: boolean }
  | { kind: 'back'; id: '__back'; label: string }
  | { kind: 'exit'; id: '__exit'; label: string };

export const EXIT_LABEL = 'Salir del modo barrido';
export const BACK_LABEL = 'Volver';
export const MAX_GROUPS = 7;
export const MAX_ITEMS = 8;
export const MAX_FLAT_DIALOG_ITEMS = 8;

const item = (s: ScanItemSpec): ScanNode => ({ kind: 'item', id: s.id, label: s.label, repeat: !!s.repeat });

/** Parte una lista en trozos de tamaño máximo n (para respetar los topes por nivel). */
function chunk<T>(list: T[], n: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n));
  return out;
}

function groupNode(g: ScanGroupSpec): ScanNode[] {
  if (g.items.length === 0) return [];
  // Un grupo de un solo elemento se colapsa: se barre el elemento directamente.
  if (g.items.length === 1) return [item(g.items[0]!)];
  const parts = chunk(g.items, MAX_ITEMS - 1);
  return parts.map((part, i) => ({
    kind: 'group' as const,
    id: parts.length > 1 ? `${g.id}#${i + 1}` : g.id,
    label: parts.length > 1 ? `${g.label} (${i + 1})` : g.label,
    children: [...part.map(item), { kind: 'back' as const, id: '__back' as const, label: BACK_LABEL }],
  }));
}

/**
 * Construye el nivel raíz.
 * - En diálogos con ≤8 elementos se barre plano y sin «Salir».
 * - Si no, grupos ordenados por prioridad (contenido principal primero) y «Salir» al final.
 */
export function buildTree(groups: ScanGroupSpec[], opts: { dialog?: boolean } = {}): ScanNode[] {
  const ordered = [...groups].sort((a, b) => a.priority - b.priority);
  if (opts.dialog) {
    const flat = ordered.flatMap((g) => g.items);
    if (flat.length <= MAX_FLAT_DIALOG_ITEMS) return flat.map(item);
    return ordered.flatMap(groupNode);
  }
  let nodes = ordered.flatMap(groupNode);
  if (nodes.length > MAX_GROUPS - 1) {
    // Agrupa el excedente en un grupo «Más» para no superar 7 entradas con «Salir».
    const keep = nodes.slice(0, MAX_GROUPS - 2);
    const rest = nodes.slice(MAX_GROUPS - 2);
    nodes = [...keep, { kind: 'group', id: '__more', label: 'Más opciones', children: [...rest, { kind: 'back', id: '__back', label: BACK_LABEL }] }];
  }
  return [...nodes, { kind: 'exit', id: '__exit', label: EXIT_LABEL }];
}
