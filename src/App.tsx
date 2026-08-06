import React, { useState } from "react";

import Home from "./pages/Home";
import EquipmentPage from "./pages/Equipment";
import InventoryPage from "./pages/Inventory";
import ReinforcePage from "./pages/Reinforce";
import LootPage from "./pages/Loot";
import DesignPage from "./pages/Design";

/**
 * 简易路由系统（无需react-router）
 */
type Page =
  | "home"
  | "equipment"
  | "inventory"
  | "reinforce"
  | "loot"
  | "design";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home />;

      case "equipment":
        return <EquipmentPage />;

      case "inventory":
        return <InventoryPage />;

      case "reinforce":
        return <ReinforcePage />;

      case "loot":
        return <LootPage />;

      case "design":
        return <DesignPage />;

      default:
        return <Home />;
    }
  };

  return (
    <div style={styles.app}>

      {/* 顶部导航 */}
      <div style={styles.nav}>
        <button onClick={() => setPage("home")}>
          冒险大厅
        </button>

        <button onClick={() => setPage("equipment")}>
          装备图鉴
        </button>

        <button onClick={() => setPage("inventory")}>
          背包
        </button>

        <button onClick={() => setPage("reinforce")}>
          强化
        </button>

        <button onClick={() => setPage("loot")}>
          掉落系统
        </button>

        <button onClick={() => setPage("design")}>
          设计说明
        </button>
      </div>

      {/* 页面内容 */}
      <div style={styles.content}>
        {renderPage()}
      </div>

    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {

  app: {
    minHeight: "100vh",
    background: "#0B0F1A",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
  },

  nav: {
    height: 50,
    display: "flex",
    gap: 10,
    alignItems: "center",
    padding: "0 12px",
    background: "#0F172A",
    borderBottom: "1px solid #1F2937",
  },

  content: {
    flex: 1,
    padding: 16,
  },
};