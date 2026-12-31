// 主图叠加指标的纯逻辑：开关切换、以及同时画 MA / BOLL 时的配色与线型。
// 组件测不了这些，抽到这里用 spec 钉住。

import {
  MAIN_OVERLAY_NAMES,
  type MainOverlayName,
} from './prefs';

export { MAIN_OVERLAY_NAMES, type MainOverlayName };

/**
 * 主图叠加的绘制层级。klinecharts 里 zLevel >= 0 的指标画在蜡烛之后，
 * 数值更大的后画、盖在上面。BOLL 必须高于 MA：中轨默认等于 MA20，
 * 画在下面时重合段会完全看不见。
 */
export const MA_OVERLAY_ZLEVEL = 1;
export const BOLL_OVERLAY_ZLEVEL = 2;

/** 点一下开关：已开则关掉，未开则打开。允许两项都关。 */
export function toggleMainOverlay(
  current: readonly MainOverlayName[],
  name: MainOverlayName,
): MainOverlayName[] {
  const next = current.includes(name)
    ? current.filter((item) => item !== name)
    : [...current, name];
  return MAIN_OVERLAY_NAMES.filter((item) => next.includes(item));
}

export function isMainOverlayEnabled(
  current: readonly MainOverlayName[],
  name: MainOverlayName,
): boolean {
  return current.includes(name);
}

/**
 * MA5/10/20/60 的固定色板，与 useChartCore.themeColors().lineColors 前四色一致。
 * BOLL 选色时拿它做对照，避免再撞上均线。
 */
export function maLineColors(isDark: boolean): [string, string, string, string] {
  return isDark
    ? ['#F1F1F1', '#FFD302', '#E454CE', '#32CD32']
    : ['#333333', '#CC8800', '#B8308F', '#1E8C4A'];
}

/**
 * BOLL 用独立的靛紫族，避开均线的灰/橙/品红/绿。
 * UP/DN 同色虚线，MID 用更亮的一档，方便和上下轨区分。
 */
export function bollLineColors(isDark: boolean): [string, string, string] {
  return isDark
    ? ['#A5B4FC', '#F5D0FE', '#A5B4FC']
    : ['#3730A3', '#7E22CE', '#3730A3'];
}

export interface OverlayLineStyle {
  style: 'solid' | 'dashed';
  smooth: false;
  size: number;
  color: string;
  dashedValue?: number[];
}

export function overlayLineStyles(colors: readonly string[]): OverlayLineStyle[] {
  return colors.map((color) => ({
    style: 'solid' as const,
    smooth: false,
    size: 1,
    color,
  }));
}

/**
 * BOLL 线型：上下轨长虚线，中轨短虚线且略粗。
 * 整组画在 MA 与蜡烛之上；中轨与 MA20 重合时，露出来的是中轨，虚线缝里仍能看到 MA20。
 */
export function bollLineStyles(isDark: boolean): OverlayLineStyle[] {
  const [up, mid, dn] = bollLineColors(isDark);
  return [
    { style: 'dashed', dashedValue: [6, 4], smooth: false, size: 1, color: up },
    { style: 'dashed', dashedValue: [2, 2], smooth: false, size: 2, color: mid },
    { style: 'dashed', dashedValue: [6, 4], smooth: false, size: 1, color: dn },
  ];
}
