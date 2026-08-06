import React, { useState } from "react";
import Layout from "../components/Layout";
import EquipmentCard from "../components/EquipmentCard";
import DetailPanel from "../components/DetailPanel";

import { getInventory, equipFromInventory } from "../system/inventory";
import type { Equipment } from "../types/game";

export default function InventoryPage() {
  const [selected, setSelected] =
    useState<Equipment | null>(null);

  const inventory = getInventory();

  /**
   * 一键装备
   */
  const handleEquip = (item: Equipment) => {
    if (!item.instanceId) return;

    equipFromInventory(item.instanceId);
    setSelected(item);
  };

  return (
    <Layout title="背包系统">

      <div style={styles.container}>

        {/* 左侧：背包列表 */}
        <div style={styles.left}>

          <div style={styles.title}>
            背包 ({inventory.length})
          </div>

          {inventory.length === 0 ? (
            <div style={styles.empty}>
              背包为空
            </div>
          ) : (
            <div style={styles.grid}>
              {inventory.map((item) => (
                <div
                  key={item.instanceId}
                  onClick={() => setSelected(item)}
                >
                  <div onDoubleClick={() => handleEquip(item)}>
                    <EquipmentCard item={item} />
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* 右侧：详情 */}
        <div style={styles.right}>

          <div style={styles.title}>
            装备详情
          </div>

          {selected ? (
            <DetailPanel item={selected} />
          ) : (
            <div style={styles.empty}>
              点击装备查看详情
            </div>
          )}

          {/* 操作按钮 */}
          {selected && (
            <button
              style={styles.button}
              onClick={() =>
                handleEquip(selected)
              }
            >
              一键装备
            </button>
          )}

        </div>

      </div>

    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {

  container: {
    display: "grid",
    gridTemplateColumns: "1fr 320px",
    gap: 16,
  },

  left: {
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

  button: {
    marginTop: 10,
    width: "100%",
    padding: "10px",
    background: "#3B82F6",
    border: "none",
    borderRadius: 6,
    color: "#fff",
    cursor: "pointer",
  },
};