 "use client";
import { Canvas, useLoader } from "@react-three/fiber";
import { Center, OrbitControls, Stage } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import * as THREE from "three";
function STLModel({ url, wireframe }: { url: string; wireframe: boolean }) {
  const geometry = useLoader(STLLoader, url);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b8c5d8", metalness: 0.22, roughness: 0.38, wireframe }), [wireframe]);
  geometry.computeVertexNormals();
  return <Center><mesh geometry={geometry} material={material} castShadow receiveShadow /></Center>;
}
function Placeholder() {
  return <group><mesh position={[0,0.6,0]} castShadow><torusKnotGeometry args={[0.72,0.22,160,20,2,3]}/><meshStandardMaterial color="#7789a5" metalness={0.35} roughness={0.34} wireframe={false}/></mesh><mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.65,0]}><circleGeometry args={[1.55,64]}/><meshStandardMaterial color="#171e2b" roughness={0.9}/></mesh></group>;
}
export default function Viewer({ fileUrl, wireframe }: { fileUrl: string | null; wireframe: boolean }) {
  return <Canvas shadows camera={{ position: [4,3,5], fov: 42 }} dpr={[1,2]}>
    <color attach="background" args={["#0c111a"]}/>
    <ambientLight intensity={0.65}/>
    <directionalLight position={[5,8,5]} intensity={2.1} castShadow/>
    <Suspense fallback={null}><Stage environment="city" intensity={0.35} adjustCamera={false}>{fileUrl ? <STLModel url={fileUrl} wireframe={wireframe}/> : <Placeholder/>}</Stage></Suspense>
    <gridHelper args={[10,20,"#283345","#1b2533"]} position={[0,-1.15,0]}/>
    <OrbitControls makeDefault enableDamping dampingFactor={0.08}/>
  </Canvas>;
}