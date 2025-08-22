import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import ThreeCube from "./ThreeCube";

export default function App() {
  return (
    <div className="clean-wrap">
      <Canvas
        className="canvas"
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[6, 6, 6]} intensity={0.6} />
        <pointLight position={[0, 0, 5]} intensity={0.9} color={"#00ff66"} />

        <ThreeCube />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.7}
          dampingFactor={0.1}
          target={[0, 0, 0]}
        />

        <Stars radius={30} depth={40} count={600} factor={2} fade />
      </Canvas>
    </div>
  );
}
