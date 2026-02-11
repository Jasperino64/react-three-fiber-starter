// components/SceneContainer.tsx
"use client"; // If using App Router, this is a client component

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";

const SceneContainer = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="canvas-container"
      style={{
        backgroundColor: "var(--canvas-bg-color)",
        position: "relative", // Canvas needs a relative/absolute parent for sizing
      }}
    >
      <Canvas camera={{ position: [2, 2, 2] }}>
        <OrbitControls />
        {/* Your 3D objects go here */}
        <color attach="background" args={["var(--canvas-bg-color)"]} />{" "}
        {/* Use the variable for R3F background */}
        {/* ... other scene components ... */}
        {children}
      </Canvas>
    </div>
  );
};

export default SceneContainer;
