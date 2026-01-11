import { useRef, useEffect } from 'react';

export default function VideoBackground() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.8; // Slow motion
        }
    }, []);

    return (
        <div className="video-background" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            zIndex: 0,
            overflow: 'hidden',
            opacity: 0.4, // Blend with dark background
        }}>
            <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'radial-gradient(circle at center, transparent 0%, #050505 90%)',
                zIndex: 1
            }} />
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-video-of-ink-in-water-2469-large.mp4" type="video/mp4" />
                {/* Placeholder video - abstract ink */}
            </video>
        </div>
    );
}
