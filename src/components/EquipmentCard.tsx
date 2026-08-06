import React from "react";
import type { Equipment } from "../types/game";
import { equipFromInventory } from "../system/inventory";
import { reinforceEquipment } from "../system/reinforce";

type Props = {
  item: Equipment;
  onSelect?: (item: Equipment) => void;
  /**
   * 是否显示"穿戴/强化"操作按钮。
   * 图鉴模板（没有instanceId，玩家未必拥有）应传false，仅展示信息；
   * 背包/已装备里的真实实例默认可操作。
   */
  actionable?: boolean;
};

const rarityColor: Record<string, string> = {
  普通: "#9CA3AF",
  稀有: "#60A5FA",
  传说: "#A855F7",
  史诗: "#FBBF24",
};

export default function EquipmentCard({
  item,
  onSelect,
  actionable = Boolean(item.instanceId),
}: Props) {
  const color = rarityColor[item.rarity] || "#fff";

  const handleEquip = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!item.instanceId) return;

    equipFromInventory(item.instanceId);
    onSelect?.(item);
  };

  const handleReinforce = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!item.instanceId) return;

    reinforceEquipment(item.instanceId);
    onSelect?.(item);
  };

  return (
    <div
      style={{
        ...styles.card,
        borderColor: color,
      }}
      onClick={() => onSelect?.(item)}
    >

      {/* 名称 */}
      <div style={{ color, fontWeight: 700 }}>
        {item.name}
      </div>

      {/* 部位 */}
      <div style={styles.slot}>
        {item.slot}
      </div>

      {/* 强化等级 */}
      <div style={styles.level}>
        +{item.reinforce}
      </div>

      {/* 属性 */}
      <div style={styles.stats}>
        <div>ATK {item.mainStats.atk.toFixed(0)}</div>
        <div>DEF {item.mainStats.def.toFixed(0)}</div>
        <div>HP {item.mainStats.hp.toFixed(0)}</div>
        <div>CRIT {item.mainStats.crit.toFixed(1)}</div>
      </div>

      {/* 标签 */}
      <div style={styles.tags}>
        {item.tags.map((tag) => (
          <span key={tag} style={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      {/* 操作按钮 */}
      {actionable && (
        <div style={styles.actions}>
          <button onClick={handleEquip}>
            穿戴
          </button>

          <button onClick={handleReinforce}>
            强化
          </button>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {

  card: {
    background: "#111827",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #374151",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },

  slot: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  level: {
    color: "#FBBF24",
    fontWeight: 700,
  },

  stats: {
    fontSize: 12,
    color: "#D1D5DB",
  },

  tags: {
    display: "flex",
    gap: 6,
    flexWrap: "wrap",
  },

  tag: {
    fontSize: 10,
    padding: "2px 6px",
    background: "#1F2937",
    borderRadius: 6,
    color: "#9CA3AF",
  },

  actions: {
    marginTop: 6,
    display: "flex",
    gap: 6,
  },
};