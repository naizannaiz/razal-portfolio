import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Car, ExternalLink } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Secure AI & Deepfake Detection',
            description: 'Hybrid security framework combining steganographic watermarking, AES encryption, and CNNs to authenticate AI images and detect deepfakes.',
            icon: <Shield size={24} color="var(--accent-primary)" />,
            tags: ['EfficientNet', 'AES', 'DCT', 'Forensics'],
            type: 'Technical'
        },
        {
            title: 'Traffic Sign Recognition System',
            description: 'Automated detection and classification system using OpenCV for preprocessing and CNNs for high-accuracy traffic sign recognition.',
            icon: <Car size={24} color="var(--accent-secondary)" />,
            tags: ['CNN', 'OpenCV', 'GTSRB'],
            type: 'Computer Vision'
        }
    ];

    return (
        <section id="projects" style={{ background: 'var(--bg-primary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '4rem' }}
                >
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Featured <span className="text-gradient">Projects</span></h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px' }}>
                        Technical implementations focusing on security, AI, and computer vision.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass"
                            style={{
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                transition: 'transform 0.3s ease',
                                cursor: 'default'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    border: '1px solid var(--border-color)'
                                }}>
                                    {project.icon}
                                </div>
                                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{project.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                    {project.description}
                                </p>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                                {project.tags.map((tag, tagIdx) => (
                                    <span key={tagIdx} style={{
                                        fontSize: '0.75rem',
                                        padding: '0.3rem 0.8rem',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '50px',
                                        color: 'var(--text-secondary)',
                                        border: '1px solid var(--border-color)'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
