import b from '../styles/modules/Button.module.css';
import { cx } from './cx';

type Variant = 'primary' | 'secondary' | 'soft' | 'danger' | 'ghost';
type Size = 'compact' | 'large' | 'block' | 'iconOnly';

/** Clases del botón del diseño v2: btn('primary', 'large', 'block'). */
export function btn(variant: Variant = 'primary', ...sizes: Size[]): string {
  return cx(b.button, b[variant], ...sizes.map((size) => b[size]));
}
