import { ElementRef, Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";

/**
 * A 3D "journey" behind the whole page: glowing shapes float along a vertical path and
 * the camera travels down through them as the visitor scrolls. It also turns a little with
 * the mouse, and the shapes spin faster while the page is moving.
 *
 * The scroll position is read inside the render loop (no React re-render per frame).
 */

/** How far (in 3D units) the camera travels from the top to the bottom of the page. */
const DEPTH = 60;

type TShape = {
  kind: "ico" | "torus" | "knot" | "octa" | "dodeca";
  position: [number, number, number];
  scale: number;
  color: string;
  wireframe: boolean;
  speed: number;
};

const COLORS = ["#915eff", "#22d3ee", "#ec4899", "#34d399", "#a78bfa"];

/** A fixed pseudo-random sequence, so the layout is the same on every visit. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const buildShapes = (count: number): TShape[] => {
  const rand = seeded(42);
  const kinds: TShape["kind"][] = ["ico", "torus", "knot", "octa", "dodeca"];
  return Array.from({ length: count }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1; // alternate left / right so the text column stays clear
    return {
      kind: kinds[i % kinds.length],
      position: [
        // Pushed out towards the page edges, so they frame the content instead of sitting behind it.
        side * (5 + rand() * 2.4),
        -4 - (i / count) * (DEPTH - 6) - rand() * 2,
        -2 - rand() * 4,
      ],
      scale: 0.35 + rand() * 0.45,
      color: COLORS[i % COLORS.length],
      wireframe: rand() > 0.45,
      speed: 0.2 + rand() * 0.5,
    };
  });
};

const Geometry = ({ kind }: { kind: TShape["kind"] }) => {
  switch (kind) {
    case "torus":
      return <torusGeometry args={[1, 0.32, 16, 48]} />;
    case "knot":
      return <torusKnotGeometry args={[0.8, 0.26, 96, 12]} />;
    case "octa":
      return <octahedronGeometry args={[1.1, 0]} />;
    case "dodeca":
      return <dodecahedronGeometry args={[1, 0]} />;
    default:
      return <icosahedronGeometry args={[1, 0]} />;
  }
};

/** Shared between the frame loop of every shape: how fast the page is scrolling. */
const scrollState = { progress: 0, velocity: 0 };

const Shape = ({ shape }: { shape: TShape }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_state, delta) => {
    if (!ref.current) return;
    const boost = 1 + Math.min(Math.abs(scrollState.velocity) * 6, 8);
    ref.current.rotation.x += delta * shape.speed * boost;
    ref.current.rotation.y += delta * shape.speed * 0.8 * boost;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={shape.position} scale={shape.scale}>
        <Geometry kind={shape.kind} />
        <meshStandardMaterial
          color={shape.color}
          emissive={shape.color}
          emissiveIntensity={shape.wireframe ? 0.6 : 0.25}
          wireframe={shape.wireframe}
          metalness={0.6}
          roughness={0.25}
          transparent
          opacity={shape.wireframe ? 0.35 : 0.45}
        />
      </mesh>
    </Float>
  );
};

/** A liquid blob that follows the camera down the page and shifts colour section by section. */
const Blob = () => {
  const ref = useRef<THREE.Mesh>(null);
  const material = useRef<ElementRef<typeof MeshDistortMaterial>>(null);
  const colors = useMemo(() => COLORS.map((c) => new THREE.Color(c)), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  useFrame(({ camera }, delta) => {
    if (!ref.current || !material.current) return;
    ref.current.position.y = camera.position.y - 0.5;
    ref.current.rotation.y += delta * 0.15;
    ref.current.rotation.z += delta * 0.05;

    // Blend between the palette colours along the page.
    const t = scrollState.progress * (colors.length - 1);
    const i = Math.min(Math.floor(t), colors.length - 2);
    tmp.copy(colors[i]).lerp(colors[i + 1], t - i);
    material.current.color.lerp(tmp, 0.08);
    material.current.emissive.lerp(tmp, 0.08);
    material.current.distort = THREE.MathUtils.lerp(
      material.current.distort,
      0.35 + Math.min(Math.abs(scrollState.velocity) * 4, 0.35),
      0.08
    );
  });

  return (
    // Smaller, further back and more see-through: a soft glow at the edge, not a shape behind the text.
    <mesh ref={ref} position={[6.4, 0, -10]} scale={2}>
      <icosahedronGeometry args={[1, 24]} />
      <MeshDistortMaterial
        ref={material}
        color={COLORS[0]}
        emissive={COLORS[0]}
        emissiveIntensity={0.15}
        roughness={0.15}
        metalness={0.4}
        distort={0.35}
        speed={1.6}
        transparent
        opacity={0.3}
      />
    </mesh>
  );
};

/** Moves the camera with the scroll position and the mouse. */
const CameraRig = () => {
  const { camera } = useThree();
  const last = useRef(0);
  useFrame(({ pointer }, delta) => {
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(window.scrollY / max, 1);
    scrollState.velocity = THREE.MathUtils.lerp(
      scrollState.velocity,
      (progress - last.current) / Math.max(delta, 0.001),
      0.1
    );
    last.current = progress;
    scrollState.progress = progress;

    const targetY = -progress * DEPTH;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.8, 0.05);
    // A slight roll while scrolling, which sells the sense of motion.
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, scrollState.velocity * 0.6, 0.06);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, pointer.y * 0.06, 0.05);
  });
  return null;
};

const Particles = ({ count }: { count: number }) => {
  const positions = useMemo(() => {
    const rand = seeded(7);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 22;
      arr[i * 3 + 1] = 4 - rand() * (DEPTH + 10);
      arr[i * 3 + 2] = -rand() * 12;
    }
    return arr;
  }, [count]);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#c4b5fd" transparent opacity={0.5} depthWrite={false} />
    </points>
  );
};

const ScrollScene = ({ isMobile }: { isMobile: boolean }) => {
  const shapes = useMemo(() => buildShapes(isMobile ? 9 : 18), [isMobile]);
  return (
    <CanvasErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "low-power" }}
        // The canvas lets clicks through to the page; the mouse is read from the whole page instead.
        eventSource={document.body}
        eventPrefix="client"
      >
        <Suspense fallback={null}>
          {/* Directional lights light the whole path evenly, wherever the camera is. */}
          <ambientLight intensity={0.35} />
          <directionalLight position={[6, 4, 6]} intensity={2.2} color="#915eff" />
          <directionalLight position={[-6, -2, 4]} intensity={1.6} color="#22d3ee" />
          <CameraRig />
          <Blob />
          {shapes.map((shape, i) => (
            <Shape key={i} shape={shape} />
          ))}
          <Particles count={isMobile ? 300 : 800} />
        </Suspense>
      </Canvas>
    </CanvasErrorBoundary>
  );
};

export default ScrollScene;
