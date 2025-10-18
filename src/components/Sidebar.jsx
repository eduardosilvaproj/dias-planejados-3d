import React from "react";

export default function Sidebar() {
  return (
    <div style={{
      width: "250px",
      backgroundColor: "#ECEFF1",
      padding: "10px",
      overflowY: "auto"
    }}>
      <h2>Móveis</h2>
      <ul>
        <li>Sofá</li>
        <li>Mesa</li>
        <li>Armário</li>
        <li>Cama</li>
      </ul>
      <h2>Cores</h2>
      <input type="color" defaultValue="#ffffff" />
    </div>
  );
}
