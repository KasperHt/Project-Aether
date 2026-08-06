// src/types/game.ts

/**
 * =========================
 * Project Aether V2.0
 * 全局类型定义
 * =========================
 */

/** 三大职业 */
export type JobId =
  | "warrior"
  | "assassin"
  | "mage";

/** 装备品质 */
export type EquipmentRarity =
  | "普通"
  | "稀有"
  | "传说"
  | "史诗";

/** 12部位 */
export type EquipmentSlot =
  | "武器"
  | "头肩"
  | "上衣"
  | "腰带"
  | "裤子"
  | "鞋子"
  | "手镯"
  | "项链"
  | "戒指"
  | "耳环"
  | "魔法石"
  | "辅助装备";

/** 主属性 */
export interface MainStats {
  atk: number;
  def: number;
  hp: number;
  crit: number;
}

/** 副属性（后续洗练使用） */
export interface SubStat {
  name: string;
  value: number;
}

/** 装备 */
export interface Equipment {

  id: number;

  /**
   * 实例ID：玩家背包/已装备中的每一件装备都有独立的instanceId。
   * 图鉴模板（equipmentList里的原始数据）没有instanceId（值为undefined）。
   * 强化、装备穿脱等操作全部基于instanceId，避免多个玩家/多份掉落
   * 共享同一个装备对象、互相污染属性。
   */
  instanceId?: string;

  name: string;

  slot: EquipmentSlot;

  rarity: EquipmentRarity;

  level: number;

  reinforce: number;

  mainStats: MainStats;

  subStats: SubStat[];

  tags: string[];

  recommendJobs: JobId[];

  source: string;

  design: string;
}

/** Boss */

export interface Boss {

  id: number;

  name: string;

  level: number;

  recommendPower: number;

  description: string;

  design: string;

  dropPool: string;
}

/** 掉落池 */

export interface DropEntry {

  equipmentId: number;

  weight: number;
}

export interface DropPool {

  id: string;

  name: string;

  entries: DropEntry[];
}

/** 玩家 */

export interface Player {

  name: string;

  level: number;

  exp: number;

  gold: number;

  diamond: number;

  stamina: number;

  job: JobId;

  power: number;

  /** 已装备：每个部位存的是装备实例ID（instanceId），不是图鉴模板ID */
  equipment: Record<EquipmentSlot, string | null>;

  /** 背包：存的是装备实例ID（instanceId）列表 */
  inventory: string[];
}