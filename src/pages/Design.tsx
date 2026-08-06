import React from "react";
import Layout from "../components/Layout";

const sections = [
  {
    title: "项目定位",
    content: [
      "本 Demo 用于展示游戏系统策划能力。",
      "采用 React + TypeScript 开发。",
      "模拟 RPG 装备养成系统。"
    ]
  },
  {
    title: "已实现功能",
    content: [
      "✔ 装备系统",
      "✔ 装备详情",
      "✔ 强化系统",
      "✔ Boss 掉落",
      "✔ 页面导航"
    ]
  },
  {
    title: "系统结构",
    content: [
      "equipment.ts",
      "EquipmentCard",
      "DetailPanel",
      "Equipment Page",
      "简易状态路由（App.tsx）"
    ]
  },
  {
    title: "后续规划",
    content: [
      "装备筛选",
      "装备排序",
      "强化材料",
      "强化失败保护",
      "Boss 权重掉落",
      "装备图鉴",
      "背包系统",
      "角色穿戴"
    ]
  }
];

export default function Design() {
  return (
    <Layout title="设计说明">
      <div style={styles.container}>
        {sections.map((section) => (
          <div
            key={section.title}
            style={styles.card}
          >
            <h2 style={styles.title}>{section.title}</h2>

            <ul style={styles.list}>
              {section.content.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "grid",
    gap: 20,
  },

  card: {
    background: "#1A1F2B",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 6px 18px rgba(0,0,0,.25)",
  },

  title: {
    marginBottom: 16,
    color: "#60A5FA",
  },

  list: {
    margin: 0,
    paddingLeft: 20,
    lineHeight: 2,
    color: "#D1D5DB",
  },
};