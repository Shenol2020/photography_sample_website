import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section style={{
            padding: '4rem 2rem',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            zIndex: 10,
            background: 'linear-gradient(to top, #000 0%, transparent 100%)'
        }}>
            <motion.h2
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '3rem' }}
            >
                Start a Project
            </motion.h2>

            <form style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <input type="text" placeholder="Your Name" style={inputStyle} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                >
                    <input type="email" placeholder="Email Address" style={inputStyle} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <textarea placeholder="Tell us about your vision" rows={5} style={inputStyle} />
                </motion.div>

                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    whileHover={{ scale: 1.02, backgroundColor: '#fff', color: '#000' }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        padding: '1.5rem',
                        background: 'var(--accent-color)',
                        border: 'none',
                        color: '#000',
                        fontSize: '1rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        marginTop: '1rem'
                    }}
                >
                    SEND REQUEST
                </motion.button>
            </form>
        </section>
    );
}

const inputStyle = {
    width: '100%',
    padding: '1rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#fff',
    fontSize: '1rem',
    fontFamily: 'var(--font-sans)',
    outline: 'none'
};
