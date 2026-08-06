// src/system/reinforce.ts

import type { Equipment } from "../types/game";
import { getInstance } from "./instances";
import { costGold, refreshPower } from "./player";

/**
 * 强化基础配置
 */
const MAX_REINFORCE = 15;

/**
 * 强化成功率（递减）
 */
function getSuccessRate(level: number): number {
  if (level <= 3) return 0.95;
  if (level <= 6) return 0.85;
  if (level <= 9) return 0.7;
  if (level <= 12) return 0.5;
  return 0.35;
}

/**
 * 强化费用
 */
function getCost(level: number): number {
  return 100 * (level + 1) * (level + 1);
}

/**
 * 强化装备
 */
export function reinforceEquipment(
  instanceId: string
): {
  success: boolean;
  item?: Equipment;
  level?: number;
} {

  const item = getInstance(instanceId);

  if (!item) {
    return { success: false };
  }

  if (item.reinforce >= MAX_REINFORCE) {
    return { success: false };
  }

  const cost = getCost(item.reinforce);

  if (!costGold(cost)) {
    return { success: false };
  }

  const rate = getSuccessRate(item.reinforce);

  const success = Math.random() < rate;

  if (success) {
    item.reinforce += 1;

    /**
     * 成功强化提升属性
     */
    item.mainStats.atk *= 1.08;
    item.mainStats.def *= 1.08;
    item.mainStats.hp *= 1.08;
    item.mainStats.crit *= 1.05;

  } else {
    /**
     * 失败机制（简单版）
     * 不降级，但未来可扩展破坏机制
     */
    item.reinforce = Math.max(0, item.reinforce - 1);
  }

  refreshPower();

  return {
    success,
    item,
    level: item.reinforce,
  };
}

/**
 * 获取强化成功率
 */
export function getReinforceRate(level: number) {
  return getSuccessRate(level);
}

/**
 * 获取强化费用
 */
export function getReinforceCost(level: number) {
  return getCost(level);
}