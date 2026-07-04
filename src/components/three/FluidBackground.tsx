import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  varying vec2 vUv;

  // Simplex noise functions
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
           + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
                            dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 5; i++) {
      value += amplitude * snoise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
    
    // Mouse influence
    vec2 mouseInfluence = (uMouse * 0.5 + 0.5) - uv;
    float mouseDist = length(mouseInfluence * aspect);
    float mouseEffect = smoothstep(0.5, 0.0, mouseDist) * 0.3;
    
    // Create flowing smoke effect
    vec2 p = uv * aspect;
    float time = uTime * 0.15;
    
    // Layer multiple FBMs for complex smoke
    float n1 = fbm(p * 2.0 + vec2(time, time * 0.5));
    float n2 = fbm(p * 3.0 - vec2(time * 0.7, time * 0.3) + n1 * 0.5);
    float n3 = fbm(p * 1.5 + vec2(time * 0.3, time * 0.8) + n2 * 0.3 + mouseEffect);
    
    float finalNoise = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
    finalNoise = finalNoise * 0.5 + 0.5;
    
    // Color palette - black to neon green
    vec3 black = vec3(0.02, 0.02, 0.02);
    vec3 darkGreen = vec3(0.0, 0.15, 0.05);
    vec3 midGreen = vec3(0.0, 0.4, 0.1);
    vec3 brightGreen = vec3(0.0, 1.0, 0.25);
    vec3 glowGreen = vec3(0.2, 1.0, 0.5);
    
    // Mix colors based on noise
    vec3 color = mix(black, darkGreen, smoothstep(0.0, 0.3, finalNoise));
    color = mix(color, midGreen, smoothstep(0.3, 0.5, finalNoise));
    color = mix(color, brightGreen, smoothstep(0.5, 0.7, finalNoise) * 0.6);
    color = mix(color, glowGreen, smoothstep(0.7, 0.9, finalNoise) * 0.3);
    
    // Add mouse glow
    color += vec3(0.0, 0.3, 0.1) * mouseEffect * smoothstep(0.5, 0.7, finalNoise);
    
    // Subtle vignette
    float vignette = 1.0 - smoothstep(0.3, 1.2, length((uv - 0.5) * 1.5));
    color *= 0.7 + vignette * 0.3;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function FluidBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const { viewport, size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    []
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;
      material.uniforms.uMouse.value.x += (mouseRef.current.x - material.uniforms.uMouse.value.x) * 0.05;
      material.uniforms.uMouse.value.y += (mouseRef.current.y - material.uniforms.uMouse.value.y) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
