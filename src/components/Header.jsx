import React from "react";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header style={{
      height: "60px",
      backgroundColor: "#0D47A1",
      display: "flex",
      alignItems: "center",
      padding: "0 20px",
      color: "white"
    }}>
      <img src={logo} alt="Dias Planejados" style={{ height: "40px", marginRight: "10px" }} />
      <h1>Editor 3D Dias Planejados</h1>
    </header>
  );
}
