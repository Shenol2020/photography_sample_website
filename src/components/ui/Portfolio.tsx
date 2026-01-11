import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
    { id: 1, title: 'Ethereal Light', category: 'Portrait', img: 'https://images.unsplash.com/photo-1542038784456-1ea8c935640e?q=80&w=600&auto=format&fit=crop' },
    { id: 2, title: 'Urban Solitude', category: 'Street', img: 'https://images.unsplash.com/photo-1517423568366-eb31fb12d5c4?q=80&w=600&auto=format&fit=crop' },
    { id: 3, title: 'Silent Peaks', category: 'Landscape', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop' },
    { id: 4, title: 'Neon Dreams', category: 'Editorial', img: 'https://images.unsplash.com/photo-1555445054-016360f9770f?q=80&w=600&auto=format&fit=crop' },
];

function ProjectItem({ project }: { project: typeof projects[0] }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

    // Parallax effect
    const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.2 }} // Repeats every time
            transition={{ duration: 0.8 }}
            style={{ cursor: 'pointer' }}
            whileHover={{ scale: 0.98 }}
        >
            <div style={{ overflow: 'hidden', height: '400px', marginBottom: '1rem', position: 'relative' }}>
                <motion.img
                    style={{ y, width: '100%', height: '120%', objectFit: 'cover', position: 'absolute', top: '-10%' }}
                    src={project.img}
                    alt={project.title}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 500 }}>{project.title}</h3>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>{project.category}</p>
        </motion.div>
    );
}

export default function Portfolio() {
    return (
        <section style={{
            padding: '4rem 2rem',
            maxWidth: '1200px',
            margin: '0 auto',
            zIndex: 10,
            position: 'relative'
        }}>
            <div style={{ marginBottom: '4rem' }}>
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ amount: 0.5 }} // Triggers when 50% visible, repeats
                    style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '1rem' }}
                >
                    Selected Works
                </motion.h2>
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ width: '60px', height: '2px', background: 'var(--accent-color)', originX: 0 }}
                />
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '4rem 2rem'
            }}>
                {projects.map((project) => (
                    <ProjectItem key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
}
