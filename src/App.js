import React from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Editor3D from "./components/Editor3D";
import "./App.css";

function App() {
  return (
    <div className="App" style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header />
        <Editor3D />
      </div>
    </div>
  );
}

export default App;
