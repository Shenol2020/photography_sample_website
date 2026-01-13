import { Canvas } from '@react-three/fiber';
import { Environment, Stars } from '@react-three/drei';
import { Suspense } from 'react';
import FloatingParticles from './FloatingParticles.tsx';
import CameraRig from './CameraRig.tsx';

export default function Scene() {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 1, pointerEvents: 'none' }}>
            <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
                <fog attach="fog" args={['#050505', 5, 20]} />
                <ambientLight intensity={0.2} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

                <Suspense fallback={null}>
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <FloatingParticles />
                    <Environment preset="city" />
                </Suspense>

                <CameraRig />
            </Canvas>
        </div>
    );
}
