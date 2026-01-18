import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import profileImg from '../assets/profile.png';

const Hero = () => {
    return (
        <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem', alignItems: 'center' }} className="hero-grid">
                    <div style={{ maxWidth: '800px' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span style={{
                                color: 'var(--accent-primary)',
                                fontWeight: '600',
                                letterSpacing: '0.1em',
                                fontSize: '0.9rem',
                                display: 'block',
                                marginBottom: '1rem'
                            }}>
                                AVAILABLE FOR NEW OPPORTUNITIES
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{
                                fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                                lineHeight: '1',
                                marginBottom: '2rem'
                            }}
                        >
                            Computer Science <br />
                            <span className="text-gradient">Professional.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            style={{
                                fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
                                color: 'var(--text-secondary)',
                                maxWidth: '600px',
                                marginBottom: '3rem'
                            }}
                        >
                            I'm <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Muhammed Razal Yas P</span>, a B.Tech student specializing in AI & Data Science. Building predictive models and data-driven solutions.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}
                        >
                            <a href="#experience" className="glass" style={{
                                padding: '1rem 2rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontWeight: '600'
                            }}>
                                View My Work <ArrowDownRight size={20} />
                            </a>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="#" className="glass" style={{ padding: '0.8rem', borderRadius: '50%' }}>
                                    <Github size={20} />
                                </a>
                                <a href="https://www.linkedin.com/in/muhammed-razal-yas-63787431a/" target="_blank" rel="noopener noreferrer" className="glass" style={{ padding: '0.8rem', borderRadius: '50%' }}>
                                    <Linkedin size={20} />
                                </a>
                                <a href="mailto:razalyas505@gmail.com" className="glass" style={{ padding: '0.8rem', borderRadius: '50%' }}>
                                    <Mail size={20} />
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{ position: 'relative' }}
                        className="hero-image-container"
                    >
                        <div style={{
                            width: '100%',
                            aspectRatio: '1',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            border: '1px solid var(--border-color)',
                            position: 'relative',
                            zIndex: '1'
                        }}>
                            <img
                                src={profileImg}
                                alt="Muhammed Razal Yas P"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                        {/* Glow effect behind image */}
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '120%',
                            height: '120%',
                            background: 'var(--accent-gradient)',
                            filter: 'blur(100px)',
                            opacity: '0.2',
                            zIndex: '0',
                            borderRadius: '50%'
                        }} />
                    </motion.div>
                </div>
            </div>

            <style>{`
        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .hero-image-container { order: -1; max-width: 300px; margin: 0 auto; }
        }
      `}</style>

            {/* Decorative Elements */}
            <div style={{
                position: 'absolute',
                top: '20%',
                right: '10%',
                width: '400px',
                height: '400px',
                background: 'var(--accent-gradient)',
                filter: 'blur(150px)',
                opacity: '0.15',
                zIndex: '-1',
                borderRadius: '50%'
            }} />
        </section>
    );
};

export default Hero;
