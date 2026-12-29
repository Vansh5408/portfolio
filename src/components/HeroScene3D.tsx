import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe.ts';
import { useTheme } from '../hooks/useTheme.ts';
import { HeroSceneFallback } from './HeroSceneFallback.tsx';

interface PointerOffset {
  x: number;
  y: number;
}

const FRESNEL_VERTEX_SHADER = `
  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirection = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRESNEL_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uBaseAlpha;
  uniform vec3 uCoreColor;
  uniform vec3 uCobaltColor;
  uniform vec3 uRimColor;

  varying vec3 vNormalWorld;
  varying vec3 vViewDirection;

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormalWorld), normalize(vViewDirection)), 0.0), 2.3);
    float shimmer = 0.5 + 0.5 * sin(uTime * 1.15 + vNormalWorld.y * 3.0);
    vec3 rimMix = mix(uCobaltColor, uRimColor, shimmer);
    vec3 color = mix(uCoreColor, rimMix, fresnel);
    float alpha = clamp(uBaseAlpha + fresnel * 0.72, uBaseAlpha, 0.94);
    gl_FragColor = vec4(color, alpha);
  }
`;

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback already rendered
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SculptureRig({
  pointerRef,
  isDark,
}: {
  pointerRef: { current: PointerOffset };
  isDark: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const shadowCoreRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { viewport } = useThree();
  const responsiveScale = Math.min(1.08, Math.max(0.72, viewport.width / 8.2));

  const resources = useMemo(() => {
    const shadowCoreGeo = new THREE.IcosahedronGeometry(0.86, 1);
    const innerGeo = new THREE.IcosahedronGeometry(1.18, 2);
    const outerGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const knotGeo = new THREE.TorusKnotGeometry(1.06, 0.04, 160, 16, 2, 3);
    const ringGeo = new THREE.TorusGeometry(2.12, 0.008, 12, 120);
    const groundPlaneGeo = new THREE.PlaneGeometry(11, 11);
    const floorRingGeo = new THREE.TorusGeometry(1.78, 0.009, 12, 96);

    const shadowCoreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0c1330'),
      emissive: new THREE.Color('#1d2d7a'),
      emissiveIntensity: 0.35,
      metalness: 0.5,
      roughness: 0.35,
      flatShading: true,
    });

    const fresnelMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBaseAlpha: { value: 0.2 },
        uCoreColor: { value: new THREE.Color('#0d1226') },
        uCobaltColor: { value: new THREE.Color('#4f6eff') },
        uRimColor: { value: new THREE.Color('#728bff') },
      },
      vertexShader: FRESNEL_VERTEX_SHADER,
      fragmentShader: FRESNEL_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    const outerCageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#728bff'),
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });

    const knotMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#4f6eff'),
      emissive: new THREE.Color('#3047c8'),
      emissiveIntensity: 0.6,
      metalness: 0.65,
      roughness: 0.25,
      wireframe: true,
    });

    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#a7b6ff'),
      transparent: true,
      opacity: 0.24,
    });

    const groundShadowMat = new THREE.ShadowMaterial({
      color: new THREE.Color('#020309'),
      transparent: true,
      opacity: 0.48,
    });

    const floorRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#4f6eff'),
      transparent: true,
      opacity: 0.22,
    });

    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.3 + ((i * 73) % 100) * 0.017;
      const theta = (i * 2.399963) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particlesMat = new THREE.PointsMaterial({
      color: new THREE.Color('#b4c5ff'),
      size: 0.028,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
    });

    return {
      shadowCoreGeo,
      innerGeo,
      outerGeo,
      knotGeo,
      ringGeo,
      groundPlaneGeo,
      floorRingGeo,
      particlesGeo,
      shadowCoreMat,
      fresnelMat,
      outerCageMat,
      knotMat,
      ringMat,
      groundShadowMat,
      floorRingMat,
      particlesMat,
    };
  }, []);

  useEffect(() => {
    if (isDark) {
      resources.shadowCoreMat.color.set('#0c1330');
      resources.shadowCoreMat.emissive.set('#1d2d7a');
      resources.shadowCoreMat.emissiveIntensity = 0.35;
      resources.fresnelMat.uniforms.uBaseAlpha.value = 0.2;
      resources.fresnelMat.uniforms.uCoreColor.value.set('#0d1226');
      resources.fresnelMat.uniforms.uCobaltColor.value.set('#4f6eff');
      resources.fresnelMat.uniforms.uRimColor.value.set('#728bff');
      resources.outerCageMat.color.set('#728bff');
      resources.outerCageMat.opacity = 0.3;
      resources.knotMat.color.set('#4f6eff');
      resources.knotMat.emissive.set('#3047c8');
      resources.knotMat.emissiveIntensity = 0.6;
      resources.ringMat.color.set('#a7b6ff');
      resources.ringMat.opacity = 0.24;
      resources.groundShadowMat.color.set('#020309');
      resources.groundShadowMat.opacity = 0.48;
      resources.floorRingMat.color.set('#4f6eff');
      resources.floorRingMat.opacity = 0.22;
      resources.particlesMat.color.set('#b4c5ff');
      resources.particlesMat.opacity = 0.65;
    } else {
      resources.shadowCoreMat.color.set('#8096d6');
      resources.shadowCoreMat.emissive.set('#3554e8');
      resources.shadowCoreMat.emissiveIntensity = 0.14;
      resources.fresnelMat.uniforms.uBaseAlpha.value = 0.14;
      resources.fresnelMat.uniforms.uCoreColor.value.set('#c7d4f6');
      resources.fresnelMat.uniforms.uCobaltColor.value.set('#2d4be0');
      resources.fresnelMat.uniforms.uRimColor.value.set('#334175');
      resources.outerCageMat.color.set('#2d4be0');
      resources.outerCageMat.opacity = 0.34;
      resources.knotMat.color.set('#2d4be0');
      resources.knotMat.emissive.set('#4f6eff');
      resources.knotMat.emissiveIntensity = 0.28;
      resources.ringMat.color.set('#334175');
      resources.ringMat.opacity = 0.28;
      resources.groundShadowMat.color.set('#1c264f');
      resources.groundShadowMat.opacity = 0.2;
      resources.floorRingMat.color.set('#2d4be0');
      resources.floorRingMat.opacity = 0.22;
      resources.particlesMat.color.set('#263466');
      resources.particlesMat.opacity = 0.72;
    }
  }, [isDark, resources]);

  useEffect(() => {
    return () => {
      resources.shadowCoreGeo.dispose();
      resources.innerGeo.dispose();
      resources.outerGeo.dispose();
      resources.knotGeo.dispose();
      resources.ringGeo.dispose();
      resources.groundPlaneGeo.dispose();
      resources.floorRingGeo.dispose();
      resources.particlesGeo.dispose();
      resources.shadowCoreMat.dispose();
      resources.fresnelMat.dispose();
      resources.outerCageMat.dispose();
      resources.knotMat.dispose();
      resources.ringMat.dispose();
      resources.groundShadowMat.dispose();
      resources.floorRingMat.dispose();
      resources.particlesMat.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    resources.fresnelMat.uniforms.uTime.value = elapsed;

    const targetX = pointerRef.current.x * 0.36;
    const targetY = pointerRef.current.y * 0.28;

    if (keyLightRef.current) {
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        3.2 + pointerRef.current.x * 2.8,
        0.06
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        4.8 + pointerRef.current.y * 1.8,
        0.06
      );
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetX,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -targetY,
        0.05
      );
      rootRef.current.position.y = Math.sin(elapsed * 0.65) * 0.08;
    }

    if (shadowCoreRef.current) {
      shadowCoreRef.current.rotation.y += delta * 0.16;
      shadowCoreRef.current.rotation.z += delta * 0.08;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y += delta * 0.16;
      innerCoreRef.current.rotation.z += delta * 0.08;
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.y -= delta * 0.11;
      outerCageRef.current.rotation.x += delta * 0.07;
    }

    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.14;
      knotRef.current.rotation.y -= delta * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.06;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.035;
      particlesRef.current.rotation.x = Math.sin(elapsed * 0.2) * 0.08;
    }
  });

  return (
    <group scale={responsiveScale}>
      {/* Pointer-inflecting directional key light for real-time soft shadow casting */}
      <directionalLight
        ref={keyLightRef}
        position={[3.2, 4.8, 4.2]}
        intensity={isDark ? 1.6 : 1.25}
        color={isDark ? '#a7b6ff' : '#dbe5ff'}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
      />

      <group ref={rootRef}>
        <mesh
          ref={shadowCoreRef}
          castShadow
          receiveShadow
          geometry={resources.shadowCoreGeo}
          material={resources.shadowCoreMat}
        />
        <mesh
          ref={innerCoreRef}
          geometry={resources.innerGeo}
          material={resources.fresnelMat}
        />
        <mesh
          ref={outerCageRef}
          castShadow
          geometry={resources.outerGeo}
          material={resources.outerCageMat}
        />
        <mesh
          ref={knotRef}
          castShadow
          receiveShadow
          geometry={resources.knotGeo}
          material={resources.knotMat}
        />
        <mesh
          ref={ringRef}
          geometry={resources.ringGeo}
          material={resources.ringMat}
          rotation={[Math.PI / 2.7, 0.35, 0]}
        />
        <points
          ref={particlesRef}
          geometry={resources.particlesGeo}
          material={resources.particlesMat}
        />
      </group>

      {/* Horizontal shadow-catcher floor plane + concentric anchor ring */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.05, 0]}
        receiveShadow
        geometry={resources.groundPlaneGeo}
        material={resources.groundShadowMat}
      />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.04, 0]}
        receiveShadow
        geometry={resources.floorRingGeo}
        material={resources.floorRingMat}
      />
    </group>
  );
}

