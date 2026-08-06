// src/system/instances.ts

import { getEquipment } from "../data/equipment";
import type { Equipment } from "../types/game";

/**
 * 装备实例存储（Demo阶段内存保存）
 *
 * 为什么需要这一层？
 * equipmentList（图鉴模板）里每个id只有一个对象。如果背包/装备栏
 * 直接引用模板id，那么：
 *   1. 强化模板会让所有拥有同款装备的人共享同一份被强化过的属性
 *   2. 无法区分"图鉴里有这件装备的设计" 和 "玩家实际拥有这件装备"
 * 所以每次掉落/获得装备时都会创建一份独立深拷贝（实例），
 * 用instanceId索引，之后的强化、装备穿脱都只作用于这份独立拷贝。
 */
const instanceMap = new Map<string, Equipment>();

let instanceCounter = 0;

/**
 * 根据图鉴模板ID创建一个新的装备实例
 */
export function createInstance(equipmentId: number): Equipment | null {
  const template = getEquipment(equipmentId);

  if (!template) return null;

  instanceCounter += 1;

  const instanceId = `${equipmentId}-${Date.now()}-${instanceCounter}`;

  const instance: Equipment = {
    ...template,
    mainStats: { ...template.mainStats },
    subStats: template.subStats.map((s) => ({ ...s })),
    tags: [...template.tags],
    recommendJobs: [...template.recommendJobs],
    instanceId,
  };

  instanceMap.set(instanceId, instance);

  return instance;
}

/**
 * 根据instanceId获取装备实例
 */
export function getInstance(instanceId: string | null | undefined): Equipment | null {
  if (!instanceId) return null;

  return instanceMap.get(instanceId) ?? null;
}

/**
 * 删除装备实例（例如出售、分解）
 */
export function removeInstance(instanceId: string) {
  instanceMap.delete(instanceId);
}
