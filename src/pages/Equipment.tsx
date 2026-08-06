import React, { useState } from "react";
import Layout from "../components/Layout";
import EquipmentCard from "../components/EquipmentCard";
import DetailPanel from "../components/DetailPanel";

import { equipmentList } from "../data/equipment";
import type { Equipment } from "../types/game";

export default function EquipmentPage() {
  const [selected, setSelected] =
    useState<Equipment | null>(null);

  const [filter, setFilter] = useState<string>("全部");

  /**
   * 筛选装备
   */
  const filteredList = equipmentList.filter((item) => {
    if (filter === "全部") return true;
    if (filter === "武器") return item.slot === "武器";
    if (filter === "防具")
      return ["头肩", "上衣", "腰带", "裤子", "鞋子"].includes(
        item.slot
      );
    if (filter === "饰品")
      return ["手镯", "项链", "戒指", "耳环"].includes(
        item.slot
      );
    if (filter === "特殊")
      return ["魔法石", "辅助装备"].includes(item.slot);

    return true;
  });

  return (
    <Layout title="装备图鉴">

      <div style={styles.container}>

        {/* 左侧筛选 */}
        <div style={styles.left}>

          <div style={styles.title}>筛选</div>

          {["全部", "武器", "防具", "饰品", "特殊"].map(
            (type) => (
              <div
                key={type}
                onClick={() => setFilter(type)}
                style={{
                  ...styles.filter,
                  background:
                    filter === type
                      ? "#2563EB"
                      : "#111827",
                }}
              >
                {type}
              </div>
            )
          )}

        </div>

        {/* 中间装备列表 */}
        <div style={styles.center}>

          <div style={styles.title}>
            装备列表
          </div>

          <div style={styles.hint}>
            仅供浏览设计，实际获取需前往「冒险大厅」挑战Boss掉落
          </div>

          <div style={styles.grid}>
            {filteredList.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
              >
                <EquipmentCard
                  item={item}
                  actionable={false}
                />
              </div>
            ))}
          </div>

        </div>

        {/* 右侧详情 */}
        <div style={styles.right}>

          <div style={styles.title}>
            装备详情
          </div>

          {selected ? (
            <DetailPanel item={selected} />
          ) : (
            <div style={styles.empty}>
              请选择装备
            </div>
          )}

        </div>

      </div>

    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {

  container: {
    display: "grid",
    gridTemplateColumns: "200px 1fr 320px",
    gap: 16,
  },

  left: {
    background: "#0F172A",
    padding: 12,
    borderRadius: 10,
    height: "fit-content",
  },

  center: {
    background: "#0B1220",
    padding: 12,
    borderRadius: 10,
  },

  right: {
    background: "#0F172A",
    padding: 12,
    borderRadius: 10,
    height: "fit-content",
  },

  title: {
    fontSize: 14,
    color: "#93C5FD",
    marginBottom: 10,
  },

  hint: {
    fontSize: 11,
    color: "#6B7280",
    marginBottom: 10,
    marginTop: -4,
  },

  filter: {
    padding: "8px 10px",
    marginBottom: 6,
    borderRadius: 6,
    cursor: "pointer",
    color: "#fff",
    fontSize: 12,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 10,
  },

  empty: {
    color: "#6B7280",
    fontSize: 12,
    padding: 10,
  },
};