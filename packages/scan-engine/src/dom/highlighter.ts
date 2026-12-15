/** Capa visual del resaltado (especificación §7): grupo con borde discontinuo y etiqueta, elemento con borde sólido. */
export interface Highlighter {
  showGroup(el: HTMLElement | null, label: string): void;
  showItem(el: HTMLElement | null): void;
  refresh(): void;
  destroy(): void;
}

export function createHighlighter(): Highlighter {
  const layer = document.createElement('div');
  layer.className = 'scan-layer';
  layer.setAttribute('aria-hidden', 'true');
  const groupBox = document.createElement('div');
  groupBox.className = 'scan-group-box';
  const lbl = document.createElement('span');
  lbl.className = 'lbl';
  groupBox.append(lbl);
  const itemBox = document.createElement('div');
  itemBox.className = 'scan-item-box';
  layer.append(groupBox, itemBox);
  document.body.append(layer);

  let group: HTMLElement | null = null;
  let item: HTMLElement | null = null;

  const place = (box: HTMLElement, el: HTMLElement | null, pad: number) => {
    if (!el) {
      box.hidden = true;
      return;
    }
    const r = el.getBoundingClientRect();
    box.hidden = false;
    box.style.left = `${r.left - pad}px`;
    box.style.top = `${r.top - pad}px`;
    box.style.width = `${r.width + pad * 2}px`;
    box.style.height = `${r.height + pad * 2}px`;
  };
  const refresh = () => {
    place(groupBox, group, 6);
    if (group) groupBox.classList.toggle('flip', group.getBoundingClientRect().top < 40);
    place(itemBox, item, 3);
  };
  window.addEventListener('scroll', refresh, true);
  window.addEventListener('resize', refresh);

  return {
    showGroup(el, label) {
      group = el;
      lbl.textContent = label;
      refresh();
    },
    showItem(el) {
      item = el;
      refresh();
    },
    refresh,
    destroy() {
      window.removeEventListener('scroll', refresh, true);
      window.removeEventListener('resize', refresh);
      layer.remove();
    },
  };
}
