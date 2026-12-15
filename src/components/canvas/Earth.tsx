import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls, Preload, useGLTF } from "@react-three/drei";
import type { Object3D } from "three";

import CanvasLoader from "../layout/Loader";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import WhenVisible from "./WhenVisible";

const Earth = () => {
  const earth = useGLTF("./earth_hologram/scene.gltf");
  // Keep only the globe and its rings: the model's "holo room" walls showed as a black box on the page.
  // They are removed (not just hidden), so <Center> below measures the globe alone.
  useMemo(() => {
    const extras: Object3D[] = [];
    earth.scene.traverse((node) => {
      // three.js turns spaces in names into underscores ("holo room" → "holo_room").
      if (/holo[ _]?room|boards/i.test(node.name)) extras.push(node);
    });
    extras.forEach((node) => node.removeFromParent());
  }, [earth.scene]);
  return (
    // <Center> puts the middle of the globe on the point the camera looks at, so the Earth sits
    // in the middle of its box: level with the middle of the contact form.
    <Center>
      <primitive object={earth.scene} scale={1.7} />
    </Center>
  );
};

const EarthCanvas = () => {
  return (
    // At the bottom of the page: only created when the visitor scrolls near it.
    <WhenVisible className="h-full w-full">
      <CanvasErrorBoundary>
        <Canvas
          shadows
          frameloop="demand"
          // Capped at 1.5: sharper than 1 on high-DPI screens, without 2×2 the graphics memory.
          dpr={[1, 1.5]}
          camera={{
            fov: 45,
            near: 0.1,
            far: 200,
            position: [-4, 3, 6],
          }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <OrbitControls
              autoRotate
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
            <Earth />

            <Preload all />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </WhenVisible>
  );
};

export default EarthCanvas;
