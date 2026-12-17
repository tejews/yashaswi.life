'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { cameraForThread } from '../../lib/thread';

/**
 * Follows the journey camera along the thread. `progressRef` is updated
 * by the scroll layer (0..1); the rig eases toward the target so motion
 * stays butter-smooth even with choppy scroll input.
 */
export function CameraRig({
  progressRef,
  fov,
}: {
  progressRef: React.MutableRefObject<number>;
  fov: number;
}) {
  const target = useRef(new THREE.Vector3());
  const lookDesired = useRef(new THREE.Vector3());
  const lookCurrent = useRef(new THREE.Vector3());
  const settled = useRef(false);
  const { camera } = useThree();

  useFrame((state, delta) => {
    const t = progressRef.current;
    const { position, lookAt } = cameraForThread(t);

    target.current.set(position[0], position[1], position[2]);
    lookDesired.current.set(lookAt[0], lookAt[1], lookAt[2]);

    // Exponential smoothing — frame-rate independent.
    const k = 1 - Math.exp(-delta * 3.2);
    camera.position.lerp(target.current, k);
    if (!settled.current) {
      lookCurrent.current.copy(lookDesired.current);
      settled.current = true;
    } else {
      lookCurrent.current.lerp(lookDesired.current, k);
    }
    camera.lookAt(lookCurrent.current);

    // Subtle parallax from pointer for a living feel.
    const px = state.pointer.x * 0.35;
    const py = state.pointer.y * 0.2;
    camera.rotation.x += py * 0.05;
    camera.rotation.y -= px * 0.05;

    const persp = camera as THREE.PerspectiveCamera;
    persp.fov = fov;
    persp.updateProjectionMatrix();
  });

  return null;
}
