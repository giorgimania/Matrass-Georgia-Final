"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"
import { Suspense, useMemo, useRef } from "react"
import * as THREE from "three"

const MODEL_URL = "/bed_06.glb"
// Together these keep the front of the bed facing the visitor.
const SWAY = THREE.MathUtils.degToRad(20)
const MAX_DRAG = THREE.MathUtils.degToRad(40)

function BedModel() {
  const outer = useRef<THREE.Group>(null)
  const { scene } = useGLTF(MODEL_URL)
  const { viewport } = useThree()

  // Center a copy: measuring the shared, already scaled scene again on resize
  // or remount shrinks the bed and moves it off center.
  const { model, maxDim } = useMemo(() => {
    const model = scene.clone()
    const box = new THREE.Box3().setFromObject(model)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())

    // The tall nightstand lamps pull the box center upward, so bias the
    // vertical recenter a little to visually frame the bed body itself.
    model.position.set(-center.x, -center.y + size.y * 0.05, -center.z)
    return { model, maxDim: Math.max(size.x, size.y, size.z) }
  }, [scene])

  useFrame((state) => {
    if (!outer.current) return
    const t = state.clock.getElapsedTime()

    // gentle sway around the front view: ±SWAY over 10s
    outer.current.rotation.y = Math.sin((t / 10) * Math.PI * 2) * SWAY

    // gentle float bob: ±15px over 3s ease-in-out (approx via sine)
    const pxToUnit = viewport.height / state.size.height
    outer.current.position.y = Math.sin((t / 3) * Math.PI * 2) * 15 * pxToUnit
  })

  return (
    <group ref={outer}>
      {/* 15deg tilt on X axis; largest dimension fills ~80% of the canvas height */}
      <group rotation={[THREE.MathUtils.degToRad(15), 0, 0]} scale={(viewport.height * 0.8) / maxDim}>
        <primitive object={model} />
      </group>
    </group>
  )
}

export function Mattress3D() {
  return (
    <Canvas
      // drag sideways turns the bed; swiping up/down still scrolls the page on phones
      className="[&_*]:touch-pan-y! touch-pan-y!"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      {/* ambient white */}
      <ambientLight intensity={0.6} color="#ffffff" />
      {/* warm white key light from top-left */}
      <directionalLight position={[-5, 6, 4]} intensity={1.2} color="#fff8f0" />
      {/* soft purple underglow from below */}
      <pointLight position={[0, -4, 2]} intensity={0.3} color="#bb00ff" distance={16} decay={2} />
      <Suspense fallback={null}>
        <BedModel />
      </Suspense>
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        enableZoom={false}
        enablePan={false}
        minAzimuthAngle={-MAX_DRAG}
        maxAzimuthAngle={MAX_DRAG}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}

useGLTF.preload(MODEL_URL)
