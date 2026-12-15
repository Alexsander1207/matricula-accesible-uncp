import {
  Brain, ChartLine, Cloud, CodeXml, Cpu, Database, Handshake, MousePointerClick,
  Network, ShieldCheck, Sigma, Smartphone, BookOpen, Layers, Briefcase, Server, CheckCheck,
  Palette, Globe, Bot, Leaf, Scale, type LucideIcon,
} from 'lucide-react';
import type { Course } from '../../domain/types';

const ICONS: Record<string, LucideIcon> = {
  'code-xml': CodeXml, database: Database, network: Network, cpu: Cpu,
  'mouse-pointer-click': MousePointerClick, sigma: Sigma, 'chart-line': ChartLine,
  handshake: Handshake, brain: Brain, smartphone: Smartphone, 'shield-check': ShieldCheck, cloud: Cloud,
  layers: Layers, briefcase: Briefcase, server: Server, 'check-check': CheckCheck, palette: Palette,
  globe: Globe, bot: Bot, leaf: Leaf, scale: Scale,
};

/** Color de familia del curso (tokens --hue-N). */
export function hueStyle(hue: number) {
  const n = Math.min(6, Math.max(1, hue));
  return { background: `var(--hue-${n}-soft)`, color: `var(--hue-${n})` };
}

/** Icono decorativo del curso dentro de su caja de color. */
export function CourseIcon({ course, className, size = 26 }: { course: Course; className?: string; size?: number }) {
  const Icon = ICONS[course.icon] ?? BookOpen;
  return (
    <span className={className} style={hueStyle(course.hue)} aria-hidden="true">
      <Icon size={size} strokeWidth={2} />
    </span>
  );
}
