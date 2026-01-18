import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ paddingBottom: '4rem' }}>
            <div className="container">
                <div className="glass contact-card" style={{ padding: '4rem', overflow: 'hidden', position: 'relative' }}>
                    <div style={{ position: 'relative', zIndex: '1' }}>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{ fontSize: '3rem', marginBottom: '1.5rem', textAlign: 'center' }}
                        >
                            Let's <span className="text-gradient">Connect</span>
                        </motion.h2>
                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem' }}>
                            Interested in collaboration or just want to say hi? My inbox is always open.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div className="glass" style={{ padding: '1rem', borderRadius: '12px', background: 'var(--bg-secondary)' }}>
                                        <Mail color="var(--accent-primary)" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Email</div>
                                        <div style={{ fontWeight: '600' }}>razalyas505@gmail.com</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div className="glass" style={{ padding: '1rem', borderRadius: '12px', background: 'var(--bg-secondary)' }}>
                                        <Phone color="var(--accent-secondary)" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Phone</div>
                                        <div style={{ fontWeight: '600' }}>+974 31056527</div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div className="glass" style={{ padding: '1rem', borderRadius: '12px', background: 'var(--bg-secondary)' }}>
                                        <MapPin color="#10b981" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Location</div>
                                        <div style={{ fontWeight: '600' }}>Fereej Al Murra</div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass" style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)' }}>
                                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Name</label>
                                        <input type="text" style={{
                                            background: 'var(--bg-secondary)',
                                            border: '1px solid var(--border-color)',
                                            padding: '1rem',
                                            borderRadius: '8px',
                                            color: 'white'
                                        }} placeholder="Your Name" />
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message</label>
                                        <textarea rows="4" style={{
                                            background: 'var(--bg-secondary)',
                                            border: '1px solid var(--border-color)',
                                            padding: '1rem',
                                            borderRadius: '8px',
                                            color: 'white',
                                            resize: 'none'
                                        }} placeholder="How can I help you?" />
                                    </div>
                                    <button type="submit" style={{
                                        padding: '1rem',
                                        background: 'var(--accent-gradient)',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: 'white',
                                        fontWeight: '700',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        Send Message <Send size={18} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Glowing background */}
                    <div style={{
                        position: 'absolute',
                        bottom: '-10%',
                        left: '-10%',
                        width: '300px',
                        height: '300px',
                        background: 'var(--accent-secondary)',
                        filter: 'blur(150px)',
                        opacity: '0.1',
                        zIndex: '0'
                    }} />
                </div>

                <style>{`
          @media (max-width: 768px) {
            .contact-card { padding: 2rem 1.5rem !important; }
          }
        `}</style>

                <div style={{ marginTop: '6rem', textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '1rem' }} className="text-gradient">RAZAL</div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        © {new Date().getFullYear()} Muhammed Razal Yas P. All rights reserved.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
