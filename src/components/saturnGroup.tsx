import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { Group, TextureLoader } from "three";

type SaturnGroupProps = {
    onSelect?: (planetName: string) => void;
    elapsed: number;
    isPaused: boolean;
};

const SaturnGroup = ({ onSelect, elapsed, isPaused }: SaturnGroupProps) => {
    const saturnTexture = useLoader(TextureLoader,"/textures/2k_saturn.jpg") ;
    const saturnRingTexture = useLoader(TextureLoader,"/textures/2k_saturn_ring_alpha.png");
    
    const groupRef = useRef<Group | null>(null);

    useFrame(
        (_state , delta) => {
            if(isPaused){
                return 
            }
            if (!groupRef.current) {
                return;
            }
            const angle = elapsed * 0.75;
            const distance = 14.2;
            groupRef.current.position.x = Math.cos(angle) * distance;
            groupRef.current.position.z = Math.sin(angle) * distance;

            // saturn own rotation 
            groupRef.current.rotation.y += delta * 0.8 ;
        }
    )

    return (
        <>
        <group ref={groupRef} > 

            <mesh 
                onClick={
                    (e) => {
                        e.stopPropagation();
                        onSelect?.("saturn")
                    }}
                >
                <sphereGeometry args={[0.65, 32, 32]} />
                <meshStandardMaterial map={saturnTexture} />
            </mesh>

            <mesh rotation={[Math.PI / 2.3, 0, 0]}>
                <ringGeometry args={[0.9, 1.45, 64]} />
                <meshStandardMaterial
                    map={saturnRingTexture}
                    transparent
                    side={2}
                />
            </mesh>
        </group>
        </>
    )
}
export default SaturnGroup;