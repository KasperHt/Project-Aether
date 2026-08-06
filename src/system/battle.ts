// src/system/battle.ts

import { getBoss } from "../data/bosses";
import { bossDrop } from "./drop";
import { getPlayer, addExp, addGold } from "./player";
import { bossMultiDrop } from "./drop";

/**
 * 战斗结果
 */
export interface BattleResult {
  win: boolean;

  bossName: string;

  playerPower: number;

  bossPower: number;

  rewards: {
    gold: number;
    exp: number;
  };

  drops: any[];
}

/**
 * Boss战斗
 */
export function fightBoss(bossId: number): BattleResult | null {
  const boss = getBoss(bossId);

  if (!boss) return null;

  const player = getPlayer();

  const win = player.power >= boss.recommendPower;

  let drops: any[] = [];

  let gold = 0;
  let exp = 0;

  if (win) {
    /**
     * 胜利奖励
     */
    gold = boss.reward.gold;
    exp = boss.reward.exp;

    addGold(gold);
    addExp(exp);

    /**
     * 掉落次数（简单设计）
     */
    const dropTimes =
      player.power > boss.recommendPower * 1.5
        ? 3
        : 1;

    drops = bossMultiDrop(bossId, dropTimes);
  } else {
    /**
     * 失败奖励（安慰机制）
     */
    gold = Math.floor(boss.reward.gold * 0.2);
    exp = Math.floor(boss.reward.exp * 0.2);

    addGold(gold);
    addExp(exp);

    /**
     * 失败也有概率掉落（低概率）
     */
    const chance = Math.random();

    if (chance < 0.2) {
      const drop = bossDrop(bossId);

      if (drop) {
        drops.push(drop);
      }
    }
  }

  return {
    win,
    bossName: boss.name,
    playerPower: player.power,
    bossPower: boss.recommendPower,
    rewards: {
      gold,
      exp,
    },
    drops,
  };
}