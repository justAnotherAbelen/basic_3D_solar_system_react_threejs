import { Canvas } from "@react-three/fiber";
import { Stars , OrbitControls } from "@react-three/drei";
import Sun from "./components/Sun";
import { useState } from "react";
import Planet from "./components/planes";
import * as THREE from "three"
import AnimationController from "./components/animationController";
import SaturnGroup from "./components/saturnGroup";
import InfoPanel from "./components/infoPanel";

// Canvas is the container for 3D object 

const App = () => {
  const [elapsed , setElapsed] = useState<number>(0);
  const [isPaused,setIsPaused] = useState<boolean>(false);
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  
  // load all planets 
  const planets = [ 
    {name : "mercury" , radius : 0.35, distance : 3.0 , speed : 2.2},
    {name : "venus_surface" , radius : 0.45 , distance : 4.8 , speed : 1.8},
    {name : "earth_daymap" , radius : 0.48, distance : 6.8 , speed : 1.5},
    {name : "mars" , radius : 0.4, distance : 8.8 , speed : 1.2},
    {name : "jupiter" , radius : 0.75, distance : 11.4 , speed : 0.9},
    {name : "uranus", radius : 0.55, distance : 17.0 , speed : 0.6},
    {name : "neptune", radius : 0.55, distance : 19.8 , speed : 0.5},
  ]

  return (
    <>
    <button 
    style={{
      position : "absolute" ,
      top : 20 , right : 20 , 
      zIndex : 100 , padding : "12px 20px" ,
      background : isPaused ? "#e74c3c" : "#27ae60" ,
      borderRadius : "8px" ,
      cursor : "pointer" , 
      fontWeight : "bold"
    }}
    onClick={() => (setIsPaused(!isPaused))}
    >
      {isPaused ? "Resume" : "Paused"}
    </button>

    <Canvas camera={ { position: [0 , 20 , 20] ,fov:60 } }>{/* Any 3D object goes here */}
      <mesh>

        <AnimationController isPaused={isPaused} setElapsed={setElapsed} />

        {/*Add light*/}
        <ambientLight  intensity={0.3} />
        {/*ambientLight provide light from all direction and doesnt create shadow*/}
        <directionalLight position={[5,5,5]} intensity={1.5} />

        <Sun/>

        {/*render the planet*/}
        {planets.map((planet) => {
          return (
          <Planet 
            key={planet.name} 
            name={planet.name}
            radius={planet.radius}
            distance={planet.distance}
            speed={planet.speed}
            elapsed={elapsed}
            isPaused={isPaused}
            onSelect={setSelectedPlanet}
          />
          );
        })}
        <SaturnGroup elapsed={elapsed} isPaused={isPaused} onSelect={setSelectedPlanet} />

      </mesh>

        {/* radius : how far the star is from the center  */}
        {/* depth  : how stars is spread from the center  */}
        {/* count  : stars quantity  */}
        {/* factor  : the size of the star  */}
        {/* saturation : star color intensity */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade />

        <OrbitControls 
          enablePan={true}
          enableRotate={true}
          enableZoom={true}

          // camera speed
          panSpeed={2.5}

          rotateSpeed={1.0}
          zoom0={1.0}

          // prevent the camera getting too close to the object
          minDistance={2}
          // how far the camera allow to go
          maxDistance={1000}

          // rotation feature 
          autoRotate={!isPaused}
          autoRotateSpeed={1.5}

          // mouse input interaction 
          mouseButtons={{
            LEFT : THREE.MOUSE.ROTATE , 
            MIDDLE : THREE.MOUSE.DOLLY,
            RIGHT : THREE.MOUSE.PAN 
          }}

          
        />
    </Canvas>
    <InfoPanel planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
    </>
  )
}

export default App; 