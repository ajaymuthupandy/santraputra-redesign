"use client";

import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useProgress, useTexture } from "@react-three/drei";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

class WebGLBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Photograph({ lowPower }: { lowPower: boolean }) {
  const texture = useTexture("/images/home-06.webp");
  const group = useRef<THREE.Group>(null);
  const orientation = useRef({ x: 0, y: 0 });
  const scrollDepth = useRef(0);
  const viewport = useThree((state) => state.viewport);

  useMemo(() => {
    const image = texture.image as HTMLImageElement;
    const imageAspect = image.width / image.height;
    const frameAspect = viewport.width / viewport.height;
    const repeatX = Math.min(1, frameAspect / imageAspect);
    const repeatY = Math.min(1, imageAspect / frameAspect);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.repeat.set(repeatX, repeatY);
    texture.offset.set((1 - repeatX) / 2, (1 - repeatY) / 2);
    texture.needsUpdate = true;
  }, [texture, viewport.width, viewport.height]);

  useEffect(() => {
    const onScroll = () => {
      scrollDepth.current = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)));
    };
    const onOrientation = (event: DeviceOrientationEvent) => {
      orientation.current.x = THREE.MathUtils.clamp((event.gamma ?? 0) / 45, -1, 1);
      orientation.current.y = THREE.MathUtils.clamp((event.beta ?? 0) / 70, -1, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("deviceorientation", onOrientation);
    };
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const targetY = state.pointer.x * 0.028 + orientation.current.x * 0.018;
    const targetX = state.pointer.y * -0.018 + orientation.current.y * 0.01;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, -scrollDepth.current * 0.24, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, scrollDepth.current * 0.1, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  const frameColor = "#a68c6c";
  const frameWidth = 0.035;

  return (
    <group ref={group}>
      <mesh position={[0, 0, -0.065]} receiveShadow>
        <planeGeometry args={[viewport.width + 0.1, viewport.height + 0.1]} />
        <meshStandardMaterial color="#242821" roughness={0.96} />
      </mesh>
      <mesh>
        <planeGeometry args={[viewport.width, viewport.height]} />
        <meshStandardMaterial map={texture} roughness={0.94} metalness={0} />
      </mesh>
      <mesh position={[0, viewport.height / 2, 0.025]} castShadow={!lowPower}>
        <boxGeometry args={[viewport.width + frameWidth, frameWidth, 0.055]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.18} />
      </mesh>
      <mesh position={[0, -viewport.height / 2, 0.025]} castShadow={!lowPower}>
        <boxGeometry args={[viewport.width + frameWidth, frameWidth, 0.055]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.18} />
      </mesh>
      <mesh position={[viewport.width / 2, 0, 0.025]} castShadow={!lowPower}>
        <boxGeometry args={[frameWidth, viewport.height, 0.055]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.18} />
      </mesh>
      <mesh position={[-viewport.width / 2, 0, 0.025]} castShadow={!lowPower}>
        <boxGeometry args={[frameWidth, viewport.height, 0.055]} />
        <meshStandardMaterial color={frameColor} roughness={0.58} metalness={0.18} />
      </mesh>
    </group>
  );
}

export default function HeroDepthPhoto() {
  const container = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webGLFailed, setWebGLFailed] = useState(false);
  const { active, progress } = useProgress();
  const lowPower = useMemo(() => {
    if (typeof navigator === "undefined") return false;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    return navigator.hardwareConcurrency <= 4 || (memory !== undefined && memory <= 4);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "100px" });
    observer.observe(element);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const renderCanvas = !reducedMotion && !webGLFailed;
  const showLoading = renderCanvas && active;

  return (
    <div ref={container} className="depth-photo">
      <Image className="depth-fallback" src="/images/home-06.webp" alt="A private balcony overlooking the tropical garden at Santra Putra" fill priority unoptimized sizes="(max-width: 767px) 100vw, 54vw" />
      {renderCanvas && (
        <div className="depth-canvas" aria-hidden="true">
          <WebGLBoundary onError={() => setWebGLFailed(true)}>
            <Canvas
              camera={{ position: [0, 0, 5], fov: 42 }}
              dpr={lowPower ? 1 : [1, 1.5]}
              frameloop={inView && pageVisible ? "always" : "never"}
              shadows={!lowPower}
              gl={{ antialias: !lowPower, alpha: true, powerPreference: lowPower ? "low-power" : "high-performance" }}
            >
              <fog attach="fog" args={["#1c1c1c", 5.4, 8]} />
              <ambientLight intensity={1.65} />
              <directionalLight position={[2.5, 4, 5]} intensity={2.1} color="#fff1dc" castShadow={!lowPower} shadow-mapSize={[512, 512]} shadow-radius={4} />
              <Suspense fallback={null}>
                <Photograph lowPower={lowPower} />
              </Suspense>
            </Canvas>
          </WebGLBoundary>
        </div>
      )}
      <div className={`scene-loader${showLoading ? " visible" : ""}`} role="status" aria-hidden={!showLoading}>
        <span>Preparing the view</span><span>{Math.round(progress)}%</span>
        <i><b style={{ transform: `scaleX(${progress / 100})` }} /></i>
      </div>
    </div>
  );
}
