import { useEffect, useMemo } from 'react'

import { useLoader } from '@react-three/fiber'
import { Vector3, type BufferGeometry, type Vector3Tuple } from 'three'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'

import { MM_TO_WORLD } from '../../utils/constants'

interface LadderBounds {
    size: Vector3Tuple
    radius: number
}

interface LadderProps {
    modelUrl: string
    onBoundsChange: (bounds: LadderBounds) => void
}

function centerGeometry(geometry: BufferGeometry): BufferGeometry {
    const centeredGeometry = geometry.clone()
    centeredGeometry.computeBoundingBox()
    centeredGeometry.center()
    centeredGeometry.computeBoundingBox()
    centeredGeometry.computeBoundingSphere()

    return centeredGeometry
}

export function Ladder({ modelUrl, onBoundsChange }: LadderProps) {
    const loadedGeometry = useLoader(STLLoader, modelUrl)

    const geometry = useMemo(() => centerGeometry(loadedGeometry), [loadedGeometry])

    useEffect(() => {
        const boundingBox = geometry.boundingBox
        const boundingSphere = geometry.boundingSphere
        const sizeVector = boundingBox?.getSize(new Vector3())

        onBoundsChange({
            size: [
                (sizeVector?.x ?? 0) * MM_TO_WORLD,
                (sizeVector?.z ?? 0) * MM_TO_WORLD,
                (sizeVector?.y ?? 0) * MM_TO_WORLD,
            ],
            radius: (boundingSphere?.radius ?? 1000) * MM_TO_WORLD,
        })

        return undefined
    }, [geometry, onBoundsChange])

    return (
        <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} scale={MM_TO_WORLD} castShadow receiveShadow>
            <meshStandardMaterial color="#d9e1ee" metalness={0.72} roughness={0.32} />
        </mesh>
    )
}
