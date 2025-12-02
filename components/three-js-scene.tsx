"use client"

import { useEffect, useRef } from "react"

interface ThreeSceneProps {
  height?: number
}

export function ThreeJSScene({ height = 600 }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Dynamically import Three.js
    import("three").then(
      ({
        Scene,
        PerspectiveCamera,
        WebGLRenderer,
        BufferGeometry,
        BufferAttribute,
        Points,
        PointsMaterial,
        Color,
        Vector3,
      }) => {
        // Scene setup
        const scene = new Scene()
        scene.background = new Color(0x0a0a0a)

        const camera = new PerspectiveCamera(75, container.clientWidth / height, 0.1, 1000)
        camera.position.z = 50

        const renderer = new WebGLRenderer({ antialias: true, alpha: true })
        renderer.setSize(container.clientWidth, height)
        renderer.setPixelRatio(window.devicePixelRatio)
        container.appendChild(renderer.domElement)

        // Create particles
        const particlesGeometry = new BufferGeometry()
        const particlesCount = 1000

        const posArray = new Float32Array(particlesCount * 3)
        for (let i = 0; i < particlesCount * 3; i += 3) {
          posArray[i] = (Math.random() - 0.5) * 200
          posArray[i + 1] = (Math.random() - 0.5) * 200
          posArray[i + 2] = (Math.random() - 0.5) * 200
        }

        particlesGeometry.setAttribute("position", new BufferAttribute(posArray, 3))

        const particlesMaterial = new PointsMaterial({
          size: 0.5,
          color: 0x9370db,
          sizeAttenuation: true,
          transparent: true,
          opacity: 0.6,
        })

        const particles = new Points(particlesGeometry, particlesMaterial)
        scene.add(particles)

        // Animation loop
        let animationId: number
        const animate = () => {
          animationId = requestAnimationFrame(animate)

          // Rotate particles
          particles.rotation.x += 0.0001
          particles.rotation.y += 0.0002

          renderer.render(scene, camera)
        }

        animate()

        // Handle resize
        const handleResize = () => {
          const width = container.clientWidth
          camera.aspect = width / height
          camera.updateProjectionMatrix()
          renderer.setSize(width, height)
        }

        window.addEventListener("resize", handleResize)

        // Cleanup
        return () => {
          window.removeEventListener("resize", handleResize)
          cancelAnimationFrame(animationId)
          container.removeChild(renderer.domElement)
        }
      },
    )
  }, [height])

  return <div ref={containerRef} className="w-full" style={{ height: `${height}px` }} />
}
