import React from "react";
import type { Equipment } from "../types/game";
import { getPlayer } from "../system/player";

type Props = {
  item: Equipment;
};

export default function DetailPanel({ item }: Props) {
  const player = getPlayer();

  /**
   * 简易战力估算（用于展示）
   */
  const power =
    item.mainStats.atk * 2 +
    item.mainStats.def * 1.5 +
    item.mainStats.hp * 0.2 +
    item.mainStats.crit * 8 +
    item.reinforce * 20;

  /**
   * 职业匹配度
   */
  const match = item.recommendJobs.includes(player.job)
    ? "推荐装备"
    : "可用装备";

  return (
    <div style={styles.panel}>

      {/* 名称 + 品质 */}
      <div style={styles.header}>
        <div style={styles.name}>{item.name}</div>

        <div style={styles.rarity}>
          {item.rarity}
        </div>
      </div>

      {/* 基础信息 */}
      <div style={styles.info}>
        <div>部位：{item.slot}</div>
        <div>强化：+{item.reinforce}</div>
        <div>来源：{item.source}</div>
      </div>

      {/* 战力分析 */}
      <div style={styles.powerBox}>
        <div style={styles.powerLabel}>
          参考战力
        </div>

        <div style={styles.powerValue}>
          {Math.floor(power)}
        </div>
      </div>

      {/* 属性 */}
      <div style={styles.stats}>
        <div>攻击 +{item.mainStats.atk}</div>
        <div>防御 +{item.mainStats.def}</div>
        <div>生命 +{item.mainStats.hp}</div>
        <div>暴击 +{item.mainStats.crit}</div>
      </div>

      {/* 标签 */}
      <div style={styles.tags}>
        {item.tags.map((t) => (
          <span key={t} style={styles.tag}>
            {t}
          </span>
        ))}
      </div>

      {/* 职业推荐 */}
      <div style={styles.job}>
        {match}
      </div>

      {/* 设计说明（策划核心） */}
      <div style={styles.design}>
        <div style={styles.subTitle}>
          策划设计说明
        </div>

        <div>
          {item.design}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {

  panel: {
    background: "#0F172A",
    padding: 16,
    borderRadius: 12,
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
  },

  name: {
    fontSize: 18,
    fontWeight: 700,
  },

  rarity: {
    color: "#FBBF24",
    fontWeight: 700,
  },

  info: {
    fontSize: 12,
    color: "#9CA3AF",
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },

  powerBox: {
    background: "#111827",
    padding: 10,
    borderRadius: 8,
  },

  powerLabel: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  powerValue: {
    fontSize: 22,
    fontWeight: 700,
    color: "#FBBF24",
  },

  stats: {
    fontSize: 12,
    color: "#D1D5DB",
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 4,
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

  job: {
    fontSize: 12,
    color: "#60A5FA",
    fontWeight: 600,
  },

  design: {
    borderTop: "1px solid #1F2937",
    paddingTop: 10,
    fontSize: 12,
    color: "#CBD5E1",
  },

  subTitle: {
    fontSize: 11,
    color: "#94A3B8",
    marginBottom: 4,
  },
};