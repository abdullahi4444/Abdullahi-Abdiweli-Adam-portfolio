import React from 'react';

const Skills: React.FC = () => {
    const coreExpertise = [
        {
            title: 'Full-Stack Development',
            desc: 'Scalable architectures using modern frameworks like Next.js, TypeScript, and Node.',
            icon: 'ph-code',
            delay: 'delay-100',
        },
        {
            title: 'UI/UX Design',
            desc: 'Intuitive, accessible, and high-end aesthetics focused on user behavior and conversion.',
            icon: 'ph-paint-brush',
            delay: 'delay-200',
        },
        {
            title: 'Programming & Logic',
            desc: 'Strong problem-solving skills using JavaScript, Python, C++, and C# with clean, structured logic.',
            icon: 'ph-terminal',
            delay: 'delay-400',
        },
        {
            title: 'Graphic Design',
            desc: 'Creative branding, logos, UI assets, and visual identity with modern design principles.',
            icon: 'ph-pen-nib',
            delay: 'delay-800',
        },
        {
            title: 'Continuous Learning',
            desc: 'Computer Science & IT student constantly improving skills in web, software, and AI systems.',
            icon: 'ph-graduation-cap',
            delay: 'delay-1000',
        },
        {
            title: 'Team Collaboration',
            desc: 'Experience working in university teams to build real-world systems and projects.',
            icon: 'ph-users',
            delay: 'delay-1100',
        },
    ];

    const techStack = [
        {
            name: 'HTML, CSS & JavaScript',
            desc: 'Modern, responsive, and animated web interfaces with clean layouts and smooth user experiences.',
            iconText: 'HTML, CSS & JavaScript',
        },
        {
            name: 'React / Next.js',
            desc: 'Advanced Frontend Development using hooks, context, and modern state patterns.',
            iconText: 'React',
        },
        {
            name: 'Python',
            desc: 'Data processing, backend services with FastAPI, and automation.',
            iconText: 'Python',
            delay: 'delay-100',
        },
        {
            name: 'C# / .NET',
            desc: 'Enterprise-grade system architecture and high-performance backend.',
            iconText: 'C#',
            delay: 'delay-200',
        },
        {
            name: 'UI / UX & Graphic Design',
            desc: 'Clean layouts, color harmony, animations, branding, and user-focused interface design.',
            iconText: 'UI / UX',
            delay: 'delay-600',
        },
        {
            name: 'Tools & Workflow',
            desc: 'VS Code, GitHub, Visual Studio, Dev-C++, project structuring, and collaborative development.',
            iconText: 'Tools',
            delay: 'delay-700',
        },
    ];

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <div className="section-header fade-up visible">
                    <h2 className="section-title">Core Expertise</h2>
                    <p className="section-subtitle">Specializing in the intersection of design and development.</p>
                </div>

                <div className="skills-grid">
                    {coreExpertise.map((skill, index) => (
                        <div key={index} className={`skill-card fade-up visible ${skill.delay}`}>
                            <div className="icon-box">
                                <i className={`ph ${skill.icon}`}></i>
                            </div>
                            <h3>{skill.title}</h3>
                            <p>{skill.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Technical Skills Grid */}
                <div className="tech-stack-grid">
                    {techStack.map((tech, index) => (
                        <div key={index} className={`tech-card fade-up visible ${tech.delay || ''}`}>
                            <span className="tech-icon">{tech.iconText}</span>
                            <h4>{tech.name}</h4>
                            <p>{tech.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
