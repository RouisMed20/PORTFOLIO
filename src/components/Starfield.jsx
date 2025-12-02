import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Créer une texture de sprite ronde
function createRoundSprite() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const context = canvas.getContext('2d')
  
  // Créer un gradient radial pour un effet doux
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
  gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)')
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
  
  context.fillStyle = gradient
  context.beginPath()
  context.arc(32, 32, 32, 0, Math.PI * 2)
  context.fill()
  
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function StarLayer({ count, size, speed, depth, color, opacity, twinkle, parallaxFactor = 1 }) {
  const meshRef = useRef()
  const { camera } = useThree()
  
  // Créer la texture ronde une seule fois
  const spriteTexture = useMemo(() => createRoundSprite(), [])
  
  // Créer les étoiles
  const [positions, colors, sizes, twinkleOffsets] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const twinkleOffsets = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      // Position aléatoire dans un espace 3D
      positions[i * 3] = (Math.random() - 0.5) * 200
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200
      positions[i * 3 + 2] = (Math.random() - 0.5) * depth - depth / 2
      
      // Couleur (90% blanc, 10% bleu/violet)
      const isColored = Math.random() < 0.1
      if (isColored) {
        const hue = Math.random() < 0.5 ? 0.6 : 0.8 // Bleu ou violet
        const colorObj = new THREE.Color().setHSL(hue, 0.5, 0.8)
        colors[i * 3] = colorObj.r
        colors[i * 3 + 1] = colorObj.g
        colors[i * 3 + 2] = colorObj.b
      } else {
        colors[i * 3] = color.r
        colors[i * 3 + 1] = color.g
        colors[i * 3 + 2] = color.b
      }
      
      sizes[i] = size * (0.5 + Math.random() * 0.5)
      twinkleOffsets[i] = Math.random() * Math.PI * 2
    }
    
    return [positions, colors, sizes, twinkleOffsets]
  }, [count, size, depth, color])
  
  // Animation de mouvement
  useFrame((state, delta) => {
    if (!meshRef.current) return
    
    const time = state.clock.elapsedTime
    
    // Mouvement des étoiles vers la caméra
    const positions = meshRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 2] += speed * delta
      
      // Réinitialiser si l'étoile passe devant la caméra
      if (positions[i * 3 + 2] > 10) {
        positions[i * 3] = (Math.random() - 0.5) * 200
        positions[i * 3 + 1] = (Math.random() - 0.5) * 200
        positions[i * 3 + 2] = -depth / 2
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
    
    // Scintillement pour les petites étoiles (variation globale subtile)
    if (twinkle && meshRef.current.material) {
      const baseVariation = 0.8 + Math.sin(time * 0.2) * 0.2
      meshRef.current.material.opacity = opacity * baseVariation
    }
  })
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        map={spriteTexture}
        vertexColors
        transparent
        opacity={opacity}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
        alphaTest={0.1}
      />
    </points>
  )
}

export default function Starfield({ mousePosition, scrollProgress = 0, isHeroSlide = false }) {
  const { camera } = useThree()
  const driftRef = useRef({ x: 0, y: 0 })
  const baseZRef = useRef(0)
  
  // Configuration de la caméra
  useEffect(() => {
    camera.fov = 75
    camera.near = 0.1
    camera.far = 1000
    camera.position.z = 0
    baseZRef.current = 0
    camera.updateProjectionMatrix()
  }, [camera])
  
  // Dérive de la caméra, parallaxe avec la souris et effet de profondeur au scroll
  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    // Dérive lente de la caméra (mouvement aléatoire doux)
    const targetDriftX = Math.sin(time * 0.1) * 0.3
    const targetDriftY = Math.cos(time * 0.15) * 0.3
    driftRef.current.x += (targetDriftX - driftRef.current.x) * 0.01
    driftRef.current.y += (targetDriftY - driftRef.current.y) * 0.01
    
    // Parallaxe avec la souris (3-6% de décalage)
    let mouseX = 0
    let mouseY = 0
    if (mousePosition.current) {
      mouseX = mousePosition.current.x * 0.06
      mouseY = mousePosition.current.y * 0.06
    }
    
    // Effet de profondeur au scroll (1-2% de mouvement Z)
    const scrollZ = scrollProgress * 2 // Max 2 unités de profondeur
    baseZRef.current += (scrollZ - baseZRef.current) * 0.05
    camera.position.z = baseZRef.current
    
    // Combiner dérive et parallaxe
    camera.rotation.x = driftRef.current.y + mouseY
    camera.rotation.y = driftRef.current.x + mouseX
  })
  
  const whiteColor = new THREE.Color(1, 1, 1)
  
  return (
    <>
      {/* Couche 1 - Proche: grandes étoiles, légèrement floues */}
      <StarLayer
        count={200}
        size={0.6}
        speed={isHeroSlide ? 3 : 2}
        depth={100}
        color={whiteColor}
        opacity={0.9}
        twinkle={false}
        parallaxFactor={1.2}
      />
      
      {/* Couche 2 - Milieu: taille moyenne, plus de densité */}
      <StarLayer
        count={500}
        size={0.35}
        speed={isHeroSlide ? 1.5 : 1}
        depth={200}
        color={whiteColor}
        opacity={0.8}
        twinkle={false}
        parallaxFactor={1.0}
      />
      
      {/* Couche 3 - Loin: très petites étoiles, plus haute densité, scintillent */}
      <StarLayer
        count={1000}
        size={0.2}
        speed={isHeroSlide ? 0.75 : 0.5}
        depth={400}
        color={whiteColor}
        opacity={0.7}
        twinkle={true}
        parallaxFactor={0.8}
      />
    </>
  )
}

