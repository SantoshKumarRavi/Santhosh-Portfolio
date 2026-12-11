import {
  ACESFilmicToneMapping, CylinderGeometry, DirectionalLight, Group, HemisphereLight,
  LatheGeometry, Mesh, MeshStandardMaterial, OrthographicCamera, PointLight, Scene,
  Vector2, WebGLRenderer,
} from 'three'

export function mountRocketModel(craft: HTMLElement) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, failIfMajorPerformanceCaveat: true })
  if (!context) return

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.setSize(60, 120, false)
  renderer.setClearColor(0, 0)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.25

  const scene = new Scene()
  const camera = new OrthographicCamera(-2.15, 2.15, 4.3, -4.3, .1, 30)
  camera.position.z = 12
  const vehicle = new Group()
  scene.add(vehicle)

  const body = new MeshStandardMaterial({ color: '#e6e2d6', metalness: .2, roughness: .32 })
  const steel = new MeshStandardMaterial({ color: '#53616a', metalness: .45, roughness: .39 })
  const graphite = new MeshStandardMaterial({ color: '#222c32', metalness: .22, roughness: .48 })
  const copper = new MeshStandardMaterial({ color: '#ac5736', metalness: .26, roughness: .44 })

  const cylinder = (group: Group, x: number, y: number, radius: number, base: number, height: number, material: MeshStandardMaterial) => {
    const mesh = new Mesh(new CylinderGeometry(radius, base, height, 28), material)
    mesh.position.set(x, y, 0)
    group.add(mesh)
  }

  const nose = (x: number, radius: number, base: number, height: number) => {
    const profile = [[1, 0], [.99, .16], [.91, .35], [.75, .55], [.5, .76], [.24, .91], [.06, .99], [0, 1]]
    const mesh = new Mesh(new LatheGeometry(profile.map(([r, y]) => new Vector2(r * radius, y * height)), 32), body)
    mesh.position.set(x, base, 0)
    vehicle.add(mesh)
  }

  cylinder(vehicle, 0, .88, .51, .51, 3.62, body)
  nose(0, .51, 2.69, .99)
  cylinder(vehicle, 0, 2.55, .515, .515, .14, graphite)
  cylinder(vehicle, 0, 1.1, .515, .515, .13, copper)
  cylinder(vehicle, 0, -.82, .515, .515, .25, graphite)
  cylinder(vehicle, 0, -1.13, .48, .35, .38, steel)
  cylinder(vehicle, 0, -1.42, .2, .31, .22, graphite)

  for (const x of [-.75, .75]) {
    cylinder(vehicle, x, .31, .26, .26, 2.62, body)
    nose(x, .26, 1.62, .62)
    cylinder(vehicle, x, .62, .263, .263, .12, copper)
    cylinder(vehicle, x, -.91, .267, .267, .15, graphite)
    cylinder(vehicle, x, -1.1, .14, .21, .23, steel)
  }

  scene.add(new HemisphereLight(0xe4efff, 0x687174, 1.6))
  const sunlight = new DirectionalLight(0xffeedc, 3.05)
  sunlight.position.set(-4, 5, 5)
  scene.add(sunlight)
  const rim = new DirectionalLight(0xbcd6fc, 2.2)
  rim.position.set(4, 1, -4)
  scene.add(rim)
  const engineLight = new PointLight(0xff9d56, 0, 4, 2)
  engineLight.position.set(0, -2.05, .72)
  scene.add(engineLight)

  const render = (flightTime = 0) => {
    vehicle.rotation.set(flightTime * .052, -.35 + Math.sin(flightTime * 1.45) * .63, 0)
    engineLight.intensity = flightTime > 0 ? 4 + Math.sin(flightTime * 42) * 1.3 : 0
    renderer.render(scene, camera)
  }

  render()
  craft.prepend(canvas)
  craft.classList.add('has-rocket-model')
  canvas.addEventListener('webglcontextlost', () => {
    canvas.remove()
    craft.classList.remove('has-rocket-model')
  }, { once: true })

  return {
    render,
    dispose() {
      vehicle.traverse(object => { if (object instanceof Mesh) object.geometry.dispose() })
      for (const material of [body, steel, graphite, copper]) material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
