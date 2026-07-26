import { PerspectiveCamera } from '@react-three/drei'

interface CameraProps {
    position: [number, number, number]
}

export function Camera({ position }: CameraProps) {
    return <PerspectiveCamera makeDefault fov={34} position={position} near={0.1} far={80} />
}
