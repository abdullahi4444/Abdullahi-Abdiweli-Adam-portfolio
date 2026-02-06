import React from 'react';

const Experience: React.FC = () => {
    const experiences = [
        {
            title: 'Computer Science & IT',
            date: '2023 — Present',
            company: 'Jazeera University – Mogadishu',
            desc: 'Studying core computer science concepts with a strong focus on software development, web technologies, databases, and system design.',
            icon: 'ph-graduation-cap',
            tags: ['Programming', 'Web Development', 'Databases', 'System Analysis'],
        },
        {
            title: 'Full-Stack Developer',
            date: '2024 — Present',
            company: 'Self-Driven Projects',
            desc: 'Designed and developed complete systems including loan management systems, student quiz platforms, portfolio websites, and dynamic web applications.',
            icon: 'ph-code',
            tags: ['HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'MySQL'],
            delay: 'delay-100',
        },
        {
            title: 'C# / .NET Developer',
            date: '2025 — Present',
            company: 'Desktop & Business Applications',
            desc: 'Built real-world desktop systems including a complete Loan Management System with authentication, payments, reporting, and database integration.',
            icon: 'ph-desktop',
            tags: ['C#', '.NET', 'SQL Server', 'System Design'],
            delay: 'delay-200',
        },
        {
            title: 'UI / UX & Graphic Designer',
            date: '2024 — Present',
            company: 'Creative & Digital Design',
            desc: 'Creating visually appealing interfaces, branding materials, layouts, and multimedia content with a strong focus on user experience and aesthetics.',
            icon: 'ph-paint-brush',
            tags: ['UI/UX', 'Graphic Design', 'Branding', 'Video Editing'],
            delay: 'delay-300',
        },
    ];

    return (
        <section className="section experience-section">
            <div className="container">
                <div className="section-header fade-up visible">
                    <h2 className="section-title">Education & Experience</h2>
                </div>

                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className={`timeline-item fade-up visible ${exp.delay || ''}`}
                        >
                            <div className="timeline-icon">
                                <i className={`ph ${exp.icon}`}></i>
                            </div>
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <h3>{exp.title}</h3>
                                    <span className="timeline-date">{exp.date}</span>
                                </div>
                                <h4 className="company">{exp.company}</h4>
                                <p>{exp.desc}</p>
                                <div className="tech-tags">
                                    {exp.tags.map((tag, tIndex) => (
                                        <span key={tIndex}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
