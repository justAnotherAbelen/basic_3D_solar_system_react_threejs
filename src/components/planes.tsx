import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { Mesh, TextureLoader } from "three";


type PlanetProps = {
    name: string;
    radius: number;
    distance: number;
    speed: number;
    elapsed: number;
    isPaused: boolean;
    onSelect?: (planetName: string) => void;
};

const Planet = ({name, radius , distance , speed ,elapsed , isPaused, onSelect}: PlanetProps) => {
    
    const planetTexture = useLoader(TextureLoader, `/textures/2k_${name.toLowerCase()}.jpg`)

    const meshRef = useRef<Mesh | null>(null);

    // state : contain info about the current frame 
    // delta : represents time in seconds since the last frame
    useFrame((state,delta) => {
        // if the frame is currently pause 
        if(isPaused){
            return 
        }
        if (!meshRef.current) {
            return;
        }

        // rotating animation 
        meshRef.current.rotation.y += delta * 0.8 ;

        const angle = elapsed *  speed ;
        meshRef.current.position.x = Math.cos(angle) * distance ;
        meshRef.current.position.z = Math.sin(angle) * distance ;
    })

    return(
        <>
        <mesh
            ref={meshRef}
            position={[distance, 0 ,0]}
            onClick={(e) => {
                e.stopPropagation();
                onSelect?.(name);
            }}
        >
            <sphereGeometry args={[radius , 32, 32]}/>
            <meshStandardMaterial map={planetTexture} />
        </mesh>
        </>
    )
}

export default Planet ;