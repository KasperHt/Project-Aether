// src/system/player.ts

import { defaultPlayer, LEVEL_EXP } from "../data/player";
import { jobs } from "../data/jobs";
import { getInstance } from "./instances";
import type {
  Equipment,
  EquipmentSlot,
  JobId,
  Player,
} from "../types/game";

/**
 * 当前玩家（Demo阶段内存保存）
 */
let player: Player = structuredClone(defaultPlayer);

/**
 * 获取玩家
 */
export function getPlayer(): Player {
  return player;
}

/**
 * 重置玩家
 */
export function resetPlayer() {
  player = structuredClone(defaultPlayer);
}

/**
 * 修改职业
 */
export function changeJob(job: JobId) {
  player.job = job;
  refreshPower();
}

/**
 * 设置玩家名称
 */
export function setPlayerName(name: string) {
  player.name = name;
}

/**
 * 增加金币
 */
export function addGold(value: number) {
  player.gold += value;
}

/**
 * 消耗金币
 */
export function costGold(value: number): boolean {
  if (player.gold < value) return false;

  player.gold -= value;

  return true;
}

/**
 * 增加钻石
 */
export function addDiamond(value: number) {
  player.diamond += value;
}

/**
 * 消耗体力
 */
export function costStamina(value: number): boolean {
  if (player.stamina < value) return false;

  player.stamina -= value;

  return true;
}

/**
 * 回复体力
 */
export function addStamina(value: number) {
  player.stamina += value;
}

/**
 * 增加经验
 */
export function addExp(value: number) {
  player.exp += value;

  while (player.exp >= LEVEL_EXP) {
    player.exp -= LEVEL_EXP;
    player.level++;
  }

  refreshPower();
}

/**
 * 装备装备
 *
 * 如果该部位已经穿了别的装备，会先把旧装备退回背包，
 * 而不是直接覆盖丢弃（避免装备凭空消失）。
 */
export function equip(item: Equipment) {
  if (!item.instanceId) return;

  const previousInstanceId = player.equipment[item.slot];

  if (previousInstanceId && previousInstanceId !== item.instanceId) {
    player.inventory.push(previousInstanceId);
  }

  player.equipment[item.slot] = item.instanceId;

  refreshPower();
}

/**
 * 卸下装备（退回背包）
 */
export function unequip(slot: EquipmentSlot) {
  const instanceId = player.equipment[slot];

  if (instanceId) {
    player.inventory.push(instanceId);
  }

  player.equipment[slot] = null;

  refreshPower();
}

/**
 * 获取指定部位装备
 */
export function getEquipBySlot(
  slot: EquipmentSlot
): Equipment | null {
  return getInstance(player.equipment[slot]);
}

/**
 * 获取全部已装备
 */
export function getEquippedList(): Equipment[] {
  const list: Equipment[] = [];

  Object.values(player.equipment).forEach((instanceId) => {
    const item = getInstance(instanceId);

    if (item) {
      list.push(item);
    }
  });

  return list;
}

/**
 * 战力计算
 */
export function refreshPower() {
  const job = jobs.find(
    (j) => j.id === player.job
  );

  let atk = 0;
  let def = 0;
  let hp = 0;
  let crit = 0;

  getEquippedList().forEach((item) => {
    atk += item.mainStats.atk;
    def += item.mainStats.def;
    hp += item.mainStats.hp;
    crit += item.mainStats.crit;
  });

  if (job) {
    atk += job.growth.atk * player.level;
    def += job.growth.def * player.level;
    hp += job.growth.hp * player.level;
    crit += job.growth.crit * player.level;
  }

  player.power = Math.floor(
    atk * 2 +
      def * 1.6 +
      hp * 0.2 +
      crit * 8
  );
}

/**
 * 初始化
 */
refreshPower();