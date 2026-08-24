'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, TorusKnot } from '@react-three/drei'
import { useRef } from 'react'
import type { Mesh } from 'three'
function OrbitalForm() { const mesh = useRef<Mesh>(null); useFrame((_, delta) => { if (mesh.current) { mesh.current.rotation.x += delta * 0.24; mesh.current.rotation.y += delta * 0.36 } }); return <Float speed={1.2} rotationIntensity={.3} floatIntensity={.55}><TorusKnot ref={mesh} args={[1.2, .35, 128, 24]}><meshStandardMaterial color="#c9a64b" metalness={.85} roughness={.2} /></TorusKnot></Float> }
export function PortalOrbit() { return <div className="portal-orbit" aria-label="Animated gold academic orbit"><Canvas camera={{ position: [0, 0, 4.5], fov: 42 }}><ambientLight intensity={1.5} /><directionalLight position={[3, 3, 4]} intensity={4} color="#fff5d6" /><OrbitalForm /><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.4} /></Canvas></div> }
