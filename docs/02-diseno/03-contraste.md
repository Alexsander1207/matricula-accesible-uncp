---
name: Contraste medido de los tokens de color
description: Resultado de tokens/contraste.py; todas las parejas, por tema.
version: 0.1
estado: Generado por script (no editar a mano)
---
# 03 · Contraste medido

> Generado por `tokens/contraste.py` a partir de `tokens/tokens.json`. Regenerar con `python3 -I tokens/contraste.py tokens/tokens.json 03-contraste.md`. Mide relaciones de luminancia con la fórmula de WCAG 2.x; **no afirma conformidad WCAG**, solo que los valores cumplen los umbrales indicados. Los umbrales de la columna «Umbral» son los de los requisitos RNF-INT-04 y RNF-INT-05 (4,5:1 texto, 3:1 componentes) y RF-AJU-03 (7:1 en alto contraste).

> **Nota de implementación:** la carpeta `tokens/` (script y JSON) está en el proyecto de diseño y no se migró a esta repo. Los mismos valores se aplican en `apps/web/src/ui/styles`, y la prueba e2e con axe verifica el contraste real de las vistas en los tres temas (ver `docs/03-arquitectura/06-implementacion.md`).

## 1. Método
- Luminancia relativa: `L = 0,2126 R + 0,7152 G + 0,0722 B` con canales sRGB linealizados (umbral de 0,03928).
- Relación: `(L1 + 0,05) / (L2 + 0,05)`, con L1 la mayor.
- Umbrales: texto 4,5:1 (7:1 en alto contraste); no textual (bordes, íconos, anillo de foco, resaltado del barrido) 3:1. Todo texto se trata como «normal» (no se usa la excepción de 3:1 para texto grande).
- El texto deshabilitado está exento de contraste en WCAG; se informa pero no se evalúa.

## 2. Parejas de uso previsto (deben cumplir)

### Tema claro

