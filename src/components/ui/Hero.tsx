import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section style={{
            height: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem',
            position: 'relative',
            zIndex: 10
        }}>
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ textAlign: 'center' }}
            >
                <h2 style={{
                    fontSize: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    marginBottom: '1rem',
                    color: 'var(--accent-color)'
                }}>
                    Est. 2026
                </h2>
                <h1 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    lineHeight: 1.1,
                    fontWeight: 400
                }}>
                    LUMINOUS <br /> STUDIO
                </h1>
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1.5 }}
                style={{
                    marginTop: '2rem',
                    maxWidth: '400px',
                    textAlign: 'center',
                    lineHeight: 1.6,
                    color: '#888'
                }}
            >
                Capturing the unseen through light, shadow, and artificial intelligence.
            </motion.p>
        </section>
    );
}
