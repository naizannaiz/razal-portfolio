import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            title: 'NASA International Space Apps Challenge',
            organization: 'NASA',
            date: 'Oct 2024',
            description: 'Participated in a global hackathon contributing to problem-solving initiatives related to Earth and space. Demonstrated analytical thinking and teamwork.',
            type: 'experience'
        },
        {
            title: 'Product Design and Development Workshop',
            organization: 'IEEE Education Society Kerala Chapter',
            date: 'Sept 2024',
            description: 'Gained exposure to product design thinking, development processes, and problem-solving approaches.',
            type: 'experience'
        },
        {
            title: 'Cisco Networking Academy',
            organization: 'Python Essentials Certification',
            date: 'Jan 2025',
            description: 'Completed Python certification gaining strong foundation in programming and algorithmic thinking.',
            type: 'experience'
        }
    ];

    const education = [
        {
            degree: 'B.Tech in Artificial Intelligence and Data Science',
            institution: 'Jyothi Engineering College',
            date: '2023 - 2027',
            description: 'Strong focus on machine learning algorithms, data preprocessing, statistical analysis, and data visualization.'
        },
        {
            degree: 'Higher Secondary Education',
            institution: 'PVS Higher Secondary School Eranhikkal',
            date: 'Nov 2021 - May 2023',
            description: 'Completed higher secondary education with a science-focused curriculum. Grade: 90%'
        },
        {
            degree: 'Secondary Education',
            institution: 'MES Central School',
            date: 'Jun 2019 - Mar 2020',
            description: 'Completed secondary education with strong academic performance. Grade: 93%'
        }
    ];

    return (
        <section id="experience" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '4rem' }}
                >
                    <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Experience & <span className="text-gradient">Education</span></h2>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '600px' }}>
                        My journey in computer science and data-driven problem solving.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {/* Experience Column */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', fontSize: '1.3rem' }}>
                            <Briefcase size={24} color="var(--accent-primary)" /> Academic Experience
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {experiences.map((exp, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass"
                                    style={{ padding: '2rem' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: '600' }}>{exp.date}</span>
                                    </div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{exp.title}</h4>
                                    <p style={{ color: 'var(--accent-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{exp.organization}</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{exp.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', fontSize: '1.3rem' }}>
                            <GraduationCap size={24} color="var(--accent-secondary)" /> Education
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {education.map((edu, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass"
                                    style={{ padding: '2rem', borderLeft: '4px solid var(--accent-secondary)' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>{edu.date}</span>
                                    </div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{edu.degree}</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{edu.institution}</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{edu.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
