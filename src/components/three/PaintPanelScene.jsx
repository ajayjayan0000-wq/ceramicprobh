import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

/**
 * An abstract automotive body panel — curved like a door skin, with a
 * crisp shoulder crease — and a clear "protection layer" that sweeps
 * across it. Deliberately not a car model: restrained and honest.
 */

function buildPanelGeometry() {
  const geo = new THREE.PlaneGeometry(4.4, 2.5, 220, 110)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    // Horizontal sweep of the bodywork + gentle vertical tumblehome.
    let z = -0.075 * x * x - 0.09 * (y + 0.2) * (y + 0.2)
    // Shoulder crease: a tight, raised feature line across the panel.
    z += 0.045 * Math.tanh((y - 0.38) / 0.035)
    // Lower sculpted scallop.
    z -= 0.05 * Math.exp(-Math.pow((y + 0.55) / 0.22, 2)) * (1 - Math.min(1, Math.abs(x) / 2.4))
    pos.setZ(i, z)
  }
  geo.computeVertexNormals()
  return geo
}

// Soft-edged, door-like silhouette used as an alpha mask on both layers.
function buildMaskTexture() {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 582
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.filter = 'blur(3px)'
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.roundRect(24, 24, c.width - 48, c.height - 48, [150, 40, 60, 180])
  ctx.fill()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.NoColorSpace
  return tex
}

const filmVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec3 p = position + normal * 0.012;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const filmFragment = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform sampler2D uMask;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float x = vUv.x;
    float covered = 1.0 - smoothstep(uProgress - 0.003, uProgress, x);
    float fres = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vView)), 0.0, 1.0), 3.0);

    // Slow moving sheen across the protected area.
    float d = x + vUv.y * 0.35 - mod(uTime * 0.12, 1.9) + 0.25;
    float band = exp(-d * d * 90.0) * 0.16;

    // Leading edge of the application, in the accent colour.
    float sweeping = step(0.001, uProgress) * step(uProgress, 0.995);
    float edge = exp(-pow((x - uProgress) * 160.0, 2.0)) * sweeping;

    // Fine hairline grid on the exposed surface, hinting at vulnerability.
    vec2 g = abs(fract(vUv * vec2(44.0, 25.0)) - 0.5);
    float grid = (1.0 - smoothstep(0.0, 0.03, min(g.x, g.y))) * (1.0 - covered) * 0.05;

    vec3 col = vec3(1.0) * (covered * (0.05 + fres * 0.4) + band * covered + grid) + uAccent * edge * 1.4;
    float alpha = covered * (0.05 + fres * 0.32 + band) + grid + edge * 0.95;
    float mask = texture2D(uMask, vUv).g;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0) * mask);
  }
`

function Panel({ protectedOn }) {
  const group = useRef(null)
  const paint = useRef(null)
  const geometry = useMemo(() => buildPanelGeometry(), [])
  const mask = useMemo(() => buildMaskTexture(), [])
  const uniforms = useMemo(
    () => ({
      uMask: { value: mask },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color('#ED2D8A') },
    }),
    [mask],
  )

  useFrame((state, delta) => {
    const target = protectedOn ? 1 : 0
    const u = uniforms.uProgress
    u.value = THREE.MathUtils.damp(u.value, target, 1.6, delta)
    uniforms.uTime.value += delta

    // Paint reads glossier as the layer is applied.
    if (paint.current) {
      paint.current.roughness = THREE.MathUtils.lerp(0.46, 0.16, u.value)
      paint.current.clearcoat = THREE.MathUtils.lerp(0.1, 1, u.value)
    }

    // Subtle tilt toward the pointer; slow idle drift otherwise.
    if (group.current) {
      const t = state.clock.elapsedTime
      const tx = -0.32 + state.pointer.x * 0.12 + Math.sin(t * 0.25) * 0.03
      const ty = 0.18 - state.pointer.y * 0.08
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, tx, 2.5, delta)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, ty, 2.5, delta)
    }
  })

  return (
    <group ref={group} rotation={[0.18, -0.32, 0.02]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          ref={paint}
          color="#0c0c0e"
          metalness={0.55}
          roughness={0.46}
          clearcoat={0.1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.15}
          alphaMap={mask}
          transparent
        />
      </mesh>
      <mesh geometry={geometry} renderOrder={1}>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={filmVertex}
          fragmentShader={filmFragment}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

export default function PaintPanelScene({ protectedOn, active }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.4], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.08} />
      {/* Studio light built locally — no HDR download required. Strips sit
          in front of the panel (behind the camera) so they read as long,
          clean reflections bending over the curves and crease. */}
      <Environment resolution={512} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 2.6, 7]} scale={[18, 0.5, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[0, 0.9, 8]} scale={[18, 0.14, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[0, -2.2, 7]} scale={[18, 0.9, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-7, 0, 4]} scale={[0.6, 10, 1]} />
        <Lightformer form="rect" intensity={1} position={[7, 0, 4]} scale={[0.3, 10, 1]} />
        <Lightformer form="rect" intensity={2} position={[0, 7, 0]} scale={[14, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ED2D8A" position={[3, -4, 5]} scale={[5, 0.35, 1]} />
      </Environment>
      <Panel protectedOn={protectedOn} />
    </Canvas>
  )
}
