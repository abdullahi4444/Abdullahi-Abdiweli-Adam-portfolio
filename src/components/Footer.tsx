import React from 'react';

const Footer: React.FC = () => {
    const socialLinks = [
        {
            label: 'Facebook',
            icon: 'ph-facebook-logo',
            href: 'https://www.facebook.com/abdullahi.abdiweli.adam/',
        },
        {
            label: 'X (Twitter)',
            icon: 'ph-x-logo',
            href: 'https://x.com/caamir34',
        },
        {
            label: 'LinkedIn',
            icon: 'ph-linkedin-logo',
            href: 'https://www.linkedin.com/in/abdullahi-abdiweli-adam-98080a348/',
        },
        {
            label: 'Github',
            icon: 'ph-github-logo',
            href: 'https://github.com/Abdullahi4444',
        },
        {
            label: 'Instagram',
            icon: 'ph-instagram-logo',
            href: 'https://www.instagram.com/abdulaahi_abdiwali?igsh=aWw5OTdjMXMwNDVj',
        },
        {
            label: 'TikTok',
            icon: 'ph-tiktok-logo',
            href: 'https://www.tiktok.com/@abdullahi_abdiweli?_r=1&_t=ZS-93dxtpUAerl',
        },
        {
            label: 'WhatsApp',
            icon: 'ph-whatsapp-logo',
            href: 'https://wa.me/252613667595',
        },
    ];

    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <h3>
                        ABDULLAHI<span className="dot">.</span>
                    </h3>
                    <p>Multi-skilled tech professional crafting high-performance digital solutions.</p>
                </div>

                <div className="footer-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="#skills">Skills</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Abdullahi. All rights reserved.</p>
                <div className="social-links">
                    {socialLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            aria-label={link.label}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className={`ph ${link.icon}`}></i>
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
