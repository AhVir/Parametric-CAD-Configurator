export function Lights() {
    return (
        <>
            <ambientLight intensity={0.72} />
            <hemisphereLight intensity={0.52} color="#dbeafe" groundColor="#101827" />
            <directionalLight
                castShadow
                position={[5, 8, 6]}
                intensity={1.7}
                shadow-bias={-0.0002}
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />
            <spotLight
                castShadow
                position={[-5, 7, 5]}
                angle={0.42}
                penumbra={0.75}
                intensity={0.95}
            />
        </>
    )
}
