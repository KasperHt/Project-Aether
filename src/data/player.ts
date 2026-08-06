// src/data/player.ts

import type {
  EquipmentSlot,
  JobId,
  Player,
} from "../types/game";

/**
 * 玩家默认装备栏（12部位）
 */
export const defaultEquipment: Record<
  EquipmentSlot,
  string | null
> = {
  武器: null,
  头肩: null,
  上衣: null,
  腰带: null,
  裤子: null,
  鞋子: null,
  手镯: null,
  项链: null,
  戒指: null,
  耳环: null,
  魔法石: null,
  辅助装备: null,
};

/**
 * 玩家默认数据
 */
export const defaultPlayer: Player = {
  name: "冒险者",

  level: 1,

  exp: 0,

  gold: 1000,

  diamond: 0,

  stamina: 100,

  job: "warrior",

  power: 0,

  equipment: {
    ...defaultEquipment,
  },

  inventory: [],
};

/**
 * 每级经验
 */
export const LEVEL_EXP = 100;

/**
 * 创建玩家
 */
export function createPlayer(
  name: string,
  job: JobId
): Player {
  return {
    ...defaultPlayer,

    name,

    job,

    equipment: {
      ...defaultEquipment,
    },

    inventory: [],
  };
}