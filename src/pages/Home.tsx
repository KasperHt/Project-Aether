import React, { useState } from "react";
import Layout from "../components/Layout";
import CharacterPanel from "../components/CharacterPanel";
import BossCard from "../components/BossCard";
import DetailPanel from "../components/DetailPanel";

import { bossList } from "../data/bosses";
import type { Equipment } from "../types/game";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [selectedEquip, setSelectedEquip] =
    useState<Equipment | null>(null);

  return (
    <Layout title="冒险大厅">

      <div style={styles.grid}>

        {/* 左侧：玩家面板 */}
        <div>
          <CharacterPanel />
        </div>

        {/* 中间：Boss列表 */}
        <div>
          <div style={styles.sectionTitle}>
            可挑战Boss
          </div>

          {bossList.map((boss) => (
            <div
              key={boss.id}
              style={{ marginBottom: 12 }}
            >
              <BossCard
                boss={boss}
                onResult={(res) => {
                  setResult(res);
                }}
              />
            </div>
          ))}
        </div>

        {/* 右侧：详情 + 战斗结果 */}
        <div>

          <div style={styles.sectionTitle}>
            战斗结果
          </div>

          {result ? (
            <div style={styles.result}>
              <div>
                {result.win
                  ? "🎉 胜利"
                  : "💀 失败"}
              </div>

              <div>
                金币 +{result.rewards.gold}
              </div>

              <div>
                经验 +{result.rewards.exp}
              </div>

              <div>
                掉落数量：{result.drops.length}
              </div>

              {result.drops.length > 0 && (
                <div style={styles.dropList}>
                  {result.drops.map((drop: Equipment, i: number) => (
                    <div
                      key={`${drop.id}-${i}`}
                      style={styles.dropItem}
                      onClick={() => setSelectedEquip(drop)}
                    >
                      {drop.name}（{drop.rarity}）
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div style={styles.empty}>
              选择Boss开始战斗
            </div>
          )}

          {/* 装备详情 */}
          <div style={{ marginTop: 20 }}>
            <div style={styles.sectionTitle}>
              装备详情
            </div>

            {selectedEquip ? (
              <DetailPanel item={selectedEquip} />
            ) : (
              <div style={styles.empty}>
                点击装备查看详情
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1.2fr 1fr",
    gap: 16,
  },

  sectionTitle: {
    fontSize: 14,
    color: "#93C5FD",
    marginBottom: 8,
  },

  result: {
    background: "#111827",
    padding: 12,
    borderRadius: 8,
    color: "#fff",
    fontSize: 13,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },

  empty: {
    background: "#0F172A",
    padding: 12,
    borderRadius: 8,
    color: "#6B7280",
    fontSize: 12,
  },

  dropList: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    marginTop: 4,
  },

  dropItem: {
    fontSize: 12,
    color: "#93C5FD",
    cursor: "pointer",
  },
};