| Primer plano | Fondo | Tipo | Valores | Relación | Umbral | Resultado |
|---|---|---|---|---|---|---|
| `text` | `bg` | texto | #14201A / #F4F7F5 | 15,56:1 | 4,50:1 | CUMPLE |
| `text` | `surface` | texto | #14201A / #FFFFFF | 16,78:1 | 4,50:1 | CUMPLE |
| `text` | `surface-alt` | texto | #14201A / #E8EFEA | 14,36:1 | 4,50:1 | CUMPLE |
| `text-muted` | `bg` | texto | #43524A / #F4F7F5 | 7,65:1 | 4,50:1 | CUMPLE |
| `text-muted` | `surface` | texto | #43524A / #FFFFFF | 8,25:1 | 4,50:1 | CUMPLE |
| `text-muted` | `surface-alt` | texto | #43524A / #E8EFEA | 7,06:1 | 4,50:1 | CUMPLE |
| `link` | `bg` | texto | #0B5A2B / #F4F7F5 | 7,75:1 | 4,50:1 | CUMPLE |
| `link` | `surface` | texto | #0B5A2B / #FFFFFF | 8,36:1 | 4,50:1 | CUMPLE |
| `link` | `surface-alt` | texto | #0B5A2B / #E8EFEA | 7,15:1 | 4,50:1 | CUMPLE |
| `text-on-primary` | `primary` | texto | #FFFFFF / #17663A | 7,00:1 | 4,50:1 | CUMPLE |
| `error-text` | `error-bg` | texto | #8F1D1D / #FBEAEA | 7,65:1 | 4,50:1 | CUMPLE |
| `warning-text` | `warning-bg` | texto | #6B4200 / #FFF3D6 | 7,92:1 | 4,50:1 | CUMPLE |
| `success-text` | `success-bg` | texto | #0F5132 / #E3F4EA | 8,20:1 | 4,50:1 | CUMPLE |
| `info-text` | `info-bg` | texto | #0B4A7A / #E6F0F9 | 8,00:1 | 4,50:1 | CUMPLE |
| `error-text` | `bg` | texto | #8F1D1D / #F4F7F5 | 8,24:1 | 4,50:1 | CUMPLE |
| `warning-text` | `bg` | texto | #6B4200 / #F4F7F5 | 8,10:1 | 4,50:1 | CUMPLE |
| `success-text` | `bg` | texto | #0F5132 / #F4F7F5 | 8,68:1 | 4,50:1 | CUMPLE |
| `info-text` | `bg` | texto | #0B4A7A / #F4F7F5 | 8,56:1 | 4,50:1 | CUMPLE |
| `border` | `bg` | no textual | #5D6B63 / #F4F7F5 | 5,19:1 | 3,00:1 | CUMPLE |
| `border` | `surface` | no textual | #5D6B63 / #FFFFFF | 5,60:1 | 3,00:1 | CUMPLE |
| `border` | `surface-alt` | no textual | #5D6B63 / #E8EFEA | 4,79:1 | 3,00:1 | CUMPLE |
| `primary` | `bg` | no textual | #17663A / #F4F7F5 | 6,49:1 | 3,00:1 | CUMPLE |
| `primary` | `surface` | no textual | #17663A / #FFFFFF | 7,00:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `bg` | no textual | #0A0F0C / #F4F7F5 | 17,92:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `surface` | no textual | #0A0F0C / #FFFFFF | 19,33:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `surface-alt` | no textual | #0A0F0C / #E8EFEA | 16,53:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `focus-inner` | no textual | #0A0F0C / #FFFFFF | 19,33:1 | 3,00:1 | CUMPLE |
| `focus-inner` | `primary` | no textual | #FFFFFF / #17663A | 7,00:1 | 3,00:1 | CUMPLE |
| `scan-item` | `bg` | no textual (PROVISIONAL) | #B3261E / #F4F7F5 | 6,06:1 | 3,00:1 | CUMPLE |
| `scan-item` | `surface` | no textual (PROVISIONAL) | #B3261E / #FFFFFF | 6,54:1 | 3,00:1 | CUMPLE |
| `scan-item` | `surface-alt` | no textual (PROVISIONAL) | #B3261E / #E8EFEA | 5,59:1 | 3,00:1 | CUMPLE |
| `scan-item` | `primary` | informativa (PROVISIONAL) | #B3261E / #17663A | 1,07:1 | 3,00:1 | NO CUMPLE (solo informativa) |
| `scan-group` | `bg` | no textual (PROVISIONAL) | #6A1B9A / #F4F7F5 | 8,71:1 | 3,00:1 | CUMPLE |
| `scan-group` | `surface` | no textual (PROVISIONAL) | #6A1B9A / #FFFFFF | 9,39:1 | 3,00:1 | CUMPLE |
| `scan-group` | `surface-alt` | no textual (PROVISIONAL) | #6A1B9A / #E8EFEA | 8,03:1 | 3,00:1 | CUMPLE |
| `scan-label-text` | `scan-label-bg` | texto (PROVISIONAL) | #FFFFFF / #6A1B9A | 9,39:1 | 4,50:1 | CUMPLE |
| `scan-item` | `focus-outer` | informativa (PROVISIONAL) | #B3261E / #0A0F0C | 2,96:1 | 3,00:1 | NO CUMPLE (solo informativa) |
| `text-on-hero` | `hero-bg` | texto | #FFFFFF / #0E4A2A | 10,34:1 | 4,50:1 | CUMPLE |
| `text-on-hero` | `hero-bg-2` | texto | #FFFFFF / #17663A | 7,00:1 | 4,50:1 | CUMPLE |
| `text-on-hero-muted` | `hero-bg` | texto | #D2E8DA / #0E4A2A | 8,02:1 | 4,50:1 | CUMPLE |
| `text-on-hero-muted` | `hero-bg-2` | texto | #D2E8DA / #17663A | 5,44:1 | 4,50:1 | CUMPLE |
| `primary` | `primary-soft` | texto | #17663A / #E3F1E8 | 6,01:1 | 4,50:1 | CUMPLE |
| `text` | `primary-soft` | texto | #14201A / #E3F1E8 | 14,40:1 | 4,50:1 | CUMPLE |
| `text-muted` | `primary-soft` | texto | #43524A / #E3F1E8 | 7,08:1 | 4,50:1 | CUMPLE |
| `text-on-primary` | `primary-hover` | texto | #FFFFFF / #0F5530 | 8,89:1 | 4,50:1 | CUMPLE |
| `accent` | `hero-bg` | informativa | #F2B33D / #0E4A2A | 5,56:1 | 3,00:1 | CUMPLE |
| `accent` | `hero-bg-2` | informativa | #F2B33D / #17663A | 3,77:1 | 3,00:1 | CUMPLE |
| `primary` | `bg` | texto | #17663A / #F4F7F5 | 6,49:1 | 4,50:1 | CUMPLE |
| `hue-1` | `hue-1-soft` | texto | #0B6B72 / #DFF2F3 | 5,40:1 | 4,50:1 | CUMPLE |
| `hue-1` | `surface` | texto | #0B6B72 / #FFFFFF | 6,25:1 | 4,50:1 | CUMPLE |
| `hue-2` | `hue-2-soft` | texto | #3B4BA8 / #E8EBFA | 6,42:1 | 4,50:1 | CUMPLE |
| `hue-2` | `surface` | texto | #3B4BA8 / #FFFFFF | 7,61:1 | 4,50:1 | CUMPLE |
| `hue-3` | `hue-3-soft` | texto | #8A5300 / #FDF0DB | 5,62:1 | 4,50:1 | CUMPLE |
| `hue-3` | `surface` | texto | #8A5300 / #FFFFFF | 6,33:1 | 4,50:1 | CUMPLE |
| `hue-4` | `hue-4-soft` | texto | #A3245E / #FBE6EF | 5,95:1 | 4,50:1 | CUMPLE |
| `hue-4` | `surface` | texto | #A3245E / #FFFFFF | 7,07:1 | 4,50:1 | CUMPLE |
| `hue-5` | `hue-5-soft` | texto | #17663A / #E3F1E8 | 6,01:1 | 4,50:1 | CUMPLE |
| `hue-5` | `surface` | texto | #17663A / #FFFFFF | 7,00:1 | 4,50:1 | CUMPLE |
| `hue-6` | `hue-6-soft` | texto | #1F5E99 / #E3EEF9 | 5,73:1 | 4,50:1 | CUMPLE |
| `hue-6` | `surface` | texto | #1F5E99 / #FFFFFF | 6,73:1 | 4,50:1 | CUMPLE |

