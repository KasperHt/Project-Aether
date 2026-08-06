// src/data/bosses.ts

import type { Boss, JobId } from "../types/game";

export interface BossData extends Boss {

  /** 所属地图 */
  map: string;

  /** 推荐职业 */
  recommendJobs: JobId[];

  /** 首通奖励 */
  firstClearReward: {
    gold: number;
    diamond: number;
  };

  /** 普通奖励 */
  reward: {
    gold: number;
    exp: number;
  };

  /** Boss定位 */
  type:
    | "普通"
    | "精英"
    | "首领";

  /** 是否开放 */
  unlock: boolean;
}

export const bossList: BossData[] = [

  {
    id: 1,

    name: "影之残像",

    level: 5,

    recommendPower: 300,

    description:
      "游荡于暗影森林中的刺客首领，以高速攻击闻名。",

    design:
      "作为新手Boss，引导刺客玩家获得第一把高品质武器。",

    dropPool: "shadow_pool",

    map: "暗影森林",

    recommendJobs: [
      "assassin"
    ],

    reward: {
      gold: 300,
      exp: 80,
    },

    firstClearReward: {
      gold: 1000,
      diamond: 100,
    },

    type: "首领",

    unlock: true,
  },

  {
    id: 2,

    name: "钢铁巨像",

    level: 10,

    recommendPower: 900,

    description:
      "远古遗迹中的机械守卫，拥有极高防御。",

    design:
      "引导玩家开始收集防具，提高生存能力。",

    dropPool: "steel_pool",

    map: "远古遗迹",

    recommendJobs: [
      "warrior"
    ],

    reward: {
      gold: 600,
      exp: 150,
    },

    firstClearReward: {
      gold: 2000,
      diamond: 150,
    },

    type: "首领",

    unlock: true,
  },

  {
    id: 3,

    name: "元素领主",

    level: 15,

    recommendPower: 1800,

    description:
      "操控火焰、寒冰与雷电的远古元素君王。",

    design:
      "作为中期Boss，引导玩家获取法系核心装备。",

    dropPool: "element_pool",

    map: "元素神殿",

    recommendJobs: [
      "mage"
    ],

    reward: {
      gold: 1000,
      exp: 250,
    },

    firstClearReward: {
      gold: 3000,
      diamond: 200,
    },

    type: "首领",

    unlock: true,
  }

];

/**
 * 获取Boss
 */
export function getBoss(id: number) {
  return bossList.find(boss => boss.id === id);
}

/**
 * 获取已开放Boss
 */
export function getUnlockedBosses() {
  return bossList.filter(boss => boss.unlock);
}