/**
 * Interactive Three.js / React Three Fiber sculptural stage for the Hero section,
 * with explicit GPU resource disposal and automatic fallback for reduced-motion or no-WebGL.
 */
export function HeroScene3D() {
  const prefersReducedMotion = useReducedMotionSafe();
  const { isDark } = useTheme();
  const [webGLReady, setWebGLReady] = useState<boolean>(() => supportsWebGL());
  const [contextLost, setContextLost] = useState<boolean>(false);
  const pointerRef = useRef<PointerOffset>({ x: 0, y: 0 });
  const glRef = useRef<THREE.WebGLRenderer | null>(null);
  const contextCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setWebGLReady(supportsWebGL());
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !webGLReady) return undefined;

    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [prefersReducedMotion, webGLReady]);

  useEffect(() => {
    return () => {
      contextCleanupRef.current?.();
      contextCleanupRef.current = null;
      glRef.current?.dispose();
      glRef.current = null;
    };
  }, []);

  if (prefersReducedMotion || !webGLReady) {
    return <HeroSceneFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<HeroSceneFallback />}>
      <div
        aria-hidden="true"
        className="relative h-full w-full select-none"
      >
        {contextLost && <HeroSceneFallback />}
        <Canvas
          shadows={{ enabled: true, type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            contextCleanupRef.current?.();
            glRef.current = gl;
            const canvas = gl.domElement;

            const handleContextLost = (event: Event) => {
              event.preventDefault();
              setContextLost(true);
            };

            const handleContextRestored = () => {
              setContextLost(false);
            };

            canvas.addEventListener('webglcontextlost', handleContextLost);
            canvas.addEventListener('webglcontextrestored', handleContextRestored);

            contextCleanupRef.current = () => {
              canvas.removeEventListener('webglcontextlost', handleContextLost);
              canvas.removeEventListener('webglcontextrestored', handleContextRestored);
            };
          }}
          className={contextLost ? 'hidden h-full w-full' : 'h-full w-full'}
        >
          <ambientLight intensity={isDark ? 0.45 : 0.65} />
          <pointLight
            position={[-4, -3, 3]}
            intensity={isDark ? 0.9 : 0.75}
            color={isDark ? '#4f6eff' : '#2d4be0'}
          />
          <SculptureRig pointerRef={pointerRef} isDark={isDark} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export default HeroScene3D;
