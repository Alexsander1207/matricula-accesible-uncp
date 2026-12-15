import { useEffect } from 'react';
import { useSettingsStore } from '../../application/settingsStore';

/** Refleja los ajustes como atributos de <html> (ADR-06). */
export function SettingsApplier() {
  const theme = useSettingsStore((s) => s.theme);
  const font = useSettingsStore((s) => s.font);
  const reduceMotion = useSettingsStore((s) => s.reduceMotion);
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = theme;
    html.dataset.font = font;
    if (reduceMotion) html.dataset.motion = 'reduced';
    else delete html.dataset.motion;
  }, [theme, font, reduceMotion]);
  return null;
}