### Tema oscuro

| Primer plano | Fondo | Tipo | Valores | Relación | Umbral | Resultado |
|---|---|---|---|---|---|---|
| `text` | `bg` | texto | #EEF4F0 / #0E1511 | 16,61:1 | 4,50:1 | CUMPLE |
| `text` | `surface` | texto | #EEF4F0 / #16201A | 15,00:1 | 4,50:1 | CUMPLE |
| `text` | `surface-alt` | texto | #EEF4F0 / #1F2C24 | 13,04:1 | 4,50:1 | CUMPLE |
| `text-muted` | `bg` | texto | #B7C4BC / #0E1511 | 10,26:1 | 4,50:1 | CUMPLE |
| `text-muted` | `surface` | texto | #B7C4BC / #16201A | 9,27:1 | 4,50:1 | CUMPLE |
| `text-muted` | `surface-alt` | texto | #B7C4BC / #1F2C24 | 8,06:1 | 4,50:1 | CUMPLE |
| `link` | `bg` | texto | #7FD6A0 / #0E1511 | 10,61:1 | 4,50:1 | CUMPLE |
| `link` | `surface` | texto | #7FD6A0 / #16201A | 9,58:1 | 4,50:1 | CUMPLE |
| `link` | `surface-alt` | texto | #7FD6A0 / #1F2C24 | 8,33:1 | 4,50:1 | CUMPLE |
| `text-on-primary` | `primary` | texto | #06130B / #6FD39A | 10,36:1 | 4,50:1 | CUMPLE |
| `error-text` | `error-bg` | texto | #FFB4AB / #3A1614 | 9,48:1 | 4,50:1 | CUMPLE |
| `warning-text` | `warning-bg` | texto | #FFD27A / #3A2A08 | 9,74:1 | 4,50:1 | CUMPLE |
| `success-text` | `success-bg` | texto | #8FE0B0 / #10301E | 9,19:1 | 4,50:1 | CUMPLE |
| `info-text` | `info-bg` | texto | #9CCBF2 / #10283D | 8,79:1 | 4,50:1 | CUMPLE |
| `error-text` | `bg` | texto | #FFB4AB / #0E1511 | 10,91:1 | 4,50:1 | CUMPLE |
| `warning-text` | `bg` | texto | #FFD27A / #0E1511 | 13,01:1 | 4,50:1 | CUMPLE |
| `success-text` | `bg` | texto | #8FE0B0 / #0E1511 | 11,87:1 | 4,50:1 | CUMPLE |
| `info-text` | `bg` | texto | #9CCBF2 / #0E1511 | 10,79:1 | 4,50:1 | CUMPLE |
| `border` | `bg` | no textual | #8A9890 / #0E1511 | 6,15:1 | 3,00:1 | CUMPLE |
| `border` | `surface` | no textual | #8A9890 / #16201A | 5,55:1 | 3,00:1 | CUMPLE |
| `border` | `surface-alt` | no textual | #8A9890 / #1F2C24 | 4,83:1 | 3,00:1 | CUMPLE |
| `primary` | `bg` | no textual | #6FD39A / #0E1511 | 10,11:1 | 3,00:1 | CUMPLE |
| `primary` | `surface` | no textual | #6FD39A / #16201A | 9,13:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `bg` | no textual | #FFFFFF / #0E1511 | 18,52:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `surface` | no textual | #FFFFFF / #16201A | 16,72:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `surface-alt` | no textual | #FFFFFF / #1F2C24 | 14,54:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `focus-inner` | no textual | #FFFFFF / #0A0F0C | 19,33:1 | 3,00:1 | CUMPLE |
| `focus-inner` | `primary` | no textual | #0A0F0C / #6FD39A | 10,55:1 | 3,00:1 | CUMPLE |
| `scan-item` | `bg` | no textual (PROVISIONAL) | #FF8A80 / #0E1511 | 8,11:1 | 3,00:1 | CUMPLE |
| `scan-item` | `surface` | no textual (PROVISIONAL) | #FF8A80 / #16201A | 7,33:1 | 3,00:1 | CUMPLE |
| `scan-item` | `surface-alt` | no textual (PROVISIONAL) | #FF8A80 / #1F2C24 | 6,37:1 | 3,00:1 | CUMPLE |
| `scan-item` | `primary` | informativa (PROVISIONAL) | #FF8A80 / #6FD39A | 1,25:1 | 3,00:1 | NO CUMPLE (solo informativa) |
| `scan-group` | `bg` | no textual (PROVISIONAL) | #D7A8F0 / #0E1511 | 9,48:1 | 3,00:1 | CUMPLE |
| `scan-group` | `surface` | no textual (PROVISIONAL) | #D7A8F0 / #16201A | 8,56:1 | 3,00:1 | CUMPLE |
| `scan-group` | `surface-alt` | no textual (PROVISIONAL) | #D7A8F0 / #1F2C24 | 7,44:1 | 3,00:1 | CUMPLE |
| `scan-label-text` | `scan-label-bg` | texto (PROVISIONAL) | #1A0826 / #D7A8F0 | 9,71:1 | 4,50:1 | CUMPLE |
| `scan-item` | `focus-outer` | informativa (PROVISIONAL) | #FF8A80 / #FFFFFF | 2,28:1 | 3,00:1 | NO CUMPLE (solo informativa) |
| `text-on-hero` | `hero-bg` | texto | #EEF4F0 / #0B2617 | 14,44:1 | 4,50:1 | CUMPLE |
| `text-on-hero` | `hero-bg-2` | texto | #EEF4F0 / #134026 | 10,53:1 | 4,50:1 | CUMPLE |
| `text-on-hero-muted` | `hero-bg` | texto | #B7C4BC / #0B2617 | 8,92:1 | 4,50:1 | CUMPLE |
| `text-on-hero-muted` | `hero-bg-2` | texto | #B7C4BC / #134026 | 6,50:1 | 4,50:1 | CUMPLE |
| `primary` | `primary-soft` | texto | #6FD39A / #10301E | 7,83:1 | 4,50:1 | CUMPLE |
| `text` | `primary-soft` | texto | #EEF4F0 / #10301E | 12,87:1 | 4,50:1 | CUMPLE |
| `text-muted` | `primary-soft` | texto | #B7C4BC / #10301E | 7,95:1 | 4,50:1 | CUMPLE |
| `text-on-primary` | `primary-hover` | texto | #06130B / #8FE0B0 | 12,17:1 | 4,50:1 | CUMPLE |
| `accent` | `hero-bg` | informativa | #F2B33D / #0B2617 | 8,66:1 | 3,00:1 | CUMPLE |
| `accent` | `hero-bg-2` | informativa | #F2B33D / #134026 | 6,31:1 | 3,00:1 | CUMPLE |
| `primary` | `bg` | texto | #6FD39A / #0E1511 | 10,11:1 | 4,50:1 | CUMPLE |
| `hue-1` | `hue-1-soft` | texto | #7FD4DA / #0E2C2E | 8,69:1 | 4,50:1 | CUMPLE |
| `hue-1` | `surface` | texto | #7FD4DA / #16201A | 9,82:1 | 4,50:1 | CUMPLE |
| `hue-2` | `hue-2-soft` | texto | #AAB4F5 / #1C2147 | 7,77:1 | 4,50:1 | CUMPLE |
| `hue-2` | `surface` | texto | #AAB4F5 / #16201A | 8,41:1 | 4,50:1 | CUMPLE |
| `hue-3` | `hue-3-soft` | texto | #F5C77A / #33230A | 9,62:1 | 4,50:1 | CUMPLE |
| `hue-3` | `surface` | texto | #F5C77A / #16201A | 10,62:1 | 4,50:1 | CUMPLE |
| `hue-4` | `hue-4-soft` | texto | #F5A3C7 / #3A1225 | 8,46:1 | 4,50:1 | CUMPLE |
| `hue-4` | `surface` | texto | #F5A3C7 / #16201A | 8,72:1 | 4,50:1 | CUMPLE |
| `hue-5` | `hue-5-soft` | texto | #8FE0B0 / #10301E | 9,19:1 | 4,50:1 | CUMPLE |
| `hue-5` | `surface` | texto | #8FE0B0 / #16201A | 10,72:1 | 4,50:1 | CUMPLE |
| `hue-6` | `hue-6-soft` | texto | #9CCBF2 / #10283D | 8,79:1 | 4,50:1 | CUMPLE |
| `hue-6` | `surface` | texto | #9CCBF2 / #16201A | 9,75:1 | 4,50:1 | CUMPLE |

