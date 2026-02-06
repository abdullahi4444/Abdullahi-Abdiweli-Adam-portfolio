import React from 'react';

const About: React.FC = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container about-container">
                <div className="about-image-wrapper fade-up visible">
                    <div className="image-frame">
                        {/* Placeholder for profile image */}
                        <div className="placeholder-profile"></div>
                    </div>
                </div>

                <div className="about-content fade-up visible delay-200">
                    <h2 className="section-title">About Me</h2>
                    <h3 className="about-headline">
                        A multi-skilled tech professional focused on creating seamless,
                        high-performance web and Mobile applications.
                    </h3>
                    <p className="about-text">
                        I combine clean, efficient code with modern design principles to deliver exceptional user
                        experiences. My journey in tech is driven by a passion for solving complex problems and turning creative
                        ideas into functional reality.
                    </p>

                    <ul className="about-details">
                        <li>
                            <i className="ph ph-map-pin"></i> Based in Mogadishu, Somalia
                        </li>
                        <li>
                            <i className="ph ph-check-circle"></i> 3+ Years Industry Experience
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
