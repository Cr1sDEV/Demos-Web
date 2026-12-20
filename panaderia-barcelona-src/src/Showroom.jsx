import { useEffect, useRef, useState } from 'react'
import {
  Box,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Image,
  Move,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import { products, photo } from './catalog'
import './showroom.css'

export function Viewer({
  product,
  advance,
  inline = false,
  running,
  onInteract,
  onDisplay,
  direction = 1,
}) {
  const [scene, setScene] = useState(null)
  const [status, setStatus] = useState('loading')
  const [zoom, setZoom] = useState(100)
  const [spin, setSpin] = useState(false)
  const [retry, setRetry] = useState(0)
  const canvas = useRef(null)
  useEffect(() => {
    let cancelled = false
    let studio
    import('./studio')
      .then(({ createStudio }) => {
        if (cancelled) return
        studio = createStudio(
          canvas.current,
          setStatus,
          setZoom,
          () => setSpin(false),
          inline,
          onInteract,
        )
        setScene(studio)
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
      studio?.dispose()
    }
  }, [retry, inline])
  useEffect(() => {
    if (!scene) return
    let cancelled = false
    scene.load(product.id, direction).then(() => {
      if (!cancelled) onDisplay?.(product)
    })
    return () => {
      cancelled = true
    }
  }, [scene, product])
  const ready = status === 'ready'
  useEffect(() => {
    if (!scene && status === 'error') onDisplay?.(product)
  }, [status, scene, product])
  useEffect(() => {
    if (inline && scene && ready) scene.spin(running)
  }, [scene, running, ready, inline])
  useEffect(() => {
    if (!inline || !scene || !running || !ready) return
    const next = products[(products.indexOf(product) + 1) % products.length]
    const timer = setTimeout(() => scene.preload(next.id), 2200)
    return () => clearTimeout(timer)
  }, [inline, scene, product, ready, running])
  function keydown(e) {
    if (!ready || e.ctrlKey || e.metaKey || e.altKey) return
    switch (e.key) {
      case 'ArrowLeft':
        scene.orbit(-1, 0)
        break
      case 'ArrowRight':
        scene.orbit(1, 0)
        break
      case 'ArrowUp':
        scene.orbit(0, -1)
        break
      case 'ArrowDown':
        scene.orbit(0, 1)
        break
      case '+':
      case '=':
        scene.zoomBy(1.2)
        break
      case '-':
        scene.zoomBy(1 / 1.2)
        break
      case 'Home':
      case '0':
        scene.reset()
        break
      default:
        return
    }
    e.preventDefault()
    onInteract?.()
  }
  return (
    <div className="studio" data-status={status}>
      {!inline && (
        <div className="studioLabel">
          <Box /> Vitrina 3D
        </div>
      )}
      <div className="studioStage">
        <canvas
          key={retry}
          ref={canvas}
          tabIndex={ready ? 0 : -1}
          aria-label={
            product.name +
            ' en 3D. Usa las flechas para girar, más y menos para el zoom y cero para volver al inicio.'
          }
          onKeyDown={keydown}
          onDoubleClick={() => scene?.reset()}
        />
        {!ready && status !== 'swapping' ? (
          <div className="studioStatus" role="status">
            {status === 'error' ? (
              <>
                <img src={photo(product)} alt={product.name} />
                <span>Vista 3D no disponible. Mostrando foto.</span>
                <button
                  onClick={() => {
                    setScene(null)
                    setStatus('loading')
                    setRetry((r) => r + 1)
                  }}
                >
                  Reintentar
                </button>
              </>
            ) : (
              <>
                <Box />
                Preparando {product.name.toLowerCase()}…
              </>
            )}
          </div>
        ) : null}
        <button
          className="circle previousModel"
          aria-label={inline ? 'Destacado anterior' : 'Modelo anterior'}
          onClick={() => advance(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          className="circle nextModel"
          aria-label={inline ? 'Siguiente destacado' : 'Modelo siguiente'}
          onClick={() => advance(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="studioBar">
        <div className="studioTools" onClickCapture={() => onInteract?.()}>
          <button
            aria-label="Alejar"
            title="Alejar"
            disabled={!ready || zoom <= 67}
            onClick={() => scene.zoomBy(1 / 1.2)}
          >
            <ZoomOut />
          </button>
          <output aria-label="Zoom">{zoom}%</output>
          <button
            aria-label="Acercar"
            title="Acercar"
            disabled={!ready || zoom >= 250}
            onClick={() => scene.zoomBy(1.2)}
          >
            <ZoomIn />
          </button>
          <button
            aria-label="Restablecer vista"
            title="Restablecer vista"
            disabled={!ready}
            onClick={() => scene.reset()}
          >
            <RotateCcw />
          </button>
          {!inline && (
            <button
              aria-pressed={spin}
              aria-label="Giro automático"
              title={spin ? 'Pausar giro' : 'Giro automático'}
              disabled={!ready}
              onClick={() => {
                scene.spin(!spin)
                setSpin(!spin)
              }}
            >
              {spin ? <Pause /> : <Play />}
            </button>
          )}
        </div>
        <span>
          <Move />{' '}
          {inline
            ? 'Arrastra para girar'
            : 'Arrastra para girar. Usa dos dedos o la rueda para acercar.'}
        </span>
      </div>
    </div>
  )
}

export default function Showroom({
  product,
  advance,
  select,
  toPhoto,
  children,
}) {
  return (
    <div className="showroom">
      <Viewer product={product} advance={advance} />
      <div className="selection">
        <div className="modelList" role="group" aria-label="Productos en 3D">
          {products.map((p) => (
            <button
              key={p.id}
              aria-pressed={p === product}
              title={p.name}
              aria-label={'Explorar ' + p.name}
              onClick={() => select(p)}
            >
              <img alt="" width="56" height="56" src={photo(p)} />
            </button>
          ))}
        </div>
        {children}
        <button className="toPhoto" onClick={toPhoto}>
          <Image /> Ver fotografía
        </button>
      </div>
    </div>
  )
}