### Tema alto-contraste

| Primer plano | Fondo | Tipo | Valores | Relación | Umbral | Resultado |
|---|---|---|---|---|---|---|
| `text` | `bg` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `text` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `text` | `surface-alt` | texto | #FFFFFF / #1A1A1A | 17,40:1 | 7,00:1 | CUMPLE |
| `text-muted` | `bg` | texto | #E6E6E6 / #000000 | 16,83:1 | 7,00:1 | CUMPLE |
| `text-muted` | `surface` | texto | #E6E6E6 / #000000 | 16,83:1 | 7,00:1 | CUMPLE |
| `text-muted` | `surface-alt` | texto | #E6E6E6 / #1A1A1A | 13,94:1 | 7,00:1 | CUMPLE |
| `link` | `bg` | texto | #8CE0FF / #000000 | 14,22:1 | 7,00:1 | CUMPLE |
| `link` | `surface` | texto | #8CE0FF / #000000 | 14,22:1 | 7,00:1 | CUMPLE |
| `link` | `surface-alt` | texto | #8CE0FF / #1A1A1A | 11,79:1 | 7,00:1 | CUMPLE |
| `text-on-primary` | `primary` | texto | #000000 / #FFE600 | 16,57:1 | 7,00:1 | CUMPLE |
| `error-text` | `error-bg` | texto | #FFB3B3 / #000000 | 12,35:1 | 7,00:1 | CUMPLE |
| `warning-text` | `warning-bg` | texto | #FFE08A / #000000 | 16,28:1 | 7,00:1 | CUMPLE |
| `success-text` | `success-bg` | texto | #9CFFC2 / #000000 | 17,50:1 | 7,00:1 | CUMPLE |
| `info-text` | `info-bg` | texto | #B3E0FF / #000000 | 15,02:1 | 7,00:1 | CUMPLE |
| `error-text` | `bg` | texto | #FFB3B3 / #000000 | 12,35:1 | 7,00:1 | CUMPLE |
| `warning-text` | `bg` | texto | #FFE08A / #000000 | 16,28:1 | 7,00:1 | CUMPLE |
| `success-text` | `bg` | texto | #9CFFC2 / #000000 | 17,50:1 | 7,00:1 | CUMPLE |
| `info-text` | `bg` | texto | #B3E0FF / #000000 | 15,02:1 | 7,00:1 | CUMPLE |
| `border` | `bg` | no textual | #FFFFFF / #000000 | 21,00:1 | 3,00:1 | CUMPLE |
| `border` | `surface` | no textual | #FFFFFF / #000000 | 21,00:1 | 3,00:1 | CUMPLE |
| `border` | `surface-alt` | no textual | #FFFFFF / #1A1A1A | 17,40:1 | 3,00:1 | CUMPLE |
| `primary` | `bg` | no textual | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `primary` | `surface` | no textual | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `bg` | no textual | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `surface` | no textual | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `surface-alt` | no textual | #FFE600 / #1A1A1A | 13,73:1 | 3,00:1 | CUMPLE |
| `focus-outer` | `focus-inner` | no textual | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `focus-inner` | `primary` | no textual | #000000 / #FFE600 | 16,57:1 | 3,00:1 | CUMPLE |
| `scan-item` | `bg` | no textual (PROVISIONAL) | #FF6B6B / #000000 | 7,57:1 | 3,00:1 | CUMPLE |
| `scan-item` | `surface` | no textual (PROVISIONAL) | #FF6B6B / #000000 | 7,57:1 | 3,00:1 | CUMPLE |
| `scan-item` | `surface-alt` | no textual (PROVISIONAL) | #FF6B6B / #1A1A1A | 6,27:1 | 3,00:1 | CUMPLE |
| `scan-item` | `primary` | informativa (PROVISIONAL) | #FF6B6B / #FFE600 | 2,19:1 | 3,00:1 | NO CUMPLE (solo informativa) |
| `scan-group` | `bg` | no textual (PROVISIONAL) | #E0A0FF / #000000 | 10,64:1 | 3,00:1 | CUMPLE |
| `scan-group` | `surface` | no textual (PROVISIONAL) | #E0A0FF / #000000 | 10,64:1 | 3,00:1 | CUMPLE |
| `scan-group` | `surface-alt` | no textual (PROVISIONAL) | #E0A0FF / #1A1A1A | 8,82:1 | 3,00:1 | CUMPLE |
| `scan-label-text` | `scan-label-bg` | texto (PROVISIONAL) | #000000 / #E0A0FF | 10,64:1 | 7,00:1 | CUMPLE |
| `scan-item` | `focus-outer` | informativa (PROVISIONAL) | #FF6B6B / #FFE600 | 2,19:1 | 3,00:1 | NO CUMPLE (solo informativa) |
| `text-on-hero` | `hero-bg` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `text-on-hero` | `hero-bg-2` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `text-on-hero-muted` | `hero-bg` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `text-on-hero-muted` | `hero-bg-2` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `primary` | `primary-soft` | texto | #FFE600 / #000000 | 16,57:1 | 7,00:1 | CUMPLE |
| `text` | `primary-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `text-muted` | `primary-soft` | texto | #E6E6E6 / #000000 | 16,83:1 | 7,00:1 | CUMPLE |
| `text-on-primary` | `primary-hover` | texto | #000000 / #FFF27A | 18,23:1 | 7,00:1 | CUMPLE |
| `accent` | `hero-bg` | informativa | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `accent` | `hero-bg-2` | informativa | #FFE600 / #000000 | 16,57:1 | 3,00:1 | CUMPLE |
| `primary` | `bg` | texto | #FFE600 / #000000 | 16,57:1 | 7,00:1 | CUMPLE |
| `hue-1` | `hue-1-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-1` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-2` | `hue-2-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-2` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-3` | `hue-3-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-3` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-4` | `hue-4-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-4` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-5` | `hue-5-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-5` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-6` | `hue-6-soft` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |
| `hue-6` | `surface` | texto | #FFFFFF / #000000 | 21,00:1 | 7,00:1 | CUMPLE |

