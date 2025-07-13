"use client";

import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';

const vertexShader = `
  uniform float uTime;
  uniform float uProgress;
  attribute float aSize;
  attribute vec3 aRandom;

  void main() {
    vec3 pos = position;

    float progress = uProgress;

    // Disperse animation
    pos.x += aRandom.x * progress * 50.0;
    pos.y += aRandom.y * progress * 50.0;
    pos.z += aRandom.z * progress * 100.0;

    // Fading out
    float fade = 1.0 - progress;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (300.0 / -mvPosition.z) * fade;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uProgress;

  void main() {
    float distance = length(gl_PointCoord - vec2(0.5));
    if (distance > 0.5) {
      discard;
    }

    float alpha = 1.0 - uProgress;
    
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function ParticleImage({ startAnimation }: { startAnimation: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const texture = useTexture('/images/rfretr.png');

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uColor: { value: new THREE.Color('#8085ff') },
  }), []);

  const particles = useMemo(() => {
    const image = texture.image;
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return { positions: new Float32Array(), sizes: new Float32Array(), randoms: new Float32Array() };
    
    ctx.drawImage(image, 0, 0);
    const imageData = ctx.getImageData(0, 0, image.width, image.height).data;
    
    const count = image.width * image.height;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const randoms = new Float32Array(count * 3);

    let i3 = 0;
    for (let i = 0; i < count; i++) {
        const x = (i % image.width) - image.width / 2;
        const y = -((i / image.width) | 0) + image.height / 2;

        if (imageData[i * 4 + 3] > 128) {
            positions[i3] = x * 0.5;
            positions[i3 + 1] = y * 0.5;
            positions[i3 + 2] = 0;
            
            sizes[i] = Math.random() * 1.5 + 0.5;

            randoms[i3] = (Math.random() - 0.5) * 2.0;
            randoms[i3 + 1] = (Math.random() - 0.5) * 2.0;
            randoms[i3 + 2] = (Math.random() - 0.5) * 2.0;

            i3 += 3;
        }
    }
    
    return {
        positions: positions.slice(0, i3),
        sizes: sizes.slice(0, i3 / 3),
        randoms: randoms.slice(0, i3),
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const material = pointsRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value += delta;

    if (startAnimation) {
      material.uniforms.uProgress.value = THREE.MathUtils.lerp(
        material.uniforms.uProgress.value,
        1,
        0.05
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={particles.sizes.length}
          array={particles.sizes}
          itemSize={1}
        />
         <bufferAttribute
          attach="attributes-aRandom"
          count={particles.randoms.length / 3}
          array={particles.randoms}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        transparent={true}
      />
    </points>
  );
}
