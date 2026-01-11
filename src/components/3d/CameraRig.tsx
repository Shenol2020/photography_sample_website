import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CameraRig() {
    const { camera, mouse } = useThree();

    useFrame(() => {
        // Smooth mouse parallax
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 2, 0.05);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 2, 0.05);
        camera.lookAt(0, 0, 0);
    });

    return null;
}
