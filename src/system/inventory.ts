// src/system/inventory.ts

import type { Equipment } from "../types/game";
import { equip, getPlayer } from "./player";
import { createInstance, getInstance, removeInstance } from "./instances";

/**
 * 获取背包（装备对象，均为独立实例）
 */
export function getInventory(): Equipment[] {
  const player = getPlayer();

  return player.inventory
    .map((instanceId) => getInstance(instanceId))
    .filter((item): item is Equipment => item !== null);
}

/**
 * 添加装备到背包
 *
 * 传入的是图鉴模板ID（equipmentId），内部会创建一份独立的装备实例，
 * 返回这个新实例（供调用方展示"掉落了什么"），失败返回null。
 */
export function addItem(equipmentId: number): Equipment | null {
  const instance = createInstance(equipmentId);

  if (!instance || !instance.instanceId) {
    return null;
  }

  const player = getPlayer();

  player.inventory.push(instance.instanceId);

  return instance;
}

/**
 * 批量添加装备（按图鉴模板ID）
 */
export function addItems(equipmentIds: number[]): Equipment[] {
  return equipmentIds
    .map(addItem)
    .filter((item): item is Equipment => item !== null);
}

/**
 * 删除背包装备（按instanceId）
 */
export function removeItem(instanceId: string): boolean {
  const player = getPlayer();

  const index = player.inventory.indexOf(instanceId);

  if (index === -1) {
    return false;
  }

  player.inventory.splice(index, 1);

  return true;
}

/**
 * 是否拥有该装备实例
 */
export function hasItem(instanceId: string): boolean {
  return getPlayer().inventory.includes(instanceId);
}

/**
 * 装备到角色
 *
 * 成功：
 * 1. 从背包删除
 * 2. 穿戴到对应部位（原来该部位的装备会自动退回背包）
 */
export function equipFromInventory(instanceId: string): boolean {
  const item = getInstance(instanceId);

  if (!item) {
    return false;
  }

  if (!removeItem(instanceId)) {
    return false;
  }

  equip(item);

  return true;
}

/**
 * 清空背包（连同实例一起释放）
 */
export function clearInventory() {
  const player = getPlayer();

  player.inventory.forEach(removeInstance);
  player.inventory.length = 0;
}

/**
 * 获取背包数量
 */
export function getInventoryCount(): number {
  return getPlayer().inventory.length;
}

/**
 * 根据部位筛选
 */
export function getInventoryBySlot(slot: Equipment["slot"]) {
  return getInventory().filter(
    (item) => item.slot === slot
  );
}

/**
 * 根据品质筛选
 */
export function getInventoryByRarity(
  rarity: Equipment["rarity"]
) {
  return getInventory().filter(
    (item) => item.rarity === rarity
  );
}

/**
 * 根据职业筛选
 */
export function getInventoryByJob(job: "warrior" | "assassin" | "mage") {
  return getInventory().filter((item) =>
    item.recommendJobs.includes(job)
  );
}
