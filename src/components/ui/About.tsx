import { motion } from 'framer-motion';

export default function About() {
    return (
        <section style={{
            padding: '8rem 2rem',
            backgroundColor: '#0a0a0a',
            color: '#e0e0e0',
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            zIndex: 10
        }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    viewport={{ amount: 0.5 }}
                    style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '3rem' }}
                >
                    The Art of Seeing
                </motion.h2>

                <div style={{ fontSize: '1.4rem', lineHeight: 1.8, marginBottom: '3rem', color: '#ccc' }}>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ amount: 0.5 }}
                    >
                        We don't just take photos; we construct realities.
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ amount: 0.5 }}
                        style={{ marginTop: '1rem' }}
                    >
                        Using a blend of traditional cinematography and bleeding-edge generative AI,
                        we craft visuals that stand at the intersection of memory and dream.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, width: 0 }}
                    whileInView={{ opacity: 1, width: 'auto' }}
                    viewport={{ amount: 0.5 }}
                    transition={{ delay: 0.6, duration: 1 }}
                    style={{ display: 'inline-block', overflow: 'hidden', whiteSpace: 'nowrap' }}
                >
                    <button style={{
                        background: 'transparent',
                        border: '1px solid var(--accent-color)',
                        color: 'var(--accent-color)',
                        padding: '1rem 3rem',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                        transition: 'all 0.3s ease'
                    }}
                        onMouseEnter={(e) => {
                            (e.target as HTMLButtonElement).style.background = 'var(--accent-color)';
                            (e.target as HTMLButtonElement).style.color = '#000';
                        }}
                        onMouseLeave={(e) => {
                            (e.target as HTMLButtonElement).style.background = 'transparent';
                            (e.target as HTMLButtonElement).style.color = 'var(--accent-color)';
                        }}
                    >
                        Read Our Story
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
