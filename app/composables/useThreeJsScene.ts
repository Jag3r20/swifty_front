import type { Ref } from 'vue'

export interface LabelPosition {
  y: number
  lineWidth: number
}

/**
 * Encapsulates the THREE.js floor layer 3D scene.
 *
 * @param containerRef - The DOM element to render the canvas into
 * @param activeLayer  - Reactive index of the currently hovered/active layer (null = none)
 * @returns labelPositions (2D screen coords for overlay labels), plus init/cleanup functions
 */
export const useThreeJsScene = (
  containerRef: Ref<HTMLElement | null>,
  activeLayer: Ref<number | null>
) => {
  const labelPositions = ref<LabelPosition[]>([
    { y: 100, lineWidth: 60 },
    { y: 180, lineWidth: 60 },
    { y: 260, lineWidth: 60 },
    { y: 340, lineWidth: 60 },
  ])

  // All THREE.js state kept in module-local variables (not reactive — no need)
  let THREE: typeof import('three') | null = null
  let scene: import('three').Scene
  let camera: import('three').PerspectiveCamera
  let renderer: import('three').WebGLRenderer
  let layerMeshes: import('three').Mesh[] = []
  let animationId = 0
  let targetRotationY = 0
  let currentRotationY = 0
  let startTime = 0

  const LAYER_COLORS = [0xff7e47, 0x4caf50, 0x2196f3, 0x757575]
  const LAYER_THICKNESSES = [0.15, 0.4, 0.2, 0.8]
  const LAYER_ROUGHNESS = [0.1, 0.3, 0.4, 0.8]
  const LAYER_GAP = 0.15

  const projectToScreen = (
    position: import('three').Vector3
  ): { x: number; y: number } => {
    if (!camera || !containerRef.value) return { x: 0, y: 0 }
    const vector = position.clone()
    vector.project(camera)
    const { clientWidth: w, clientHeight: h } = containerRef.value
    return {
      x: (vector.x * 0.5 + 0.5) * w,
      y: (-vector.y * 0.5 + 0.5) * h,
    }
  }

  const animate = () => {
    animationId = requestAnimationFrame(animate)
    const elapsed = (Date.now() - startTime) * 0.001

    targetRotationY = elapsed * 0.2
    currentRotationY += (targetRotationY - currentRotationY) * 0.05

    layerMeshes.forEach((layer, index) => {
      layer.rotation.y = currentRotationY

      const isActive = activeLayer.value === index
      const hasActive = activeLayer.value !== null
      const mat = layer.material as import('three').MeshStandardMaterial

      if (isActive) {
        layer.userData.targetX = 0.8
        layer.userData.targetY = layer.userData.originalY + 0.3
        layer.userData.targetScale = 1.05
        mat.emissive = mat.color.clone()
        mat.emissiveIntensity = 0.3
        mat.opacity = 1
      } else if (hasActive) {
        const above = index < (activeLayer.value as number)
        layer.userData.targetY = layer.userData.originalY + (above ? 0.4 : -0.4)
        layer.userData.targetX = 0
        layer.userData.targetScale = 0.98
        mat.emissiveIntensity = 0
        mat.opacity = 0.5
      } else {
        layer.userData.targetY = layer.userData.originalY
        layer.userData.targetX = 0
        layer.userData.targetScale = 1
        mat.emissiveIntensity = 0
        mat.opacity = 0.95
      }

      const ease = 0.08
      layer.position.y += (layer.userData.targetY - layer.position.y) * ease
      layer.position.x += (layer.userData.targetX - layer.position.x) * ease

      const current = layer.scale.x
      const target = layer.userData.targetScale
      const next = current + (target - current) * ease
      layer.scale.set(next, next, next)

      const floatAmt = hasActive ? 0.005 : 0.02
      layer.position.y += Math.sin(elapsed * 0.5 + index * 0.5) * floatAmt

      const screenPos = projectToScreen(
        new THREE!.Vector3(layer.position.x, layer.position.y, layer.position.z)
      )
      const containerW = containerRef.value?.clientWidth ?? 800
      const lineWidth = Math.max(20, containerW - 200 - screenPos.x)
      const prev = labelPositions.value[index]
      labelPositions.value[index] = {
        y: prev.y + (screenPos.y - prev.y) * 0.15,
        lineWidth,
      }
    })

    renderer.render(scene, camera)
  }

  const onWindowResize = () => {
    if (!containerRef.value || !camera || !renderer) return
    const { clientWidth: w, clientHeight: h } = containerRef.value
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }

  const init = async () => {
    if (!containerRef.value) return

    // Dynamic import — keeps THREE.js out of the initial bundle
    THREE = await import('three')

    // Re-check after async gap — component may have unmounted during import
    if (!containerRef.value) return

    const { clientWidth: w, clientHeight: h } = containerRef.value
    startTime = Date.now()

    scene = new THREE.Scene()
    scene.background = null

    camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 1000)
    camera.position.set(5, 4, 5)
    camera.lookAt(0, 0.8, 0)

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setClearColor(0x000000, 0)
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    containerRef.value.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xffffff, 0.5))
    const dirLight = new THREE.DirectionalLight(0xffffff, 1)
    dirLight.position.set(5, 10, 5)
    dirLight.castShadow = false
    scene.add(dirLight)
    const backLight = new THREE.DirectionalLight(0xffffff, 0.3)
    backLight.position.set(-5, 5, -5)
    scene.add(backLight)

    let yPos = 0
    for (let i = 3; i >= 0; i--) {
      const geo = new THREE.BoxGeometry(3, LAYER_THICKNESSES[i], 3)
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 })
      )
      const mat = new THREE.MeshStandardMaterial({
        color: LAYER_COLORS[i],
        metalness: i === 0 ? 0.4 : 0.1,
        roughness: LAYER_ROUGHNESS[i],
        transparent: true,
        opacity: 0.95,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.y = yPos + LAYER_THICKNESSES[i] / 2
      mesh.castShadow = false
      mesh.receiveShadow = false
      mesh.add(edges)
      mesh.userData = {
        originalY: mesh.position.y,
        originalX: 0,
        index: 3 - i,
        targetY: mesh.position.y,
        targetX: 0,
        targetScale: 1,
      }
      layerMeshes.push(mesh)
      scene.add(mesh)
      yPos += LAYER_THICKNESSES[i] + LAYER_GAP
    }
    layerMeshes.reverse()

    window.addEventListener('resize', onWindowResize)
    animate()
  }

  const cleanup = () => {
    cancelAnimationFrame(animationId)
    window.removeEventListener('resize', onWindowResize)

    if (renderer) {
      renderer.dispose()
      if (containerRef.value?.contains(renderer.domElement)) {
        containerRef.value.removeChild(renderer.domElement)
      }
    }

    if (scene) {
      scene.traverse((obj: import('three').Object3D) => {
        const mesh = obj as import('three').Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m: import('three').Material) => m.dispose())
        }
      })
    }

    layerMeshes = []
  }

  return { labelPositions, init, cleanup }
}
