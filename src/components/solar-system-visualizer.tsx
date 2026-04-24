import { useEffect, useMemo, useRef, useState } from 'react'
import { Play, RotateCcw, X } from 'lucide-react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Button } from '@/components/ui/button'
import { destinations } from '@/lib/destinations'
import type { Destination } from '@/lib/types'

type SolarSystemVisualizerProps = {
  destination: Destination | null
  isTravelMode: boolean
  passengerName?: string
  onClose: () => void
}

type PlanetModel = {
  id: string
  name: string
  radius: number
  orbit: number
  angle: number
  color: string
  ring?: boolean
}

const planets: PlanetModel[] = [
  { id: 'mercury', name: 'Mercury', radius: 0.16, orbit: 2.1, angle: -0.7, color: '#9ca3af' },
  { id: 'venus-cloud-9', name: 'Venus', radius: 0.3, orbit: 3.15, angle: -1.18, color: '#f59e0b' },
  { id: 'earth', name: 'Earth', radius: 0.34, orbit: 4.25, angle: 0, color: '#38bdf8' },
  { id: 'mars', name: 'Mars', radius: 0.25, orbit: 5.55, angle: 2.16, color: '#fb714c' },
  { id: 'jupiter', name: 'Jupiter', radius: 0.78, orbit: 8.1, angle: 0.58, color: '#d8a46b' },
  { id: 'saturn', name: 'Saturn', radius: 0.68, orbit: 10.7, angle: -0.82, color: '#e2c17d', ring: true },
  { id: 'uranus', name: 'Uranus', radius: 0.48, orbit: 12.9, angle: 1.54, color: '#8ed7d9' },
  { id: 'neptune', name: 'Neptune', radius: 0.46, orbit: 15, angle: -2.2, color: '#4b79ff' },
]

const destinationTargets: Record<string, { label: string; orbit: number; angle: number; color: string }> = {
  luna: { label: 'Luna', orbit: 4.72, angle: 0.7, color: '#d8dee9' },
  mars: { label: 'Mars', orbit: 5.55, angle: 2.16, color: '#fb714c' },
  'venus-cloud-9': { label: 'Venus Cloud 9', orbit: 3.15, angle: -1.18, color: '#f59e0b' },
  europa: { label: 'Europa', orbit: 8.75, angle: 0.58, color: '#c9f3ff' },
  ganymede: { label: 'Ganymede', orbit: 9.15, angle: 0.92, color: '#b9b0a8' },
  titan: { label: 'Titan', orbit: 11.55, angle: -0.82, color: '#e4aa4f' },
}

function positionFromOrbit(orbit: number, angle: number) {
  return new THREE.Vector3(Math.cos(angle) * orbit, 0, Math.sin(angle) * orbit)
}

function createTextSprite(text: string, color = '#dffcff') {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const context = canvas.getContext('2d')

  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.font = '600 34px Orbitron, Exo 2, sans-serif'
    context.fillStyle = color
    context.textAlign = 'center'
    context.shadowBlur = 10
    context.shadowColor = color
    context.fillText(text, canvas.width / 2, 72)
  }

  const texture = new THREE.CanvasTexture(canvas)
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true })
  const sprite = new THREE.Sprite(material)
  sprite.scale.set(1.9, 0.48, 1)
  return sprite
}

