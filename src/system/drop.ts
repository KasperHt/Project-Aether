// src/system/drop.ts

import { getBoss } from "../data/bosses";
import { getDropPool } from "../data/dropPools";
import { getEquipment } from "../data/equipment";
import type { Equipment } from "../types/game";
import { addItem } from "./inventory";
import { getPlayer } from "./player";

/**
 * 权重随机工具
 */
function weightedRandom<T>(
  list: {
    value: T;
    weight: number;
  }[]
): T | null {
  const total = list.reduce(
    (sum, item) => sum + item.weight,
    0
  );

  if (total <= 0) return null;

  let rand = Math.random() * total;

  for (const item of list) {
    rand -= item.weight;

    if (rand <= 0) {
      return item.value;
    }
  }

  return list[list.length - 1].value;
}

/**
 * Boss掉落核心逻辑
 */
export function bossDrop(bossId: number): Equipment | null {
  const boss = getBoss(bossId);

  if (!boss) return null;

  const pool = getDropPool(boss.dropPool);

  if (!pool) return null;

  const player = getPlayer();

  /**
   * 基础掉落列表
   */
  const candidates = pool.entries.map((entry) => {
    const item = getEquipment(entry.equipmentId);

    if (!item) {
      return null;
    }

    /**
     * 职业加权（推荐职业 + 权重提升）
     */
    let weight = entry.weight;

    if (item.recommendJobs.includes(player.job)) {
      weight *= 1.5;
    }

    /**
     * 等级差修正（简单版本）
     */
    const levelDiff = boss.level - player.level;

    if (levelDiff > 5) {
      weight *= 1.2;
    }

    if (levelDiff < -5) {
      weight *= 0.8;
    }

    return {
      value: item,
      weight,
    };
  }).filter(Boolean) as {
    value: Equipment;
    weight: number;
  }[];

  const result = weightedRandom(candidates);

  if (!result) return null;

  /**
   * 自动进入背包（创建独立实例，不共享模板对象）
   */
  return addItem(result.id);
}

/**
 * 多次掉落（用于Boss结算）
 */
export function bossMultiDrop(bossId: number, times: number = 1): Equipment[] {
  const result: Equipment[] = [];

  for (let i = 0; i < times; i++) {
    const drop = bossDrop(bossId);

    if (drop) {
      result.push(drop);
    }
  }

  return result;
}