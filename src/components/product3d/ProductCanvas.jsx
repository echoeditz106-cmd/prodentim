import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";

import ProDentimBottleModel from "./ProDentimBottleModel";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

function Bottle({
  scale = 1,
  position = [0, -0.55, 0],
}) {
  const bottleRef = useRef();
  const prefersReducedMotion =
    usePrefersReducedMotion();

  useFrame((state) => {
    if (
      !bottleRef.current ||
      prefersReducedMotion
    ) {
      return;
    }

    const time =
      state.clock.getElapsedTime();

    bottleRef.current.rotation.y =
      -0.12 +
      Math.sin(time * 0.4) * 0.08;

    bottleRef.current.position.y =
      position[1] +
      Math.sin(time * 0.75) * 0.035;
  });

  return (
    <ProDentimBottleModel
      ref={bottleRef}
      scale={scale}
      position={position}
      rotation={[0.03, -0.12, 0]}
    />
  );
}

export default function ProductCanvas({
  className = "",
  bottleScale = 1,
  bottlePosition = [0, -0.55, 0],
  cameraPosition = [0, 0.15, 4.8],
  cameraFov = 34,
}) {
  const hostRef = useRef(null);

  const [
    isNearViewport,
    setIsNearViewport,
  ] = useState(false);

  useEffect(() => {
    const host = hostRef.current;

    if (
      !host ||
      typeof IntersectionObserver ===
        "undefined"
    ) {
      setIsNearViewport(true);
      return undefined;
    }

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          setIsNearViewport(
            entry.isIntersecting
          );
        },
        {
          rootMargin: "500px 0px",
          threshold: 0.01,
        }
      );

    observer.observe(host);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={`${className} product-canvas-host`}
    >
      {isNearViewport ? (
        <Canvas
          dpr={[1, 1.35]}
          camera={{
            position: cameraPosition,
            fov: cameraFov,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference:
              "high-performance",
          }}
          frameloop="always"
          fallback={
            <div
              className="product-canvas-fallback"
              aria-hidden="true"
            />
          }
        >
          <ambientLight intensity={1.35} />

          <directionalLight
            position={[4, 5, 5]}
            intensity={2.1}
          />

          <directionalLight
            position={[-3, 2, 2]}
            intensity={0.85}
          />

          <Suspense fallback={null}>
            <Bottle
              scale={bottleScale}
              position={bottlePosition}
            />

            <ContactShadows
              position={[0, -1.55, 0]}
              opacity={0.32}
              scale={4}
              blur={2.5}
              far={4}
              resolution={128}
            />
          </Suspense>
        </Canvas>
      ) : (
        <div
          className="product-canvas-placeholder"
          aria-hidden="true"
        />
      )}
    </div>
  );
}