export function SolarSystemVisualizer({
  destination,
  isTravelMode,
  passengerName,
  onClose,
}: SolarSystemVisualizerProps) {
  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const runRef = useRef<(() => void) | null>(null)
  const resetRef = useRef<(() => void) | null>(null)
  const modeRef = useRef(isTravelMode)
  const [isRunning, setIsRunning] = useState(false)

  const routeDestination = useMemo(() => destination ?? destinations.find((item) => item.id === 'mars') ?? null, [destination])
  const target = useMemo(
    () => (routeDestination ? destinationTargets[routeDestination.id] : destinationTargets.mars),
    [routeDestination],
  )

  useEffect(() => {
    modeRef.current = isTravelMode
  }, [isTravelMode])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && modeRef.current) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => {
    const host = canvasHostRef.current
    if (!host || !routeDestination) {
      return
    }

    const scene = new THREE.Scene()
    scene.background = null
    scene.fog = new THREE.Fog('#050714', 22, 50)

    const camera = new THREE.PerspectiveCamera(48, host.clientWidth / host.clientHeight, 0.1, 100)
    camera.position.set(3.2, 8.2, 16)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    host.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.07
    controls.enablePan = false
    controls.minDistance = 7
    controls.maxDistance = 34
    controls.target.set(0, 0, 0)

    scene.add(new THREE.AmbientLight('#8eeff0', 0.46))
    const sunlight = new THREE.PointLight('#fff2bd', 280, 44)
    scene.add(sunlight)

    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 48, 48),
      new THREE.MeshBasicMaterial({ color: '#ffcc4d', transparent: true, opacity: 0.92 }),
    )
    scene.add(sun)

    const backgroundSun = new THREE.Mesh(
      new THREE.SphereGeometry(4.85, 64, 64),
      new THREE.MeshBasicMaterial({ color: '#ff8500', transparent: true, opacity: 0 }),
    )
    backgroundSun.position.set(0.25, 8.95, -4.2)
    scene.add(backgroundSun)

    const starGeometry = new THREE.BufferGeometry()
    const starPositions: number[] = []
    for (let index = 0; index < 520; index += 1) {
      starPositions.push(
        (Math.random() - 0.5) * 62,
        (Math.random() - 0.5) * 36,
        (Math.random() - 0.5) * 62,
      )
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3))
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: '#ccfbf1', size: 0.032, transparent: true, opacity: 0.68 }),
    )
    scene.add(stars)

    const earthPosition = positionFromOrbit(4.25, 0)
    const destinationPosition = positionFromOrbit(target.orbit, target.angle)
    const labelSprites: THREE.Sprite[] = []

    planets.forEach((planet) => {
      const position = positionFromOrbit(planet.orbit, planet.angle)
      const orbit = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(
          new THREE.EllipseCurve(0, 0, planet.orbit, planet.orbit, 0, Math.PI * 2, false, 0)
            .getPoints(144)
            .map((point) => new THREE.Vector3(point.x, -0.02, point.y)),
        ),
        new THREE.LineBasicMaterial({ color: '#1f4f5a', transparent: true, opacity: 0.38 }),
      )
      scene.add(orbit)

      const isDestination = planet.id === routeDestination.id
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(planet.radius, 36, 36),
        new THREE.MeshStandardMaterial({
          color: planet.color,
          roughness: 0.72,
          metalness: 0.08,
          emissive: isDestination ? new THREE.Color(planet.color).multiplyScalar(0.3) : '#000000',
          transparent: true,
          opacity: 0.92,
        }),
      )
      mesh.position.copy(position)
      scene.add(mesh)

      if (planet.ring) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.88, 1.22, 64),
          new THREE.MeshBasicMaterial({ color: '#f7d99b', side: THREE.DoubleSide, transparent: true, opacity: 0.45 }),
        )
        ring.rotation.x = Math.PI / 2.4
        ring.position.copy(position)
        scene.add(ring)
      }

      const label = createTextSprite(planet.name, isDestination ? '#ff9634' : '#dffcff')
      label.position.set(position.x, planet.radius + 0.5, position.z)
      label.material.opacity = 0
      labelSprites.push(label)
      scene.add(label)
    })

    if (!planets.some((planet) => planet.id === routeDestination.id)) {
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(routeDestination.id === 'luna' ? 0.14 : 0.2, 28, 28),
        new THREE.MeshStandardMaterial({
          color: target.color,
          roughness: 0.85,
          emissive: new THREE.Color(target.color).multiplyScalar(0.18),
          transparent: true,
          opacity: 0.92,
        }),
      )
      moon.position.copy(destinationPosition)
      scene.add(moon)

      const label = createTextSprite(target.label, '#ff9634')
      label.position.set(destinationPosition.x, 0.72, destinationPosition.z)
      label.material.opacity = 0
      labelSprites.push(label)
      scene.add(label)
    }

    const path = new THREE.QuadraticBezierCurve3(
      earthPosition,
      new THREE.Vector3((earthPosition.x + destinationPosition.x) / 2, 3.6, (earthPosition.z + destinationPosition.z) / 2),
      destinationPosition,
    )
    const pathLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(path.getPoints(96)),
      new THREE.LineBasicMaterial({ color: '#00e5cc', transparent: true, opacity: 0 }),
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
      new THREE.MeshBasicMaterial({ color: '#ff9634', transparent: true, opacity: 0.8 }),
    )
    flame.rotation.x = -Math.PI / 2
    flame.position.z = -0.5
    ship.add(flame)
    ship.position.copy(earthPosition)
    ship.visible = false
    scene.add(ship)

    let animationFrame = 0
    let progress = 0
    let running = false
    const clock = new THREE.Clock()
    const quietCamera = new THREE.Vector3(3.2, 8.2, 16)
    const travelCamera = new THREE.Vector3(0, 10.5, 18)

    runRef.current = () => {
      progress = 0
      running = true
      ship.visible = true
      setIsRunning(true)
    }
    resetRef.current = () => {
      progress = 0
      running = false
      ship.position.copy(earthPosition)
      setIsRunning(false)
    }

    function resize() {
      camera.aspect = host.clientWidth / host.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(host.clientWidth, host.clientHeight)
    }

    function animate() {
      const delta = clock.getDelta()
      const active = modeRef.current
      const desiredCamera = active ? travelCamera : quietCamera
      const desiredTarget = active ? new THREE.Vector3(0, 0, 0) : new THREE.Vector3(0.65, 4.7, -3.4)

      camera.position.lerp(desiredCamera, active ? 0.068 : 0.035)
      controls.target.lerp(desiredTarget, active ? 0.064 : 0.045)
      controls.enabled = active
      stars.rotation.y += delta * (active ? 0.024 : 0.012)
      sun.rotation.y += delta * 0.16
      sun.material.opacity = THREE.MathUtils.lerp(sun.material.opacity, active ? 0.92 : 0, 0.06)
      backgroundSun.material.opacity = THREE.MathUtils.lerp(
        backgroundSun.material.opacity,
        active ? 0 : 0.96,
        active ? 0.035 : 0.06,
      )
      pathLine.material.opacity = THREE.MathUtils.lerp(pathLine.material.opacity, active ? 0.96 : 0.14, 0.06)
      labelSprites.forEach((label) => {
        label.material.opacity = THREE.MathUtils.lerp(label.material.opacity, active ? 0.92 : 0, 0.06)
      })

      if (!active && running) {
        running = false
        setIsRunning(false)
      }

      if (active && running) {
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

      if (!active) {
        ship.visible = false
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
  }, [routeDestination, target])

  return (
    <div
      className={[
        'fixed inset-0 overflow-hidden transition-all duration-700 ease-out',
        isTravelMode ? 'pointer-events-auto z-30 opacity-100' : 'pointer-events-none z-0 opacity-50',
      ].join(' ')}
      aria-hidden={!isTravelMode}
    >
      <div
        ref={canvasHostRef}
        className={[
          'h-full w-full transition-transform duration-[1200ms] ease-out',
          isTravelMode ? 'scale-100 translate-x-0 translate-y-0' : 'scale-[2.18] translate-x-[1%] translate-y-[-38%]',
        ].join(' ')}
        data-testid="solar-system-canvas"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0%,rgba(12,14,26,0.18)_42%,rgba(12,14,26,0.78)_100%)]" />
      <div
        className={[
          'pointer-events-none absolute inset-0 transition-opacity duration-700',
          isTravelMode ? 'opacity-0' : 'opacity-100',
        ].join(' ')}
      >
        <div className="absolute inset-0 backdrop-blur-[10px]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.07),rgba(255,255,255,0.015)_35%,rgba(0,229,204,0.04)_70%,rgba(180,77,255,0.05))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.10),transparent_18%),radial-gradient(circle_at_80%_72%,rgba(0,229,204,0.08),transparent_24%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.22)_0_1px,transparent_1px),radial-gradient(circle_at_70%_65%,rgba(255,255,255,0.12)_0_1px,transparent_1px)] [background-size:18px_18px,27px_27px]" />
      </div>

      {isTravelMode && routeDestination ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="pointer-events-auto rounded-2xl border border-neon-cyan/20 bg-background/55 px-4 py-3 shadow-neon-cyan backdrop-blur-md">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-neon-cyan">
                Solar route simulator
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide glow-cyan">
                Earth to {routeDestination.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {passengerName ? `${passengerName}'s ` : ''}Starship trajectory
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close visualizer" className="pointer-events-auto">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-background/50 px-4 py-3 shadow-neon-cyan backdrop-blur-md">
            <div className="font-display text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
              Destination lock: <span className="text-neon-orange">{target.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => resetRef.current?.()}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button onClick={() => runRef.current?.()} disabled={isRunning}>
                <Play className="mr-2 h-4 w-4 fill-current" />
                {isRunning ? 'Running' : 'Play run'}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
