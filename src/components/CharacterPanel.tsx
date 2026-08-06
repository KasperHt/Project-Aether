import React from "react";
import { getPlayer } from "../system/player";
import { jobs } from "../data/jobs";
import { getEquippedList } from "../system/player";

export default function CharacterPanel() {
  const player = getPlayer();
  const job = jobs.find(j => j.id === player.job);

  const equipped = getEquippedList();

  return (
    <div style={styles.panel}>

      {/* 玩家基础信息 */}
      <div style={styles.top}>
        <div style={styles.name}>
          {player.name}
        </div>

        <div style={styles.job}>
          {job?.name} · {job?.title}
        </div>

        <div style={styles.power}>
          战力 {player.power}
        </div>
      </div>

      {/* 属性区 */}
      <div style={styles.stats}>
        <div>等级：{player.level}</div>
        <div>金币：{player.gold}</div>
        <div>钻石：{player.diamond}</div>
        <div>体力：{player.stamina}</div>
      </div>

      {/* 装备概览 */}
      <div style={styles.equipment}>
        <div style={styles.subTitle}>
          当前装备
        </div>

        <div style={styles.grid}>
          {equipped.map((item) => (
            <div key={item.instanceId ?? item.id} style={styles.item}>
              <div style={styles.itemName}>
                {item.name}
              </div>

              <div style={styles.itemSlot}>
                {item.slot}
              </div>

              <div style={styles.itemRarity}>
                {item.rarity}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 职业信息 */}
      <div style={styles.jobBox}>
        <div style={styles.subTitle}>
          职业定位
        </div>

        <div style={styles.desc}>
          {job?.description}
        </div>

        <div style={styles.desc2}>
          {job?.design}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {

  panel: {
    background: "#111827",
    padding: 20,
    borderRadius: 12,
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },

  top: {
    borderBottom: "1px solid #374151",
    paddingBottom: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: 700,
  },

  job: {
    color: "#9CA3AF",
    marginTop: 4,
  },

  power: {
    marginTop: 8,
    fontSize: 18,
    color: "#FBBF24",
    fontWeight: 700,
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 6,
    color: "#D1D5DB",
  },

  equipment: {
    marginTop: 10,
  },

  subTitle: {
    fontSize: 14,
    color: "#93C5FD",
    marginBottom: 8,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 8,
  },

  item: {
    background: "#1F2937",
    padding: 10,
    borderRadius: 8,
  },

  itemName: {
    fontWeight: 600,
  },

  itemSlot: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  itemRarity: {
    fontSize: 12,
    color: "#F59E0B",
  },

  jobBox: {
    borderTop: "1px solid #374151",
    paddingTop: 12,
  },

  desc: {
    fontSize: 13,
    color: "#D1D5DB",
    marginBottom: 6,
  },

  desc2: {
    fontSize: 12,
    color: "#9CA3AF",
  },
};