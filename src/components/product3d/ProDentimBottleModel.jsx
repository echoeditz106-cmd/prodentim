import {
  forwardRef,
  useEffect,
  useMemo,
} from "react";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const ProDentimBottleModel = forwardRef(
  function ProDentimBottleModel(
    {
      scale = 1,
      position = [0, -0, 0],
      rotation = [0, 0, 0],
    },
    ref
  ) {
    const { scene } = useGLTF(
      "/models/prodentim-bottle.glb"
    );

    /*
     * Clone the loaded scene so the same model can safely appear
     * in the hero and scroll section at the same time.
     */
    const clonedScene = useMemo(
      () => scene.clone(true),
      [scene]
    );

    useEffect(() => {
      clonedScene.traverse((object) => {
        if (!object.isMesh) return;

        object.castShadow = true;
        object.receiveShadow = true;

        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        materials.forEach((material) => {
          if (!material) return;

          material.side = THREE.FrontSide;

          if (
            "roughness" in material &&
            typeof material.roughness === "number"
          ) {
            material.roughness = Math.max(
              material.roughness,
              0.18
            );
          }

          if (
            material.map &&
            material.map.colorSpace !==
              THREE.SRGBColorSpace
          ) {
            material.map.colorSpace =
              THREE.SRGBColorSpace;
          }

          material.needsUpdate = true;
        });
      });
    }, [clonedScene]);

    return (
      <group
        ref={ref}
        scale={scale}
        position={position}
        rotation={rotation}
      >
        <primitive object={clonedScene} />
      </group>
    );
  }
);

useGLTF.preload("/models/prodentim-bottle.glb");

export default ProDentimBottleModel;