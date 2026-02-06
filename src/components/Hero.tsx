import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content fade-up visible">
                    <div className="badge">Available for Work</div>
                    <h1 className="hero-title">
                        Full-Stack <br />
                        <span className="text-gradient">Developer</span> & <br />
                        Designer
                    </h1>
                    <p className="hero-description">
                        Building high-end digital experiences with modern technology and elegant aesthetics.
                        Specializing in high-performance web applications.
                    </p>
                    <div className="hero-buttons">
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                        </a>
                        <a href="#contact" className="btn btn-outline">
                            Contact Me
                        </a>
                    </div>

                    <div className="stats-row">
                        <div className="stat-item">
                            <h3>
                                30<span className="accent">+</span>
                            </h3>
                            <p>Projects Completed</p>
                        </div>
                        <div className="stat-item">
                            <h3>
                                10<span className="accent">+</span>
                            </h3>
                            <p>Happy Clients</p>
                        </div>
                        <div className="stat-item">
                            <h3>
                                3<span className="accent">+</span>
                            </h3>
                            <p>Years Experience</p>
                        </div>
                    </div>
                </div>

                <div className="hero-visual fade-up visible delay-200">
                    <div className="glow-sphere"></div>
                    {/* Abstract visual representation or placeholder for the sphere image */}
                    <div className="visual-placeholder"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
