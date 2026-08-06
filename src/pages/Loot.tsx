import { useState } from "react";
import Layout from "../components/Layout";

import { bossDrop } from "../system/drop";
import { bossList } from "../data/bosses";
import { getInventory } from "../system/inventory";

export default function Loot() {
  const [inventory, setInventory] = useState(() => getInventory());

  // 演示用：从Boss列表中随机取一个当作掉落来源
  const pickRandomBoss = () =>
    bossList[Math.floor(Math.random() * bossList.length)];

  const handleDrop = () => {
    const boss = pickRandomBoss();
    const item = bossDrop(boss.id);

    if (item) {
      setInventory((prev) => [...prev, item]);
    }
  };

  const handleBoss = () => {
    const boss = pickRandomBoss();
    const item = bossDrop(boss.id);

    if (item) {
      setInventory((prev) => [...prev, item]);
    }
  };

  return (
    <Layout title="掉落系统">
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={handleDrop}>普通掉落</button>
        <button onClick={handleBoss}>Boss掉落</button>
      </div>

      <h3 style={{ marginTop: 20 }}>背包</h3>

      <div style={{ display: "grid", gap: 10 }}>
        {inventory.map((item) => (
          <div key={item.instanceId} style={styles.card}>
            <div>{item.name}</div>
            <div style={{ fontSize: 12, opacity: 0.7 }}>
              {item.rarity} · {item.slot}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}

const styles: Record<string, any> = {
  card: {
    padding: 12,
    borderRadius: 10,
    background: "#1A1D24",
    color: "#fff",
  },
};