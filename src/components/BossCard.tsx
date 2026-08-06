import React from "react";
import type { Boss } from "../types/game";
import { fightBoss } from "../system/battle";
import { getPlayer } from "../system/player";

type Props = {
  boss: Boss;
  onResult?: (result: any) => void;
};

export default function BossCard({
  boss,
  onResult,
}: Props) {
  const player = getPlayer();

  const win =
    player.power >= boss.recommendPower;

  const handleFight = () => {
    const result = fightBoss(boss.id);

    if (result) {
      onResult?.(result);
    }
  };

  return (
    <div style={styles.card}>

      {/* Boss名称 */}
      <div style={styles.name}>
        {boss.name}
      </div>

      {/* 等级 & 战力 */}
      <div style={styles.info}>
        <div>Lv.{boss.level}</div>
        <div>
          推荐战力 {boss.recommendPower}
        </div>
      </div>

      {/* 描述 */}
      <div style={styles.desc}>
        {boss.description}
      </div>

      {/* 掉落池 */}
      <div style={styles.pool}>
        掉落池：{boss.dropPool}
      </div>

      {/* 战斗提示 */}
      <div
        style={{
          ...styles.status,
          color: win ? "#34D399" : "#F87171",
        }}
      >
        {win ? "可挑战" : "战力不足"}
      </div>

      {/* 挑战按钮 */}
      <button
        style={styles.button}
        onClick={handleFight}
      >
        挑战Boss
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {

  card: {
    background: "#111827",
    padding: 16,
    borderRadius: 12,
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: 700,
    color: "#FBBF24",
  },

  info: {
    fontSize: 12,
    color: "#9CA3AF",
    display: "flex",
    justifyContent: "space-between",
  },

  desc: {
    fontSize: 12,
    color: "#D1D5DB",
  },

  pool: {
    fontSize: 11,
    color: "#60A5FA",
  },

  status: {
    fontSize: 12,
    fontWeight: 600,
  },

  button: {
    marginTop: 6,
    padding: "8px 12px",
    background: "#3B82F6",
    border: "none",
    borderRadius: 6,
    color: "#fff",
    cursor: "pointer",
  },
};