import React, { useState } from 'react';

interface Project {
    title: string;
    desc: string;
    category: string;
    tags: string[];
    image: string;
    link: string;
    gradient: string;
    delay?: string;
}

const Projects: React.FC = () => {
    const [filter, setFilter] = useState('all');

    const projects: Project[] = [
        {
            title: 'House Rental Price Prediction',
            desc: 'Machine learning model that predicts rental prices based on features like location and size.',
            category: 'ai',
            tags: ['AI & ML', 'Python'],
            image: 'assets/house rental.jpg',
            link: 'https://github.com/abdullahi4444/House-Renal-Price-Prediction',
            gradient: 'gradient-1',
        },
        {
            title: 'Calculator App',
            desc: 'React Native calculator app — simple and user-friendly mobile utility.',
            category: 'mobile',
            tags: ['Mobile', 'React-Native'],
            image: 'assets/calculator-app.jpg',
            link: 'https://github.com/abdullahi4444/Calcalutor-App',
            gradient: 'gradient-2',
            delay: 'delay-100',
        },
        {
            title: 'Maslah Arts System',
            desc: 'Art platform for students, artists, and galleries to showcase creative works.',
            category: 'web',
            tags: ['Web App', 'PHP'],
            image: 'assets/Maslah Arts System.png',
            link: 'https://github.com/abdullahi4444/Maslah_Arts_System',
            gradient: 'gradient-3',
            delay: 'delay-200',
        },
        {
            title: 'Online Banking System',
            desc: 'Full-stack online banking system built with PHP and database integration.',
            category: 'web',
            tags: ['Web App', 'PHP'],
            image: 'assets/Online Banking.png',
            link: 'https://github.com/abdullahi4444/PHP-Online-Banking-System',
            gradient: 'gradient-4',
            delay: 'delay-300',
        },
        {
            title: 'Quiz For Kids',
            desc: 'Interactive quiz application designed to help kids learn using fun questions.',
            category: 'web',
            tags: ['Web App', 'JavaScript'],
            image: 'assets/Kids Quiz.png',
            link: 'https://github.com/abdullahi4444/Quiz-For-Kids-Project',
            gradient: 'gradient-5',
            delay: 'delay-400',
        },
        {
            title: 'Mini Mart Shop System',
            desc: 'Desktop-based management system for shops, with inventory and sale tracking.',
            category: 'system',
            tags: ['System', 'Python'],
            image: 'assets/Minmart.png',
            link: 'https://github.com/abdullahi4444/Minmart-Shop-Management-System',
            gradient: 'gradient-6',
            delay: 'delay-500',
        },
        {
            title: 'Farxah Loan Management System',
            desc: 'A comprehensive loan management system designed to streamline loan processes.',
            category: 'web',
            tags: ['Learning', 'C#'],
            image: 'assets/Farxah Loan Management.png',
            link: 'https://github.com/abdullahi4444/Farxah-Loan-Management-System',
            gradient: 'gradient-7',
            delay: 'delay-600',
        },
        {
            title: 'Stay USA Hotel',
            desc: 'Official website for Stay USA Hotel & Suites, providing information about rooms and booking.',
            category: 'web',
            tags: ['Learning', 'HTML'],
            image: 'assets/stay usa hotel.png',
            link: 'https://github.com/abdullahi4444/Stay-USA-Hotel-amp-Suites---Official-Website',
            gradient: 'gradient-7',
        },
        {
            title: 'Random Quote Generator',
            desc: 'This project demonstrates basic DOM manipulation and event handling.',
            category: 'web',
            tags: ['Learning', 'JavaScript'],
            image: 'assets/Quoto generator.png',
            link: 'https://github.com/abdullahi4444/Random-Quote-Generator-in-JavaScript',
            gradient: 'gradient-7',
        },
    ];

    const filteredProjects =
        filter === 'all'
            ? projects
            : projects.filter((project) => project.category === filter);

    const categories = [
        { name: 'All Projects', id: 'all' },
        { name: 'Web App', id: 'web' },
        { name: 'Mobile', id: 'mobile' },
        { name: 'AI & ML', id: 'ai' },
        { name: 'System', id: 'system' },
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <div className="section-header fade-up visible">
                    <h2 className="section-title">Portfolio & Projects</h2>
                    <p className="section-subtitle">A designed showcase of my real code and creations.</p>

                    <div className="filter-buttons">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
                                onClick={() => setFilter(cat.id)}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <article
                            key={index}
                            className={`project-card fade-up visible ${project.delay || ''}`}
                        >
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                                <div className="project-image">
                                    <div className={`image-placeholder ${project.gradient}`}>
                                        <img src={project.image} alt={project.title} />
                                    </div>
                                </div>
                                <div className="project-content">
                                    <div className="project-tags">
                                        {project.tags.map((tag, tIndex) => (
                                            <span key={tIndex} className="tag">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3>{project.title}</h3>
                                    <p>{project.desc}</p>
                                </div>
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
