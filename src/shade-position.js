// Door poses use tags below 128. Live shades reserve the next sixteen tags.
export const SHADE_TAG = 128;
export const MAX_LIVE_SHADES = 16;
const HEADRAIL_HEIGHT = .035; // metres

export function shadeBottom(shade, states) {
  const state = states?.[shade.entityId];
  const reported = state?.attributes?.current_position;
  const position = Number.isFinite(reported) && !['unavailable', 'unknown'].includes(state.state)
    ? Math.max(0, Math.min(100, reported)) / 100 : shade.defaultOpen;
  return Math.min(shade.top - HEADRAIL_HEIGHT, shade.sill + position * (shade.top - shade.sill));
}

export function buildLiveShades(scene, bindings) {
  const covers = bindings.shade_covers ?? [];
  if (covers.length > MAX_LIVE_SHADES) throw new Error('Too many live window shades.');
  const items = new Map(scene.furniture.map(item => [item.id, item]));
  const levels = new Map(scene.levels.map(level => [level.id, level]));
  const matched = new Set();
  const windows = new Set();
  const entities = new Set();
  return covers.map(({ entity_id: entityId, model_item_id: itemId, window_item_id: windowId }, slot) => {
    const item = items.get(itemId), window = items.get(windowId);
    if (!entityId?.startsWith('cover.') || entities.has(entityId) || matched.has(itemId) || windows.has(windowId)
        || item?.kind !== 'pieceOfFurniture' || window?.kind !== 'doorOrWindow'
        || item.visible === false || window.visible === false || item.level !== window.level
        || !levels.has(item.level)) {
      throw new Error(`Live shade ${entityId} needs a unique visible shade and window on the same floor.`);
    }
    const base = Number(levels.get(item.level).elevation);
    const modelBottom = Number(item.elevation ?? 0);
    const top = (base + modelBottom + Number(item.height)) / 100;
    const sill = (base + Number(window.elevation ?? 0)) / 100;
    const defaultOpen = ((base + modelBottom) / 100 - sill) / (top - sill);
    if (!(top - sill > HEADRAIL_HEIGHT) || !(defaultOpen >= 0 && defaultOpen <= 1)) {
      throw new Error(`Live shade ${entityId} must hang over its window opening.`);
    }
    entities.add(entityId);
    matched.add(itemId);
    windows.add(windowId);
    return { entityId, itemId, levelId: item.level, slot, top, sill, defaultOpen };
  });
}

export function withLiveShades(scene, shades) {
  if (!shades?.length) return scene;
  const byId = new Map(shades.map(shade => [shade.itemId, shade]));
  const levels = new Map(scene.levels.map(level => [level.id, Number(level.elevation)]));
  return { ...scene, furniture: scene.furniture.map(item => {
    const shade = byId.get(item.id);
    if (!shade) return item;
    return {
      ...item, shadeSlot: shade.slot, depth: Math.min(Number(item.depth), 2),
      elevation: shade.sill * 100 - levels.get(item.level),
      height: (shade.top - shade.sill) * 100,
    };
  }) };
}
