import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const ROTATION_SPEED = 0.0035
const ACCENT = 0x49c5b1
const EARTH_TEXTURE = `${import.meta.env.BASE_URL}earth-texture.jpg`

export default function Globe3D({ size = 124, paused = false }) {
  const containerRef = useRef(null)
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.z = 3.1

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(size, size)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Earth sphere with diffuse map + subtle ocean specular
    const earthGeom = new THREE.SphereGeometry(1, 64, 64)
    const loader = new THREE.TextureLoader()
    const earthTexture = loader.load(EARTH_TEXTURE)
    earthTexture.colorSpace = THREE.SRGBColorSpace
    earthTexture.anisotropy = 4
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTexture,
      specular: new THREE.Color(0x1a3344),
      shininess: 14,
    })
    const earth = new THREE.Mesh(earthGeom, earthMat)
    earth.rotation.x = 0.18 // gentle axial tilt
    scene.add(earth)

    // Lighting: soft ambient + warm directional "sun"
    const ambient = new THREE.AmbientLight(0xffffff, 0.65)
    scene.add(ambient)
    const sun = new THREE.DirectionalLight(0xfff5e4, 1.05)
    sun.position.set(2.2, 1.4, 2.6)
    scene.add(sun)

    // Atmospheric halo (back-side additive — accent-tinted)
    const haloGeom = new THREE.SphereGeometry(1.18, 32, 32)
    const haloMat = new THREE.MeshBasicMaterial({
      color: ACCENT,
      transparent: true,
      opacity: 0.11,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const halo = new THREE.Mesh(haloGeom, haloMat)
    scene.add(halo)

    let frameId
    let mounted = true
    const tick = () => {
      if (!mounted) return
      if (!pausedRef.current) earth.rotation.y += ROTATION_SPEED
      renderer.render(scene, camera)
      frameId = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      mounted = false
      if (frameId) cancelAnimationFrame(frameId)
      earthGeom.dispose()
      earthMat.dispose()
      earthTexture.dispose()
      haloGeom.dispose()
      haloMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [size])

  return (
    <div
      ref={containerRef}
      style={{ width: size, height: size, lineHeight: 0 }}
      aria-hidden="true"
    />
  )
}
