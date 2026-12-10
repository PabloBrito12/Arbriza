import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const fallbackLogo = '/icons/logo_blanco.svg'

export default function Logo3D({ active, reducedMotion }: { active: boolean; reducedMotion: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const frameRef = useRef(0)
  const frameIntervalRef = useRef(1000 / 60)
  const [pageVisible, setPageVisible] = useState(true)
  const startedAtRef = useRef<number | null>(null)
  const pointer = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const renderRef = useRef<((elapsed: number) => void) | null>(null)
  const reducedMotionRef = useRef(reducedMotion)
  reducedMotionRef.current = reducedMotion
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === 'visible')
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    if (!canvas || !host) return
    let disposed = false
    let resizeObserver: ResizeObserver | undefined
    let environmentTarget: THREE.WebGLRenderTarget | undefined
    let logoGroup: THREE.Group | undefined
    const materials: THREE.Material[] = []
    const geometries: THREE.BufferGeometry[] = []
    let renderer: THREE.WebGLRenderer | undefined

    const setup = async () => {
      try {
        const svgResponse = await fetch(fallbackLogo)
        if (!svgResponse.ok) throw new Error('Logo SVG unavailable')
        const svgText = await svgResponse.text()
        if (disposed) return

        const device = navigator as Navigator & { deviceMemory?: number; hardwareConcurrency?: number }
        const smallScreen = window.matchMedia('(max-width: 640px)').matches
        const lowPower = smallScreen || (device.hardwareConcurrency !== undefined && device.hardwareConcurrency <= 4) || (device.deviceMemory !== undefined && device.deviceMemory <= 4)
        frameIntervalRef.current = lowPower ? 1000 / 30 : 1000 / 60

        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !lowPower, powerPreference: 'high-performance' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.2 : 1.5))
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.2
        renderer.shadowMap.enabled = !lowPower
        renderer.shadowMap.type = THREE.VSMShadowMap
        renderer.setClearColor(0x000000, 0)
        rendererRef.current = renderer

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30)
        camera.position.set(0, 0, 3.1)
        camera.lookAt(0, 0, 0)

        const pmrem = new THREE.PMREMGenerator(renderer)
        environmentTarget = pmrem.fromScene(new RoomEnvironment(), 0.035)
        scene.environment = environmentTarget.texture
        pmrem.dispose()

        scene.add(new THREE.HemisphereLight(0xe9f1ff, 0x14162d, 1.15))
        const key = new THREE.DirectionalLight(0xffffff, 4.1)
        key.position.set(-3.5, 4.5, 5)
        key.castShadow = !lowPower
        key.shadow.mapSize.set(lowPower ? 512 : 1024, lowPower ? 512 : 1024)
        key.shadow.camera.left = -2.5
        key.shadow.camera.right = 2.5
        key.shadow.camera.top = 2
        key.shadow.camera.bottom = -2
        key.shadow.radius = 5
        key.shadow.blurSamples = 8
        scene.add(key)
        const blueRim = new THREE.PointLight(0x317eff, 32, 8, 2)
        blueRim.position.set(2.2, 0.8, -0.3)
        scene.add(blueRim)
        const violetRim = new THREE.PointLight(0x7162ff, 17, 7, 2)
        violetRim.position.set(-2.5, -1.2, 1.2)
        scene.add(violetRim)
        const frontFill = new THREE.PointLight(0xddeaff, 8, 7, 2)
        frontFill.position.set(0, -1, 3)
        scene.add(frontFill)

        const parsed = new SVGLoader().parse(svgText)
        const shapes = parsed.paths.flatMap((path) => path.toShapes())
        if (!shapes.length) throw new Error('Logo SVG has no extrudable paths')

        const faceMaterial = new THREE.MeshPhysicalMaterial({
          color: 0xf3f5ff, metalness: 0.82, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12,
          envMapIntensity: 1.7, emissive: 0x071c42, emissiveIntensity: 0.08,
        })
        const edgeMaterial = new THREE.MeshPhysicalMaterial({
          color: 0x8eb9f5, metalness: 0.9, roughness: 0.24, clearcoat: 0.9, clearcoatRoughness: 0.18,
          envMapIntensity: 1.8, emissive: 0x071c42, emissiveIntensity: 0.16,
        })
        materials.push(faceMaterial, edgeMaterial)
        logoGroup = new THREE.Group()
        for (const shape of shapes) {
          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 46,
            bevelEnabled: true,
            bevelSegments: 3,
            steps: 1,
            bevelSize: 5,
            bevelThickness: 5,
            curveSegments: 8,
          })
          geometry.computeVertexNormals()
          geometries.push(geometry)
          const mesh = new THREE.Mesh(geometry, [faceMaterial, edgeMaterial])
          mesh.castShadow = !lowPower
          mesh.receiveShadow = true
          logoGroup.add(mesh)
        }
        const bounds = new THREE.Box3().setFromObject(logoGroup)
        const center = bounds.getCenter(new THREE.Vector3())
        const size = bounds.getSize(new THREE.Vector3())
        const scale = 2.28 / size.x
        logoGroup.scale.set(scale, -scale, scale)
        logoGroup.position.set(-center.x * scale + 0.42, center.y * scale, -center.z * scale)
        scene.add(logoGroup)

        if (!lowPower) {
          const shadowGeometry = new THREE.PlaneGeometry(5, 3.5)
          const shadowMaterial = new THREE.ShadowMaterial({ color: 0x334a94, opacity: 0.22 })
          geometries.push(shadowGeometry)
          materials.push(shadowMaterial)
          const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial)
          shadow.position.z = -0.18
          shadow.receiveShadow = true
          scene.add(shadow)
        }

        const colorStops = [0xf7f8ff, 0xdde3f2, 0xb9d8ff, 0x6da7ff, 0x315fe8, 0xf7f8ff].map((color) => new THREE.Color(color))
        const animatedBlue = new THREE.Color(0x2f75ff)
        const currentColor = new THREE.Color()
        const resize = () => {
          if (!renderer || !host) return
          const { width, height } = host.getBoundingClientRect()
          if (width === 0 || height === 0) return
          renderer.setSize(width, height, false)
          camera.aspect = width / height
          camera.updateProjectionMatrix()
        }
        resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(host)
        resize()

        renderRef.current = (elapsed) => {
          if (!renderer || !logoGroup) return
          pointer.current.x += (pointer.current.targetX - pointer.current.x) * 0.045
          pointer.current.y += (pointer.current.targetY - pointer.current.y) * 0.045
          const time = reducedMotionRef.current ? 0 : elapsed
          logoGroup.rotation.y = time * 0.16 + pointer.current.x * 0.18
          logoGroup.rotation.x = Math.sin(time * 0.65) * 0.045 - pointer.current.y * 0.12
          logoGroup.rotation.z = Math.sin(time * 0.36) * 0.018
          logoGroup.position.y = center.y * scale + Math.sin(time * 0.72) * 0.025 + pointer.current.y * 0.018

          const colorPhase = (time / 17) % 1
          const colorPosition = colorPhase * (colorStops.length - 1)
          const colorIndex = Math.min(Math.floor(colorPosition), colorStops.length - 2)
          const startColor = colorStops[colorIndex] ?? colorStops[0]
          const endColor = colorStops[colorIndex + 1] ?? startColor
          if (startColor && endColor) {
            currentColor.copy(startColor).lerp(endColor, colorPosition - colorIndex)
          }
          faceMaterial.color.copy(currentColor)
          faceMaterial.emissive.copy(animatedBlue).multiplyScalar(0.08 + 0.3 * colorPhase)
          edgeMaterial.color.copy(currentColor).lerp(animatedBlue, 0.34)
          edgeMaterial.emissive.copy(animatedBlue).multiplyScalar(0.18 + 0.55 * colorPhase)
          blueRim.intensity = 22 + Math.sin(time * 0.52) * 8 + Math.abs(pointer.current.x) * 12
          blueRim.position.x = 2.2 - pointer.current.x * 0.3
          blueRim.position.y = 0.8 + pointer.current.y * 0.25
          renderer.render(scene, camera)
        }
        setReady(true)
      } catch {
        renderer?.dispose()
        rendererRef.current = null
      }
    }
    void setup()

    return () => {
      disposed = true
      resizeObserver?.disconnect()
      renderRef.current = null
      renderer?.dispose()
      renderer?.forceContextLoss()
      rendererRef.current = null
      environmentTarget?.dispose()
      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
    }
  }, [])

  useEffect(() => {
    if (!active || !pageVisible || !ready || !renderRef.current) return
    if (startedAtRef.current === null) startedAtRef.current = performance.now()
    let lastFrame = 0
    const loop = (now: number) => {
      if (now - lastFrame >= frameIntervalRef.current) {
        renderRef.current?.((now - (startedAtRef.current ?? now)) / 1000)
        lastFrame = now
      }
      frameRef.current = requestAnimationFrame(loop)
    }
    frameRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frameRef.current)
  }, [active, pageVisible, ready])

  const updatePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    pointer.current.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
  }

  const resetPointer = () => {
    pointer.current.targetX = 0
    pointer.current.targetY = 0
  }

  return (
    <div ref={hostRef} className="hero__3d" onPointerMove={updatePointer} onPointerLeave={resetPointer} aria-hidden="true">
      <img className={`hero__fallback ${ready ? 'hero__fallback--ready' : ''}`} src={fallbackLogo} alt="" fetchPriority="high" />
      <canvas ref={canvasRef} className={`hero__canvas ${ready ? 'hero__canvas--ready' : ''}`} />
    </div>
  )
}
