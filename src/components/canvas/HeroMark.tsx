import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

import { config } from "../../constants/config";
import { setCvRole, useCvRole } from "../../utils/cvRole";
import { heroBurstElapsed } from "../../utils/heroBurst";
import { CanvasErrorBoundary } from "./CanvasErrorBoundary";

/**
 * The hero's 3D piece: the ‹M› logo as a glass tile, with the four roles orbiting it.
 * Picking a CV role in the hero swings that role to the front and lights it up.
 * Everything is built in code: no model file to download.
 */

const TILE = 2; // side of the tile, in 3D units
const DEPTH = 0.34;
const S = TILE / 46; // logo.svg units (a 46-unit tile) → 3D units
const FRONT = DEPTH / 2 + 0.03;
const RADIUS = 2.2; // orbit of the role chips
// The orbit leans well towards the visitor: the front chip sits under the tile and the back one
// above it, so all four roles stay readable and none hides behind the logo.
const TILT = 0.72;

/** A point of logo.svg (48 × 48, y down) on the front face of the tile. */
const p = (x: number, y: number) => new THREE.Vector3((x - 24) * S, (24 - y) * S, FRONT);

const UP = new THREE.Vector3(0, 1, 0);

/** A rounded stroke through the points, made of capsules (round caps and joints, like the SVG). */
const Stroke = ({ points, radius, material }: { points: THREE.Vector3[]; radius: number; material: THREE.Material }) => {
  const segments = useMemo(
    () =>
      points.slice(1).map((end, i) => {
        const start = points[i];
        const dir = end.clone().sub(start);
        return {
          length: dir.length(),
          position: start.clone().add(end).multiplyScalar(0.5),
          quaternion: new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()),
        };
      }),
    [points]
  );
  return (
    <>
      {segments.map((s, i) => (
        <mesh key={i} position={s.position} quaternion={s.quaternion} material={material}>
          <capsuleGeometry args={[radius, s.length, 6, 16]} />
        </mesh>
      ))}
    </>
  );
};

/** A soft violet halo behind the tile (a radial gradient drawn once on a small canvas). */
const useGlowTexture = () =>
  useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(145, 94, 255, 0.55)");
    g.addColorStop(0.45, "rgba(109, 93, 252, 0.18)");
    g.addColorStop(1, "rgba(34, 211, 238, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }, []);

const Logo = () => {
  const glow = useGlowTexture();
  const materials = useMemo(
    () => ({
      mark: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#a5f3fc", emissiveIntensity: 0.55, roughness: 0.3 }),
      cyan: new THREE.MeshStandardMaterial({ color: "#22d3ee", emissive: "#22d3ee", emissiveIntensity: 0.8 }),
      violet: new THREE.MeshStandardMaterial({ color: "#a78bfa", emissive: "#a78bfa", emissiveIntensity: 0.8 }),
    }),
    []
  );
  const m = useMemo(() => [p(16.5, 32), p(16.5, 16.5), p(24, 25), p(31.5, 16.5), p(31.5, 32)], []);
  const left = useMemo(() => [p(12.5, 17), p(7.5, 24), p(12.5, 31)], []);
  const right = useMemo(() => [p(35.5, 17), p(40.5, 24), p(35.5, 31)], []);
  const node = useMemo(() => p(37.5, 10.5), []);

  return (
    <group>
      <mesh position-z={-0.6} scale={7}>
        <planeGeometry />
        <meshBasicMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* Gradient-looking rim: a slightly bigger glowing tile just behind the glass one. */}
      <RoundedBox args={[TILE + 0.12, TILE + 0.12, DEPTH - 0.06]} radius={0.4} smoothness={6} position-z={-0.03}>
        <meshStandardMaterial color="#915eff" emissive="#6d5dfc" emissiveIntensity={0.9} metalness={0.3} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[TILE, TILE, DEPTH]} radius={0.36} smoothness={6}>
        <meshPhysicalMaterial color="#17113d" metalness={0.45} roughness={0.22} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
      <Stroke points={m} radius={1.8 * S} material={materials.mark} />
      <Stroke points={left} radius={1.3 * S} material={materials.cyan} />
      <Stroke points={right} radius={1.3 * S} material={materials.violet} />
      <mesh position={node} material={materials.cyan}>
        <sphereGeometry args={[2.4 * S, 24, 24]} />
      </mesh>
    </group>
  );
};

