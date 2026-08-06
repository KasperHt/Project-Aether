// src/data/equipment.ts

import type {
  Equipment,
  EquipmentSlot,
  EquipmentRarity,
} from "../types/game";

/**
 * 创建装备（统一工厂函数）
 */
function createEquipment(
  id: number,
  name: string,
  slot: EquipmentSlot,
  rarity: EquipmentRarity,
  atk: number,
  def: number,
  hp: number,
  crit: number,
  recommendJobs: ("warrior" | "assassin" | "mage")[],
  tags: string[],
  source: string,
  design: string
): Equipment {
  return {
    id,
    name,
    slot,
    rarity,

    level: 1,

    reinforce: 0,

    mainStats: {
      atk,
      def,
      hp,
      crit,
    },

    subStats: [],

    recommendJobs,

    tags,

    source,

    design,
  };
}

export const equipmentList: Equipment[] = [

/* ===========================
   武器
=========================== */

createEquipment(
1,
"影刃",
"武器",
"史诗",
120,
0,
0,
10,
["assassin"],
["输出","暴击"],
"影之残像",
"刺客毕业武器，突出爆发能力。"
),

createEquipment(
2,
"骑士巨剑",
"武器",
"史诗",
90,
25,
120,
0,
["warrior"],
["坦克","防御"],
"钢铁巨像",
"战士主武器，提高攻防能力。"
),

createEquipment(
3,
"元素法杖",
"武器",
"史诗",
130,
0,
40,
5,
["mage"],
["法术","输出"],
"元素领主",
"法师核心武器。"
),

/* ===========================
   头肩
=========================== */

createEquipment(
4,
"钢铁头肩",
"头肩",
"稀有",
0,
40,
180,
0,
["warrior"],
["防御"],
"钢铁巨像",
"提高前排坦度。"
),

/* ===========================
   上衣
=========================== */

createEquipment(
5,
"钢铁护甲",
"上衣",
"稀有",
0,
80,
350,
0,
["warrior"],
["坦克"],
"钢铁巨像",
"提高防御能力。"
),

/* ===========================
   腰带
=========================== */

createEquipment(
6,
"守护腰带",
"腰带",
"稀有",
0,
35,
220,
0,
["warrior"],
["生命"],
"钢铁巨像",
"增加生命值。"
),

/* ===========================
   裤子
=========================== */

createEquipment(
7,
"骑士护腿",
"裤子",
"稀有",
0,
45,
200,
0,
["warrior"],
["防御"],
"钢铁巨像",
"增强承伤能力。"
),

/* ===========================
   鞋子
=========================== */

createEquipment(
8,
"疾风战靴",
"鞋子",
"史诗",
20,
15,
80,
4,
["assassin"],
["机动"],
"影之残像",
"提高暴击与机动。"
),

/* ===========================
   手镯
=========================== */

createEquipment(
9,
"力量手镯",
"手镯",
"稀有",
35,
0,
80,
2,
["warrior"],
["力量"],
"远古遗迹",
"提高基础攻击。"
),

/* ===========================
   项链
=========================== */

createEquipment(
10,
"元素项链",
"项链",
"史诗",
45,
0,
60,
5,
["mage"],
["法术"],
"元素领主",
"提高法术输出。"
),

/* ===========================
   戒指
=========================== */

createEquipment(
11,
"星辉戒指",
"戒指",
"史诗",
20,
0,
0,
12,
["assassin","mage"],
["暴击"],
"星界裂隙",
"暴击型饰品。"
),

/* ===========================
   耳环
=========================== */

createEquipment(
12,
"奥术耳环",
"耳环",
"史诗",
50,
0,
30,
6,
["mage"],
["法术"],
"元素领主",
"提高法术攻击。"
),

/* ===========================
   魔法石
=========================== */

createEquipment(
13,
"元素魔法石",
"魔法石",
"传说",
70,
20,
120,
8,
["mage"],
["法术"],
"元素领主",
"法师毕业装备。"
),

/* ===========================
   辅助装备
=========================== */

createEquipment(
14,
"贤者徽章",
"辅助装备",
"传说",
45,
20,
160,
6,
["mage","warrior"],
["辅助"],
"远古神殿",
"提高综合属性。"
)

];

/**
 * 获取装备
 */
export function getEquipment(id: number) {
  return equipmentList.find(item => item.id === id);
}

/**
 * 获取指定部位装备
 */
export function getEquipmentBySlot(slot: EquipmentSlot) {
  return equipmentList.filter(item => item.slot === slot);
}

/**
 * 获取推荐职业装备
 */
export function getJobEquipments(job: "warrior" | "assassin" | "mage") {
  return equipmentList.filter(item =>
    item.recommendJobs.includes(job)
  );
}