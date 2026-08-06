// src/data/dropPools.ts

import type { DropPool } from "../types/game";

/**
 * 掉落池说明
 *
 * Boss 不直接掉装备
 *
 * Boss
 *   ↓
 * DropPool
 *   ↓
 * Equipment
 *
 * 后续新增装备时，只需要修改掉落池即可。
 */

export const dropPools: DropPool[] = [
  {
    id: "shadow_pool",

    name: "影之残像掉落池",

    entries: [
      {
        equipmentId: 1,
        weight: 45,
      },

      {
        equipmentId: 8,
        weight: 20,
      },

      {
        equipmentId: 11,
        weight: 25,
      },

      {
        equipmentId: 10,
        weight: 10,
      },
    ],
  },

  {
    id: "steel_pool",

    name: "钢铁巨像掉落池",

    entries: [
      {
        equipmentId: 2,
        weight: 15,
      },

      {
        equipmentId: 4,
        weight: 20,
      },

      {
        equipmentId: 5,
        weight: 25,
      },

      {
        equipmentId: 6,
        weight: 20,
      },

      {
        equipmentId: 7,
        weight: 20,
      },
    ],
  },

  {
    id: "element_pool",

    name: "元素领主掉落池",

    entries: [
      {
        equipmentId: 3,
        weight: 30,
      },

      {
        equipmentId: 10,
        weight: 20,
      },

      {
        equipmentId: 12,
        weight: 20,
      },

      {
        equipmentId: 13,
        weight: 20,
      },

      {
        equipmentId: 14,
        weight: 10,
      },
    ],
  },
];

/**
 * 获取掉落池
 */
export function getDropPool(id: string) {
  return dropPools.find(pool => pool.id === id);
}