**Resumen:** 168 de 168 parejas de uso previsto cumplen su umbral.

## 3. Matriz completa: todo color de texto contra todo fondo del tema

Para evitar usos no previstos. Una celda con «✗» significa **no usar esa combinación para texto**. Umbral de texto del tema (4,5 o 7).

### Tema claro (umbral 4,50:1)

| Texto \ Fondo | `bg` | `surface` | `surface-alt` | `primary` | `error-bg` | `warning-bg` | `success-bg` | `info-bg` | `scan-label-bg` |
|---|---|---|---|---|---|---|---|---|---|
| `text` | 15,56 ✓ | 16,78 ✓ | 14,36 ✓ | 2,40 ✗ | 14,43 ✓ | 15,22 ✓ | 14,70 ✓ | 14,54 ✓ | 1,79 ✗ |
| `text-muted` | 7,65 ✓ | 8,25 ✓ | 7,06 ✓ | 1,18 ✗ | 7,10 ✓ | 7,48 ✓ | 7,23 ✓ | 7,15 ✓ | 1,14 ✗ |
| `link` | 7,75 ✓ | 8,36 ✓ | 7,15 ✓ | 1,19 ✗ | 7,19 ✓ | 7,58 ✓ | 7,32 ✓ | 7,25 ✓ | 1,12 ✗ |
| `text-on-primary` | 1,08 ✗ | 1,00 ✗ | 1,17 ✗ | 7,00 ✓ | 1,16 ✗ | 1,10 ✗ | 1,14 ✗ | 1,15 ✗ | 9,39 ✓ |
| `error-text` | 8,24 ✓ | 8,89 ✓ | 7,61 ✓ | 1,27 ✗ | 7,65 ✓ | 8,06 ✓ | 7,79 ✓ | 7,71 ✓ | 1,06 ✗ |
| `warning-text` | 8,10 ✓ | 8,73 ✓ | 7,47 ✓ | 1,25 ✗ | 7,51 ✓ | 7,92 ✓ | 7,65 ✓ | 7,57 ✓ | 1,08 ✗ |
| `success-text` | 8,68 ✓ | 9,36 ✓ | 8,01 ✓ | 1,34 ✗ | 8,05 ✓ | 8,49 ✓ | 8,20 ✓ | 8,11 ✓ | 1,00 ✗ |
| `info-text` | 8,56 ✓ | 9,23 ✓ | 7,90 ✓ | 1,32 ✗ | 7,94 ✓ | 8,37 ✓ | 8,09 ✓ | 8,00 ✓ | 1,02 ✗ |
| `scan-label-text` | 1,08 ✗ | 1,00 ✗ | 1,17 ✗ | 7,00 ✓ | 1,16 ✗ | 1,10 ✗ | 1,14 ✗ | 1,15 ✗ | 9,39 ✓ |