const ROLES = config.cvs;
const angleOf = (i: number) => (i * Math.PI * 2) / ROLES.length;

/** The four roles on a ring around the logo; the picked one comes to the front. */
const Orbit = ({ animate }: { animate: boolean }) => {
  const role = useCvRole();
  const spin = useRef<THREE.Group>(null);
  const chips = useRef<(THREE.Group | null)[]>([]);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const target = useRef(-angleOf(ROLES.findIndex((cv) => cv.id === role)));
  const world = useMemo(() => new THREE.Vector3(), []);
  // The page (not the canvas) is the event source, so tell the labels to live next to the canvas,
  // otherwise drei puts them in <body> and they land at the wrong place.
  const gl = useThree((state) => state.gl);
  const portal = useMemo(() => ({ current: gl.domElement.parentElement as HTMLElement }), [gl]);

  // Take the short way round to the picked role.
  useEffect(() => {
    const desired = -angleOf(Math.max(ROLES.findIndex((cv) => cv.id === role), 0));
    const turns = Math.round((target.current - desired) / (Math.PI * 2));
    target.current = desired + turns * Math.PI * 2;
  }, [role]);

  useFrame(({ clock }, delta) => {
    if (!spin.current) return;
    const sway = animate ? Math.sin(clock.elapsedTime * 0.45) * 0.28 : 0;
    spin.current.rotation.y = THREE.MathUtils.damp(spin.current.rotation.y, target.current + sway, 4, delta);

    // A hint of depth only: chips at the back are a touch smaller, but always fully readable.
    chips.current.forEach((chip, i) => {
      const label = labels.current[i];
      if (!chip || !label) return;
      chip.getWorldPosition(world);
      const depth = THREE.MathUtils.clamp((world.z + RADIUS) / (2 * RADIUS), 0, 1);
      label.style.opacity = "1"; // always fully visible (also clears any fade left by an older version)
      label.style.transform = `scale(${0.9 + depth * 0.15})`;
    });
  });

  return (
    <group position-y={-0.15} rotation-x={TILT}>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[RADIUS, 0.008, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
      </mesh>
      <group ref={spin}>
        {ROLES.map((cv, i) => {
          const active = cv.id === role;
          const a = angleOf(i);
          return (
            <group
              key={cv.id}
              ref={(el) => (chips.current[i] = el)}
              position={[RADIUS * Math.sin(a), 0, RADIUS * Math.cos(a)]}
            >
              <mesh>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshBasicMaterial color={active ? "#22d3ee" : "#a78bfa"} />
              </mesh>
              <Html center portal={portal} zIndexRange={[5, 0]} position-y={0.34}>
                {/* A mouse shortcut for the CV picker; keyboard and screen reader users use the picker itself. */}
                <button
                  ref={(el) => (labels.current[i] = el)}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => setCvRole(cv.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-semibold tracking-wide text-white shadow-lg transition-colors duration-300 ${
                    active
                      ? "bg-gradient-to-r from-[#7c3aed] to-[#0891b2] shadow-[0_0_22px_rgba(145,94,255,0.8)] ring-1 ring-white/40"
                      : "border border-[#a78bfa]/60 bg-[#120e2e]/90 shadow-black/40 hover:border-[#22d3ee]"
                  }`}
                >
                  {cv.short}
                </button>
              </Html>
            </group>
          );
        })}
      </group>
    </group>
  );
};

/** How long the first-scroll burst lasts (logo spin and shockwaves), in milliseconds. */
// Short on purpose: it starts on the very first scroll and is over before a fast scroller leaves the hero.
const BURST_MS = 750;
// Ease OUT: fastest on the very first frame, then it slows down to land. (An ease-in-out curve
// starts slowly and looked like a delay: after 150 ms the logo had turned only about 7°.)
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** On the first scroll: the logo does a full turn with a pulse, while two rings of light ripple out of it. */
const Burst = ({ children }: { children: React.ReactNode }) => {
  const logo = useRef<THREE.Group>(null);
  const waves = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(() => {
    const elapsed = heroBurstElapsed();
    if (!logo.current) return;
    if (elapsed < 0 || elapsed > BURST_MS + 600) {
      logo.current.rotation.y = 0;
      logo.current.scale.setScalar(1);
      waves.current.forEach((w) => w && (w.visible = false));
      return;
    }
    const t = Math.min(elapsed / BURST_MS, 1);
    logo.current.rotation.y = easeOutCubic(t) * Math.PI * 2;
    logo.current.scale.setScalar(1 + Math.sin(Math.PI * t) * 0.18);

    // Two shockwaves: the first one right away, the second 80 ms later.
    waves.current.forEach((wave, i) => {
      if (!wave) return;
      const w = (elapsed - i * 80) / 550;
      wave.visible = w > 0 && w < 1;
      if (!wave.visible) return;
      wave.scale.setScalar(0.6 + w * 3.2);
      (wave.material as THREE.MeshBasicMaterial).opacity = (1 - w) * 0.9;
    });
  });

  return (
    <>
      <group ref={logo}>{children}</group>
      {[0, 1].map((i) => (
        <mesh key={i} ref={(el) => (waves.current[i] = el)} visible={false}>
          <torusGeometry args={[1, 0.025, 8, 96]} />
          <meshBasicMaterial
            color={i ? "#22d3ee" : "#a78bfa"}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </>
  );
};

/** The whole piece turns a little towards the mouse (no dragging needed). */
const Scene = ({ animate }: { animate: boolean }) => {
  const group = useRef<THREE.Group>(null);
  const pointerTarget = useRef(new THREE.Vector2());
  const { camera, size } = useThree();

  // Track the visitor from the first movement, even when the pointer starts outside the canvas.
  // Touch movement is included for touch-enabled large screens.
  useEffect(() => {
    const updatePointer = (x: number, y: number) => {
      pointerTarget.current.set((x / window.innerWidth) * 2 - 1, 1 - (y / window.innerHeight) * 2);
    };
    const onPointerMove = (event: PointerEvent) => updatePointer(event.clientX, event.clientY);
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  // Back the camera off until the logo and its orbit fit the canvas, whatever its shape.
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const fitWidth = RADIUS * 2 + 1.6; // ring plus room for the side labels
    const fitHeight = 2 * (RADIUS * Math.sin(TILT) + 0.9); // tilted ring plus the labels above and below
    cam.position.z = Math.max(fitHeight / 2 / tan, fitWidth / 2 / (tan * (size.width / size.height)));
    cam.updateProjectionMatrix();
  }, [camera, size]);

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const idle = animate ? Math.sin(clock.elapsedTime * 0.6) * 0.08 : 0;
    const x = animate ? pointerTarget.current.x : 0;
    const y = animate ? pointerTarget.current.y : 0;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.62 + idle - 0.12, 3.5, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.34, 3.5, delta);
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, x * 0.12, 3, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, y * 0.08, 3, delta);
  });

  return (
    <group ref={group}>
      <Float speed={animate ? 1.6 : 0} rotationIntensity={0.25} floatIntensity={0.6}>
        {animate ? (
          <Burst>
            <Logo />
          </Burst>
        ) : (
          <Logo />
        )}
      </Float>
      <Orbit animate={animate} />
      {animate && <Sparkles count={36} scale={[6, 4.5, 3]} size={2.2} speed={0.35} color="#a78bfa" opacity={0.8} />}
    </group>
  );
};

const HeroMarkCanvas = ({ animate = true }: { animate?: boolean }) => {
  const wrapper = useRef<HTMLDivElement>(null);
  // Stop drawing once the hero has scrolled out of view: no work for a scene nobody sees.
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="h-full w-full">
      <CanvasErrorBoundary>
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 9], fov: 35 }}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          // The mouse is read over the whole page, so the logo turns towards it from anywhere in the hero.
          eventSource={document.body}
          eventPrefix="client"
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[-4, 4, 5]} intensity={2.4} color="#915eff" />
          <directionalLight position={[4, -2, 4]} intensity={2} color="#22d3ee" />
          <pointLight position={[0, 0.5, 4]} intensity={6} distance={10} color="#ffffff" />
          <Scene animate={animate} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default HeroMarkCanvas;
