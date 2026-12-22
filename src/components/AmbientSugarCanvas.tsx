import { useEffect, useRef } from 'react';

interface AmbientSugarCanvasProps {
  accentHex: string;
  isPaused: boolean;
}

/**
 * Partículas tridimensionais leves de açúcar caramelizado em Three.js.
 * - Carregado sob demanda (dynamic import)
 * - Respeita prefers-reduced-motion e pausa automática fora de vista
 * - DPR limitado a 1.5 e limpeza completa de WebGL ao desmontar
 * - Fallback silencioso se WebGL não estiver disponível
 */
export function AmbientSugarCanvas({ accentHex, isPaused }: AmbientSugarCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(isPaused);
  const colorRef = useRef(accentHex);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    colorRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    let isInView = true;
    let cleanupFn: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import('three');
        if (cancelled || !container) return;

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: 'low-power',
        });

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height);
        renderer.domElement.style.pointerEvents = 'none';
        renderer.domElement.setAttribute('aria-hidden', 'true');
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.z = 12;

        // Soft circular sprite texture generated on canvas
        const spriteCanvas = document.createElement('canvas');
        spriteCanvas.width = 64;
        spriteCanvas.height = 64;
        const ctx = spriteCanvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
          grad.addColorStop(0, 'rgba(255, 250, 240, 0.95)');
          grad.addColorStop(0.35, 'rgba(235, 185, 105, 0.55)');
          grad.addColorStop(1, 'rgba(235, 185, 105, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 64, 64);
        }
        const texture = new THREE.CanvasTexture(spriteCanvas);

        const count = window.innerWidth < 768 ? 22 : 36;
        const positions = new Float32Array(count * 3);
        const speeds = new Float32Array(count);

        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 18;
          // Keep particles below the header band so top nav stays spotless
          positions[i * 3 + 1] = -5.2 + Math.random() * 8.4;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
          speeds[i] = 0.0018 + Math.random() * 0.0038;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
          size: window.innerWidth < 768 ? 0.28 : 0.34,
          map: texture,
          transparent: true,
          opacity: 0.26,
          depthWrite: false,
          color: new THREE.Color(colorRef.current),
          blending: THREE.NormalBlending,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        let pointerX = 0;
        let pointerY = 0;
        const onPointerMove = (e: PointerEvent) => {
          pointerX = (e.clientX / window.innerWidth - 0.5) * 0.8;
          pointerY = (e.clientY / window.innerHeight - 0.5) * -0.5;
        };

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        const observer = new IntersectionObserver(
          (entries) => {
            isInView = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 }
        );
        observer.observe(container);

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });

        const targetColor = new THREE.Color(colorRef.current);

        const animate = () => {
          if (cancelled) return;
          rafId = requestAnimationFrame(animate);
          if (!isInView || pausedRef.current || document.hidden) return;

          targetColor.set(colorRef.current);
          material.color.lerp(targetColor, 0.03);

          const posAttr = geometry.attributes.position;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i < count; i++) {
            const idx = i * 3;
            arr[idx + 1] += speeds[i];
            arr[idx] += Math.sin(arr[idx + 1] * 0.8 + i) * 0.0018;
            if (arr[idx + 1] > 3.6) {
              arr[idx + 1] = -5.4;
              arr[idx] = (Math.random() - 0.5) * 18;
            }
          }
          posAttr.needsUpdate = true;

          points.rotation.y += (pointerX * 0.14 - points.rotation.y) * 0.025;
          points.rotation.x += (pointerY * 0.1 - points.rotation.x) * 0.025;

          renderer.render(scene, camera);
        };

        animate();

        cleanupFn = () => {
          cancelAnimationFrame(rafId);
          observer.disconnect();
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('resize', onResize);
          geometry.dispose();
          material.dispose();
          texture.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      } catch {
        // Fallback silencioso caso WebGL esteja indisponível
      }
    };

    const idleHandle =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => void init(), { timeout: 600 })
        : window.setTimeout(() => void init(), 180);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === 'function' && typeof idleHandle === 'number') {
        window.cancelIdleCallback(idleHandle);
      } else {
        window.clearTimeout(idleHandle);
      }
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
