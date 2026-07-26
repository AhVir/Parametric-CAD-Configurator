import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo, useState } from 'react'
import { Html, useProgress } from '@react-three/drei'

import { Loading } from '../components/Loading'

import { LadderScene } from './LadderScene'

interface ViewerProps {
    modelUrl: string
    onReloadModel: () => void
}

interface BoundsInfo {
    size: [number, number, number]
    radius: number
}

const DEFAULT_CAMERA_POSITION: [number, number, number] = [4.6, 2.8, 5.8]

function LoadingOverlay() {
    const { progress } = useProgress()

    return (
        <div className="viewer-loading" role="status" aria-live="polite">
            <Loading label={`Loading model ${Math.round(progress)}%`} />
        </div>
    )
}

function ViewerHud({
    bounds,
    onFitCamera,
    onResetCamera,
    onReloadModel,
}: {
    bounds: BoundsInfo | null
    onFitCamera: () => void
    onResetCamera: () => void
    onReloadModel: () => void
}) {
    return (
        <div className="viewer-hud">
            <div className="viewer-hud__panel">
                <span className="viewer-hud__eyebrow">Industrial Vertical Ladder</span>
                <strong>Backend-generated STL preview</strong>
                <p>
                    {bounds
                        ? `Bounds: ${bounds.size.map((value) => value.toFixed(2)).join(' x ')} m`
                        : 'Loading model bounds...'}
                </p>
            </div>
            <div className="viewer-hud__panel viewer-hud__panel--compact">
                <button type="button" className="button button--ghost viewer-hud__button" onClick={onFitCamera}>
                    Fit camera
                </button>
                <button type="button" className="button button--ghost viewer-hud__button" onClick={onResetCamera}>
                    Reset camera
                </button>
                <button type="button" className="button button--ghost viewer-hud__button" onClick={onReloadModel}>
                    Reload model
                </button>
            </div>
        </div>
    )
}

export function Viewer({ modelUrl, onReloadModel }: ViewerProps) {
    const [bounds, setBounds] = useState<BoundsInfo | null>(null)
    const [cameraPosition, setCameraPosition] = useState<[number, number, number]>(DEFAULT_CAMERA_POSITION)

    const fittedCameraPosition = useMemo<[number, number, number]>(() => {
        if (!bounds) {
            return DEFAULT_CAMERA_POSITION
        }

        const radius = Math.max(bounds.radius, 1)
        const distance = radius / Math.tan((34 * Math.PI) / 360) * 1.35

        return [distance * 0.95, distance * 0.55, distance * 1.1]
    }, [bounds])

    return (
        <section className="viewer-shell" aria-label="Industrial ladder preview">
            <Canvas shadows dpr={[1, 1.5]} gl={{ antialias: true, alpha: false }}>
                <color attach="background" args={['#08101d']} />
                <fog attach="fog" args={['#08101d', 8, 24]} />
                <Suspense
                    fallback={
                        <Html center>
                            <LoadingOverlay />
                        </Html>
                    }
                >
                    <LadderScene modelUrl={modelUrl} cameraPosition={cameraPosition} onBoundsChange={setBounds} />
                </Suspense>
            </Canvas>
            <ViewerHud
                bounds={bounds}
                onFitCamera={() => setCameraPosition(fittedCameraPosition)}
                onResetCamera={() => setCameraPosition(DEFAULT_CAMERA_POSITION)}
                onReloadModel={onReloadModel}
            />
        </section>
    )
}