### Tema oscuro (umbral 4,50:1)

| Texto \ Fondo | `bg` | `surface` | `surface-alt` | `primary` | `error-bg` | `warning-bg` | `success-bg` | `info-bg` | `scan-label-bg` |
|---|---|---|---|---|---|---|---|---|---|
| `text` | 16,61 ✓ | 15,00 ✓ | 13,04 ✓ | 1,64 ✗ | 14,43 ✓ | 12,43 ✓ | 12,87 ✓ | 13,52 ✓ | 1,75 ✗ |
| `text-muted` | 10,26 ✓ | 9,27 ✓ | 8,06 ✓ | 1,02 ✗ | 8,92 ✓ | 7,68 ✓ | 7,95 ✓ | 8,35 ✓ | 1,08 ✗ |
| `link` | 10,61 ✓ | 9,58 ✓ | 8,33 ✓ | 1,05 ✗ | 9,22 ✓ | 7,94 ✓ | 8,22 ✓ | 8,64 ✓ | 1,12 ✗ |
| `text-on-primary` | 1,03 ✗ | 1,14 ✗ | 1,31 ✗ | 10,36 ✓ | 1,18 ✗ | 1,37 ✗ | 1,32 ✗ | 1,26 ✗ | 9,72 ✓ |
| `error-text` | 10,91 ✓ | 9,85 ✓ | 8,57 ✓ | 1,08 ✗ | 9,48 ✓ | 8,17 ✓ | 8,45 ✓ | 8,88 ✓ | 1,15 ✗ |
| `warning-text` | 13,01 ✓ | 11,75 ✓ | 10,22 ✓ | 1,29 ✗ | 11,31 ✓ | 9,74 ✓ | 10,08 ✓ | 10,59 ✓ | 1,37 ✗ |
| `success-text` | 11,87 ✓ | 10,72 ✓ | 9,32 ✓ | 1,17 ✗ | 10,31 ✓ | 8,88 ✓ | 9,19 ✓ | 9,66 ✓ | 1,25 ✗ |
| `info-text` | 10,79 ✓ | 9,75 ✓ | 8,48 ✓ | 1,07 ✗ | 9,38 ✓ | 8,08 ✓ | 8,36 ✓ | 8,79 ✓ | 1,14 ✗ |
| `scan-label-text` | 1,02 ✗ | 1,13 ✗ | 1,30 ✗ | 10,36 ✓ | 1,18 ✗ | 1,37 ✗ | 1,32 ✗ | 1,26 ✗ | 9,71 ✓ |

