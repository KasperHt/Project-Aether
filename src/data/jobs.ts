// src/data/jobs.ts

import type { JobId } from "../types/game";

export interface Job {

  id: JobId;

  /** 职业名称 */
  name: string;

  /** 称号 */
  title: string;

  /** 简介 */
  description: string;

  /** 主成长属性 */
  mainStat: "atk" | "def" | "hp" | "crit";

  /** 推荐装备标签 */
  recommendTags: string[];

  /** 推荐装备部位 */
  recommendSlots: string[];

  /** 每级成长 */
  growth: {
    atk: number;
    def: number;
    hp: number;
    crit: number;
  };

  /** 策划设计说明 */
  design: string;
}

export const jobs: Job[] = [

  {
    id: "warrior",

    name: "战士",

    title: "钢铁守护者",

    description:
      "拥有最高生存能力，适合作为团队前排。",

    mainStat: "def",

    recommendTags: [
      "坦克",
      "防御",
      "生命"
    ],

    recommendSlots: [
      "武器",
      "头肩",
      "上衣",
      "腰带",
      "裤子",
      "鞋子"
    ],

    growth: {
      atk: 3,
      def: 6,
      hp: 50,
      crit: 0.2,
    },

    design:
      "强调高防御与生命成长，引导玩家优先收集重甲装备。"
  },

  {
    id: "assassin",

    name: "刺客",

    title: "暗影猎手",

    description:
      "拥有最高爆发能力，依赖暴击快速击败敌人。",

    mainStat: "crit",

    recommendTags: [
      "暴击",
      "爆发",
      "输出"
    ],

    recommendSlots: [
      "武器",
      "戒指",
      "项链",
      "耳环"
    ],

    growth: {
      atk: 5,
      def: 2,
      hp: 25,
      crit: 0.8,
    },

    design:
      "通过暴击成长形成高风险高收益玩法。"
  },

  {
    id: "mage",

    name: "法师",

    title: "元素掌控者",

    description:
      "远程持续输出职业，通过技能造成大量伤害。",

    mainStat: "atk",

    recommendTags: [
      "法术",
      "元素",
      "输出"
    ],

    recommendSlots: [
      "武器",
      "耳环",
      "项链",
      "魔法石",
      "辅助装备"
    ],

    growth: {
      atk: 6,
      def: 2,
      hp: 20,
      crit: 0.4,
    },

    design:
      "依赖攻击成长与法系装备，形成持续输出体系。"
  }

];

/**
 * 获取职业
 */
export function getJob(id: JobId) {
  return jobs.find(job => job.id === id);
}