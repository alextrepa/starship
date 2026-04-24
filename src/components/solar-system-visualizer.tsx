import { useEffect, useMemo, useRef, useState } from 'react'
import { Play, RotateCcw, X } from 'lucide-react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Button } from '@/components/ui/button'
import type { Destination } from '@/lib/types'

type SolarSystemVisualizerProps = {
  destination: Destination
  passengerName: string
  onClose: () => void
}

type PlanetModel = {
  id: string
  name: string
  radius: number
  orbit: number
  color: string
  ring?: boolean
}

const planets: PlanetModel[] = [
  { id: 'mercury', name: 'Mercury', radius: 0.18, orbit: 2.2, color: '#a6a09a' },
  { id: 'venus-cloud-9', name: 'Venus', radius: 0.32, orbit: 3.2, color: '#f6b56f' },
  { id: 'earth', name: 'Earth', radius: 0.34, orbit: 4.3, color: '#46b5ff' },
  { id: 'mars', name: 'Mars', radius: 0.26, orbit: 5.6, color: '#e56f4c' },
  { id: 'jupiter', name: 'Jupiter', radius: 0.78, orbit: 8.1, color: '#d8a46b' },
  { id: 'saturn', name: 'Saturn', radius: 0.68, orbit: 10.7, color: '#e2c17d', ring: true },
  { id: 'uranus', name: 'Uranus', radius: 0.48, orbit: 12.9, color: '#8ed7d9' },
  { id: 'neptune', name: 'Neptune', radius: 0.46, orbit: 15, color: '#4b79ff' },
]

const destinationTargets: Record<string, { label: string; orbit: number; angle: number; color: string }> = {
  luna: { label: 'Luna', orbit: 4.72, angle: 0.72, color: '#d8dee9' },
  mars: { label: 'Mars', orbit: 5.6, angle: 2.16, color: '#e56f4c' },
  'venus-cloud-9': { label: 'Venus Cloud 9', orbit: 3.2, angle: -1.18, color: '#f6b56f' },
  europa: { label: 'Europa', orbit: 8.75, angle: 0.58, color: '#c9f3ff' },
  ganymede: { label: 'Ganymede', orbit: 9.15, angle: 0.92, color: '#b9b0a8' },
  titan: { label: 'Titan', orbit: 11.55, angle: -0.82, color: '#e4aa4f' },
}

function positionFromOrbit(orbit: number, angle: number) {
  return new THREE.Vector3(Math.cos(angle) * orbit, 0, Math.sin(angle) * orbit)
}

function createTextSprite(text: string, color = '#eef8ff') {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const context = canvas.getContext('2d')

  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.font = '600 34px Avenir Next, Trebuchet MS, sans-serif'
    context.fillStyle = color
    context.textAlign = 'center'
    context.fillText(text, canvas.width / 2, 70)
  }

  const texture = new THREE.CanvasTexture(canvas)
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true })
  const sprite = new THREE.Sprite(material)
  sprite.scale.set(1.9, 0.48, 1)
  return sprite
}