### Tema alto-contraste (umbral 7,00:1)

| Texto \ Fondo | `bg` | `surface` | `surface-alt` | `primary` | `error-bg` | `warning-bg` | `success-bg` | `info-bg` | `scan-label-bg` |
|---|---|---|---|---|---|---|---|---|---|
| `text` | 21,00 ✓ | 21,00 ✓ | 17,40 ✓ | 1,27 ✗ | 21,00 ✓ | 21,00 ✓ | 21,00 ✓ | 21,00 ✓ | 1,97 ✗ |
| `text-muted` | 16,83 ✓ | 16,83 ✓ | 13,94 ✓ | 1,02 ✗ | 16,83 ✓ | 16,83 ✓ | 16,83 ✓ | 16,83 ✓ | 1,58 ✗ |
| `link` | 14,22 ✓ | 14,22 ✓ | 11,79 ✓ | 1,17 ✗ | 14,22 ✓ | 14,22 ✓ | 14,22 ✓ | 14,22 ✓ | 1,34 ✗ |
| `text-on-primary` | 1,00 ✗ | 1,00 ✗ | 1,21 ✗ | 16,57 ✓ | 1,00 ✗ | 1,00 ✗ | 1,00 ✗ | 1,00 ✗ | 10,64 ✓ |
| `error-text` | 12,35 ✓ | 12,35 ✓ | 10,24 ✓ | 1,34 ✗ | 12,35 ✓ | 12,35 ✓ | 12,35 ✓ | 12,35 ✓ | 1,16 ✗ |
| `warning-text` | 16,28 ✓ | 16,28 ✓ | 13,49 ✓ | 1,02 ✗ | 16,28 ✓ | 16,28 ✓ | 16,28 ✓ | 16,28 ✓ | 1,53 ✗ |
| `success-text` | 17,50 ✓ | 17,50 ✓ | 14,50 ✓ | 1,06 ✗ | 17,50 ✓ | 17,50 ✓ | 17,50 ✓ | 17,50 ✓ | 1,64 ✗ |
| `info-text` | 15,02 ✓ | 15,02 ✓ | 12,45 ✓ | 1,10 ✗ | 15,02 ✓ | 15,02 ✓ | 15,02 ✓ | 15,02 ✓ | 1,41 ✗ |
| `scan-label-text` | 1,00 ✗ | 1,00 ✗ | 1,21 ✗ | 16,57 ✓ | 1,00 ✗ | 1,00 ✗ | 1,00 ✗ | 1,00 ✗ | 10,64 ✓ |

