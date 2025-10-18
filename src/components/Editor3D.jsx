import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box } from "@react-three/drei";

export default function Editor3D() {
  const [móveis, setMóveis] = useState([
    { id: 1, x: 0, y: 0.5, z: 0, color: "lightgray" },
    { id: 2, x: 2, y: 0.5, z: 0, color: "beige" }
  ]);

  return (
    <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <OrbitControls />
      {móveis.map((móvel) => (
        <Box
          key={móvel.id}
          position={[móvel.x, móvel.y, móvel.z]}
          onClick={() => alert(`Você clicou no móvel ${móvel.id}`)}
        >
          <meshStandardMaterial attach="material" color={móvel.color} />
        </Box>
      ))}
    </Canvas>
  );
}
