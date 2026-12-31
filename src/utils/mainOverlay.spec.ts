import { describe, expect, it } from 'vitest';
import {
  BOLL_OVERLAY_ZLEVEL,
  MA_OVERLAY_ZLEVEL,
  bollLineColors,
  bollLineStyles,
  isMainOverlayEnabled,
  maLineColors,
  toggleMainOverlay,
} from './mainOverlay';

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
  it('深浅主题的 BOLL 色都不与四条均线撞色', () => {
    for (const isDark of [true, false]) {
      const boll = bollLineColors(isDark);
      const ma = maLineColors(isDark);
      expect(new Set(boll).size).toBe(2);
      expect(boll[0]).toBe(boll[2]);
      expect(boll[1]).not.toBe(boll[0]);
      for (const color of boll) {
        expect(ma).not.toContain(color);
      }
      expect(boll).not.toEqual(bollLineColors(!isDark));
    }
  });
});

describe('overlay z-order', () => {
  it('BOLL 画在 MA 之上，且两者都在蜡烛之上（zLevel >= 0）', () => {
    expect(MA_OVERLAY_ZLEVEL).toBeGreaterThanOrEqual(0);
    expect(BOLL_OVERLAY_ZLEVEL).toBeGreaterThan(MA_OVERLAY_ZLEVEL);
  });
});

describe('bollLineStyles', () => {
  it('上下轨长虚线，中轨短虚线且更粗，颜色与 bollLineColors 一致', () => {
    const styles = bollLineStyles(false);
    const colors = bollLineColors(false);
    expect(styles.map((s) => s.color)).toEqual([...colors]);
    expect(styles[0]).toMatchObject({ style: 'dashed', dashedValue: [6, 4], size: 1 });
    expect(styles[1]).toMatchObject({ style: 'dashed', dashedValue: [2, 2], size: 2 });
    expect(styles[2]).toMatchObject({ style: 'dashed', dashedValue: [6, 4], size: 1 });
  });
});
