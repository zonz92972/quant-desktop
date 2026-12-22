// 主图叠加指标的纯逻辑：开关切换、以及同时画 MA / BOLL 时的配色。
// 组件测不了这些，抽到这里用 spec 钉住。

import {
  MAIN_OVERLAY_NAMES,
  type MainOverlayName,
} from './prefs';

export { MAIN_OVERLAY_NAMES, type MainOverlayName };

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
 * BOLL 三条线的颜色。MA 占用全局 `indicator.lines` 的前四色，BOLL 若也从
 * 第 0 色起算，中轨会和 MA5 同色、上下轨会和 MA10/MA20 撞车。这里给 BOLL
 * 单独一套，深浅主题都保证和均线能分开看。
 */
export function bollLineColors(isDark: boolean): [string, string, string] {
  return isDark
    ? ['#01C5C4', '#58A6FF', '#FF9B3D']
    : ['#0A8A8A', '#0969DA', '#C45C00'];
}

export function overlayLineStyles(colors: readonly string[]) {
  return colors.map((color) => ({
    style: 'solid' as const,
    smooth: false,
    size: 1,
    color,
  }));
}
