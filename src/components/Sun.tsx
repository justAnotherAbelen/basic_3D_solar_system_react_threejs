import { useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";


const Sun = () => {

    // load and the image the wrap it aroung a sphere
    const sunTextures = useLoader(TextureLoader , "/textures/2k_sun.jpg")

    return (
        <>
            <mesh>
                <sphereGeometry args={[1.4,32,32]} />

                <meshBasicMaterial map={sunTextures} />
                {/* no interaction with light */}
            </mesh>
        </>
    )
}

export default Sun ;