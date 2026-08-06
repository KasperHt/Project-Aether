// src/components/Layout.tsx

import React from "react";

type Props = {
  title: string;
  children: React.ReactNode;
};

export default function Layout({ title, children }: Props) {
  return (
    <div style={styles.page}>
      {/* 顶部栏 */}
      <div style={styles.header}>
        <div style={styles.logo}>⚔ Project Aether</div>
        <div style={styles.title}>{title}</div>
      </div>

      {/* 内容区 */}
      <div style={styles.content}>{children}</div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#0B0F1A",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
  },

  header: {
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    borderBottom: "1px solid #1F2937",
    background: "#0F172A",
  },

  logo: {
    fontWeight: 700,
    color: "#60A5FA",
  },

  title: {
    fontSize: 16,
    color: "#E5E7EB",
  },

  content: {
    flex: 1,
    padding: 24,
  },
};