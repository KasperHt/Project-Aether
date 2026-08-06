import React, { useState } from "react";
import Layout from "../components/Layout";
import EquipmentCard from "../components/EquipmentCard";
import DetailPanel from "../components/DetailPanel";

import { getInventory } from "../system/inventory";
import {
  reinforceEquipment,
  getReinforceRate,
  getReinforceCost,
} from "../system/reinforce";

import type { Equipment } from "../types/game";

export default function ReinforcePage() {
  const [selected, setSelected] =
    useState<Equipment | null>(null);

  const [log, setLog] = useState<string>("");

  const inventory = getInventory();

  /**
   * 强化操作
   */
  const handleReinforce = (item: Equipment) => {
    if (!item.instanceId) return;

    const result = reinforceEquipment(item.instanceId);

    if (result.success) {
      setLog(
        `强化成功 +${result.level}`
      );
    } else {
      setLog("强化失败（等级回退）");
    }

    if (result.item) {
      setSelected({ ...result.item });
    }
  };

  return (
    <Layout title="强化系统">

      <div style={styles.container}>

        {/* 左侧：装备列表 */}
        <div style={styles.left}>

          <div style={styles.title}>
            可强化装备
          </div>

          {inventory.length === 0 ? (
            <div style={styles.empty}>
              背包为空，先去挑战Boss获取装备吧
            </div>
          ) : (
            <div style={styles.grid}>
              {inventory.map((item) => (
                <div
                  key={item.instanceId}
                  onClick={() => setSelected(item)}
                >
                  <EquipmentCard item={item} />
                </div>
              ))}
            </div>
          )}

        </div>

        {/* 右侧：强化面板 */}
        <div style={styles.right}>

          <div style={styles.title}>
            强化面板
          </div>

          {selected ? (
            <>
              <DetailPanel item={selected} />

              <div style={styles.infoBox}>

                <div>
                  成功率：{Math.floor(
                    getReinforceRate(
                      selected.reinforce
                    ) * 100
                  )}
                  %
                </div>

                <div>
                  消耗金币：{getReinforceCost(
                    selected.reinforce
                  )}
                </div>

              </div>

              <button
                style={styles.button}
                onClick={() =>
                  handleReinforce(selected)
                }
              >
                强化装备
              </button>

              {log && (
                <div style={styles.log}>
                  {log}
                </div>
              )}
            </>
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
    gridTemplateColumns: "1fr 360px",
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

  infoBox: {
    marginTop: 10,
    padding: 10,
    background: "#111827",
    borderRadius: 8,
    fontSize: 12,
    color: "#D1D5DB",
  },

  button: {
    marginTop: 10,
    width: "100%",
    padding: "10px",
    background: "#F59E0B",
    border: "none",
    borderRadius: 6,
    color: "#000",
    fontWeight: 700,
    cursor: "pointer",
  },

  log: {
    marginTop: 10,
    fontSize: 12,
    color: "#34D399",
  },

  empty: {
    color: "#6B7280",
    fontSize: 12,
    padding: 10,
  },
};