## 4. Texto deshabilitado (exento, solo informativo)

| Tema | `disabled-text` sobre `bg` | Relación |
|---|---|---|
| claro | #6B766F / #F4F7F5 | 4,38:1 |
| oscuro | #7B887F / #0E1511 | 5,00:1 |
| alto-contraste | #A6A6A6 / #000000 | 8,63:1 |

El diseño evita mostrar texto necesario como deshabilitado: un control no disponible se deja `aria-disabled` con motivo en texto visible (p. ej. «Sin cupos»).

## 5. Color de marca de referencia (verde UNCP, **valor NO VERIFICADO**)

El hex `#2E9D4F` es un **SUPUESTO** de tono verde; no se verificó en fuente oficial (ver 02-design-system.md §Identidad). Medición:

| Uso | Pareja | Relación | Umbral | Resultado |
|---|---|---|---|---|
| Texto blanco sobre verde (botón) | #FFFFFF / #2E9D4F | 3,47:1 | 4,50:1 | **NO CUMPLE** |
| Texto negro sobre verde (botón) | #000000 / #2E9D4F | 6,05:1 | 4,50:1 | CUMPLE |
| Verde como texto sobre fondo blanco | #2E9D4F / #FFFFFF | 3,47:1 | 4,50:1 | **NO CUMPLE** |
| Verde como borde/ícono sobre blanco | #2E9D4F / #FFFFFF | 3,47:1 | 3,00:1 | CUMPLE |
| Verde como borde/ícono sobre `surface` claro | #2E9D4F / #FFFFFF | 3,47:1 | 3,00:1 | CUMPLE |
| Verde como texto sobre fondo oscuro | #2E9D4F / #0E1511 | 5,34:1 | 4,50:1 | CUMPLE |
| Verde como borde sobre fondo oscuro | #2E9D4F / #0E1511 | 5,34:1 | 3,00:1 | CUMPLE |

**Variante accesible derivada:** manteniendo matiz y saturación y bajando luminosidad hasta 4,5:1 con blanco se obtiene `#288744` (4,53:1). El diseño usa `primary` = #17663A (7,00:1 con blanco), algo más oscuro, para dar margen. En tema claro el verde de referencia **no** sirve para botón con texto blanco ni como color de texto. Como borde o ícono sí supera 3:1, pero con margen escaso sobre `surface`; por eso el diseño lo usa solo en decoración que no transmite información (franja del encabezado, ilustraciones), nunca como único indicador de estado, foco o control.
