import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const C = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
export const ICONS = {
  arrow: 'M5 12h14M13 6l6 6-6 6', 'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
  search: `${C(11, 11, 7)}M21 21l-4.3-4.3`, globe: `${C(12, 12, 9)}M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18`,
  play: `${C(12, 12, 9)}M10 8l6 4-6 4z`, gear: `${C(12, 12, 4)}M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1`,
  target: `${C(12, 12, 9)}${C(12, 12, 5)}M11 12h2`, shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  tools: 'M14.7 6.3a4 4 0 0 1 5 5l-2.2-1-1.8-1.8zM13 11L4 20h3l9-9', headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 2-3 3-6 3',
  file: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', truck: `M2 6h11v10H2zM13 9h5l3 3v4h-8${C(6, 17, 1.5)}${C(17, 17, 1.5)}`,
  ship: 'M3 17l2 4h14l2-4zM6 17V9h12v8M10 9V5h4v4', chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'M5 5l14 14M19 5L5 19',
  linkedin: `M4 9h4v11H4zM6 4.5a1.5 1.5 0 1 0 .01 0M11 9h4v2c1-2 6-3 6 2v7h-4v-6c0-2-3-2-3 0v6h-3z`,
  youtube: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z',
  instagram: `M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z${C(12, 12, 3)}M17 7h.01`,
} as const;
export type IconName = keyof typeof ICONS;

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.width.px]': 'size()', '[style.height.px]': 'size()', style: 'display:inline-flex' },
  template: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="path()" /></svg>`,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  protected readonly path = computed(() => ICONS[this.name()]);
}
