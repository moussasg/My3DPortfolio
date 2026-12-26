import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import { random } from "maath";
import { TypedArray } from "three";
import * as THREE from 'three';
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";
import WhenVisible from "./WhenVisible";

const Stars = (props: any) => { //fdsfds
  const ref = useRef<THREE.Points>();
  const [sphere] = useState<TypedArray>(() =>
    random.inSphere(new Float32Array(5001), { radius: 1.2 })
  );

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#f272c8"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-screen w-full overflow-hidden" aria-hidden="true">
      {/* One ambient field stays behind the full portfolio as visitors move between sections. */}
      <WhenVisible className="h-full w-full">
        <CanvasErrorBoundary>
          <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]} gl={{ alpha: true, powerPreference: "low-power" }}>
            <Suspense fallback={null}>
              <Stars />
            </Suspense>

            <Preload all />
          </Canvas>
        </CanvasErrorBoundary>
      </WhenVisible>
    </div>
  );
};

export default StarsCanvas;
