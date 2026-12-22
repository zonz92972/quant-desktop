import { describe, expect, it } from 'vitest';
import { bollLineColors, isMainOverlayEnabled, toggleMainOverlay } from './mainOverlay';

describe('toggleMainOverlay', () => {
  it('独立开关：可只开 MA、只开 BOLL、同时开、或全关', () => {
    expect(toggleMainOverlay(['MA'], 'BOLL')).toEqual(['MA', 'BOLL']);
    expect(toggleMainOverlay(['MA', 'BOLL'], 'MA')).toEqual(['BOLL']);
    expect(toggleMainOverlay(['BOLL'], 'BOLL')).toEqual([]);
    expect(toggleMainOverlay([], 'MA')).toEqual(['MA']);
  });

  it('结果顺序固定为 MA 再 BOLL，与点选先后无关', () => {
    expect(toggleMainOverlay(['BOLL'], 'MA')).toEqual(['MA', 'BOLL']);
  });
});

describe('isMainOverlayEnabled', () => {
  it('按当前集合判断，空集合两项都关', () => {
    expect(isMainOverlayEnabled(['MA'], 'MA')).toBe(true);
    expect(isMainOverlayEnabled(['MA'], 'BOLL')).toBe(false);
    expect(isMainOverlayEnabled([], 'MA')).toBe(false);
  });
});

describe('bollLineColors', () => {
  it('深浅主题各给三条互不相同的颜色，避免和均线抢同一套色板', () => {
    const dark = bollLineColors(true);
    const light = bollLineColors(false);
    expect(new Set(dark).size).toBe(3);
    expect(new Set(light).size).toBe(3);
    expect(dark).not.toEqual(light);
  });
});