export function SolarSystemVisualizer({ destination, passengerName, onClose }: SolarSystemVisualizerProps) {
  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const runRef = useRef<(() => void) | null>(null)
  const resetRef = useRef<(() => void) | null>(null)
  const [isRunning, setIsRunning] = useState(false)

  const target = useMemo(() => destinationTargets[destination.id] ?? destinationTargets.mars, [destination.id])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => {
    const host = canvasHostRef.current
    if (!host) {
      return
    }

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#050816')
    scene.fog = new THREE.Fog('#050816', 18, 42)

    const camera = new THREE.PerspectiveCamera(50, host.clientWidth / host.clientHeight, 0.1, 100)
    camera.position.set(0, 10.5, 18)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.07
    controls.minDistance = 7
    controls.maxDistance = 32
    controls.target.set(0, 0, 0)

    scene.add(new THREE.AmbientLight('#93c5fd', 0.55))
    const sunlight = new THREE.PointLight('#fff4c4', 280, 44)
    sunlight.position.set(0, 0, 0)
    scene.add(sunlight)

    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 48, 48),
      new THREE.MeshBasicMaterial({ color: '#ffd166' }),
    )
    scene.add(sun)

    const starGeometry = new THREE.BufferGeometry()
    const starPositions: number[] = []
    for (let index = 0; index < 420; index += 1) {
      starPositions.push(
        (Math.random() - 0.5) * 56,
        (Math.random() - 0.5) * 32,
        (Math.random() - 0.5) * 56,
      )
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3))
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: '#e0f2fe', size: 0.035, transparent: true, opacity: 0.9 }),
    )
    scene.add(stars)

    const earthPosition = positionFromOrbit(4.3, 0)
    const destinationPosition = positionFromOrbit(target.orbit, target.angle)

    planets.forEach((planet) => {
      const position = planet.id === 'earth' ? earthPosition : positionFromOrbit(planet.orbit, planet.id === 'venus-cloud-9' ? -1.18 : planet.orbit * 0.38)
      const orbit = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(
          new THREE.EllipseCurve(0, 0, planet.orbit, planet.orbit, 0, Math.PI * 2, false, 0)
            .getPoints(144)
            .map((point) => new THREE.Vector3(point.x, -0.02, point.y)),
        ),
        new THREE.LineBasicMaterial({ color: '#334155', transparent: true, opacity: 0.42 }),
      )
      scene.add(orbit)

      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(planet.radius, 36, 36),
        new THREE.MeshStandardMaterial({
          color: planet.color,
          roughness: 0.72,
          metalness: 0.08,
          emissive: planet.id === destination.id ? new THREE.Color(planet.color).multiplyScalar(0.24) : '#000000',
        }),
      )
      mesh.position.copy(position)
      scene.add(mesh)

      if (planet.ring) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.88, 1.22, 64),
          new THREE.MeshBasicMaterial({ color: '#f7d99b', side: THREE.DoubleSide, transparent: true, opacity: 0.55 }),
        )
        ring.rotation.x = Math.PI / 2.4
        ring.position.copy(position)
        scene.add(ring)
      }

      const label = createTextSprite(planet.name)
      label.position.set(position.x, planet.radius + 0.5, position.z)
      scene.add(label)
    })

    if (!planets.some((planet) => planet.id === destination.id)) {
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(destination.id === 'luna' ? 0.14 : 0.2, 28, 28),
        new THREE.MeshStandardMaterial({ color: target.color, roughness: 0.85 }),
      )
      moon.position.copy(destinationPosition)
      scene.add(moon)

      const label = createTextSprite(target.label, '#fff7ed')
      label.position.set(destinationPosition.x, 0.72, destinationPosition.z)
      scene.add(label)
    }

    const path = new THREE.QuadraticBezierCurve3(
      earthPosition,
      new THREE.Vector3((earthPosition.x + destinationPosition.x) / 2, 3.6, (earthPosition.z + destinationPosition.z) / 2),
      destinationPosition,
    )
    const pathPoints = path.getPoints(96)
    const pathLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pathPoints),
      new THREE.LineBasicMaterial({ color: '#67e8f9', transparent: true, opacity: 0.95 }),
    )
    scene.add(pathLine)

    const ship = new THREE.Group()
    const body = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.7, 24),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', metalness: 0.38, roughness: 0.32 }),
    )
    body.rotation.x = Math.PI / 2
    ship.add(body)

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.34, 18),
      new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: 0.78 }),
    )
    flame.rotation.x = -Math.PI / 2
    flame.position.z = -0.5
    ship.add(flame)
    ship.position.copy(earthPosition)
    scene.add(ship)

    let animationFrame = 0
    let progress = 0
    let running = false
    const clock = new THREE.Clock()

    runRef.current = () => {
      progress = 0
      running = true
      setIsRunning(true)
    }
    resetRef.current = () => {
      progress = 0
      running = false
      ship.position.copy(earthPosition)
      setIsRunning(false)
    }

    function resize() {
      if (!host) {
        return
      }
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }

    function animate() {
      const delta = clock.getDelta()
      stars.rotation.y += delta * 0.018
      sun.rotation.y += delta * 0.16

      if (running) {
        progress = Math.min(progress + delta * 0.22, 1)
        const nextPosition = path.getPoint(progress)
        const lookPosition = path.getPoint(Math.min(progress + 0.02, 1))
        ship.position.copy(nextPosition)
        ship.lookAt(lookPosition)

        if (progress >= 1) {
          running = false
          setIsRunning(false)
        }
      }

      controls.update()
      renderer.render(scene, camera)
      animationFrame = window.requestAnimationFrame(animate)
    }

    window.addEventListener('resize', resize)
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(animationFrame)
      controls.dispose()
      renderer.dispose()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          object.geometry.dispose()
          const material = object.material
          if (Array.isArray(material)) {
            material.forEach((item) => item.dispose())
          } else {
            material.dispose()
          }
        }
      })
      host.removeChild(renderer.domElement)
    }
  }, [destination.id, target, onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/82 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualize the travel to ${destination.name}`}
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[1.75rem] border border-cyan-200/30 bg-slate-950 text-white shadow-panel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Solar route simulator</p>
            <h2 className="font-display text-2xl">Earth to {destination.name}</h2>
            <p className="text-sm text-slate-300">{passengerName}'s Starship trajectory</p>
          </div>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10" onClick={onClose} aria-label="Close visualizer">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="relative min-h-[420px] flex-1 sm:min-h-[560px]">
          <div ref={canvasHostRef} className="h-[64vh] min-h-[420px] w-full sm:min-h-[560px]" data-testid="solar-system-canvas" />
          <div className="pointer-events-none absolute left-4 top-4 max-w-xs rounded-2xl border border-white/10 bg-slate-950/72 px-4 py-3 text-sm text-slate-200">
            Drag to rotate. Scroll to zoom. The cyan arc is the route from Earth to {destination.name}.
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
          <div className="text-sm text-slate-300">
            Destination lock: <span className="font-semibold text-cyan-200">{target.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => resetRef.current?.()}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
            <Button className="bg-cyan-400 text-slate-950 hover:bg-cyan-300" onClick={() => runRef.current?.()} disabled={isRunning}>
              <Play className="mr-2 h-4 w-4 fill-current" />
              {isRunning ? 'Running' : 'Play run'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
