import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect, useRef, type ComponentRef } from 'react'

import { Camera } from './Camera'
import { Lights } from './Lights'
import { Ladder } from './models/Ladder'

interface LadderSceneProps {
    modelUrl: string
    cameraPosition: [number, number, number]
    onBoundsChange: (bounds: { size: [number, number, number]; radius: number }) => void
}

function ControlledOrbitCamera({ position }: { position: [number, number, number] }) {
    const { camera } = useThree()
    const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null)

    useEffect(() => {
        camera.position.set(...position)
        camera.lookAt(0, 0, 0)
        controlsRef.current?.target.set(0, 0, 0)
        controlsRef.current?.update()
    }, [camera, position])

    return (
        <OrbitControls
            ref={controlsRef}
            makeDefault
            target={[0, 0, 0]}
            enableDamping
            dampingFactor={0.08}
            minDistance={1.5}
            maxDistance={18}
        />
    )
}

export function LadderScene({ modelUrl, cameraPosition, onBoundsChange }: LadderSceneProps) {
    return (
        <>
            <Camera position={cameraPosition} />
            <Lights />
            <Ladder modelUrl={modelUrl} onBoundsChange={onBoundsChange} />
            <gridHelper args={[20, 20, '#24324d', '#121a2b']} position={[0, 0, 0]} />
            <axesHelper args={[1.2]} />
            <ControlledOrbitCamera position={cameraPosition} />
        </>
    )
}
