import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Edit3, PieChart, Users, Globe } from 'lucide-react';

const Skills = () => {
    const professionalSkills = [
        { name: 'Data Analysis', icon: <PieChart size={20} />, level: '85%' },
        { name: 'Python Programming', icon: <Code size={20} />, level: '90%' },
        { name: 'Database Management', icon: <Database size={20} />, level: '80%' },
        { name: 'C Programming', icon: <Code size={20} />, level: '75%' },
        { name: 'Video Editing', icon: <Edit3 size={20} />, level: '70%' },
        { name: 'Problem Solving', icon: <Users size={20} />, level: '95%' },
    ];

    const personalSkills = ['Leadership', 'Management', 'Time Management'];

    const languages = [
        { name: 'English', level: 'Full Professional' },
        { name: 'Malayalam', level: 'Native' },
        { name: 'Hindi', level: 'Proficient' },
        { name: 'Arabic', level: 'Basic' },
        { name: 'Tamil', level: 'Conversational' },
    ];

    return (
        <section id="skills">
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }} className="skills-grid">

                    {/* Professional Skills */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            style={{ fontSize: '2.5rem', marginBottom: '2rem' }}
                        >
                            Professional <span className="text-gradient">Toolkit</span>
                        </motion.h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {professionalSkills.map((skill, idx) => (
                                <div key={idx}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
                                            {skill.icon} {skill.name}
                                        </span>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{skill.level}</span>
                                    </div>
                                    <div style={{ height: '6px', background: 'var(--bg-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: skill.level }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: idx * 0.1 }}
                                            style={{ height: '100%', background: 'var(--accent-gradient)' }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Personal & Languages */}
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            style={{ fontSize: '2.5rem', marginBottom: '2rem' }}
                        >
                            Beyond <span className="text-gradient">Code</span>
                        </motion.h2>

                        <div style={{ marginBottom: '3rem' }}>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Personal Strengths</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                {personalSkills.map((skill, idx) => (
                                    <span key={idx} className="glass" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                                <Globe size={20} /> Languages
                            </h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                {languages.map((lang, idx) => (
                                    <div key={idx} className="glass" style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: '600' }}>{lang.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{lang.level}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 992px) {
          .skills-grid { grid_template_columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
        </section>
    );
};

export default Skills;
