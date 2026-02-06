import React, { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';

const Navbar: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Active section detection
            const sections = document.querySelectorAll('section');
            let current = '';
            sections.forEach((section) => {
                const sectionTop = (section as HTMLElement).offsetTop;
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id') || '';
                }
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home', id: 'home' },
        { name: 'About', href: '#about', id: 'about' },
        { name: 'Skills', href: '#skills', id: 'skills' },
        { name: 'Projects', href: '#projects', id: 'projects' },
        { name: 'Contact', href: '#contact', id: 'contact' },
    ];

    const handleLinkClick = () => {
        setIsMobileMenuOpen(false);
        document.body.style.overflow = 'auto';
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#" className="logo">
                    <span className="logo-icon">AB</span> Abdullahi<span className="dot">.</span>
                </a>

                <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={link.href}
                            className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                            onClick={handleLinkClick}
                        >
                            {link.name}
                        </a>
                    ))}

                    {/* Mobile Only Actions */}
                    <div className="mobile-nav-actions">
                        <button className="mobile-theme-toggle icon-btn" onClick={toggleTheme}>
                            <i className={`ph ${theme === 'dark' ? 'ph-moon' : 'ph-sun'}`}></i>
                        </button>
                        <a href="assets/Abdullahi Resume.docx" className="btn btn-primary">
                            Resume
                        </a>
                    </div>
                </nav>

                <div className="header-actions">
                    <button
                        id="theme-toggle"
                        className="icon-btn"
                        aria-label="Toggle Theme"
                        onClick={toggleTheme}
                    >
                        <i className={`ph ${theme === 'dark' ? 'ph-moon' : 'ph-sun'}`}></i>
                    </button>
                    <a href="assets/Abdullahi Resume.docx" className="btn btn-primary">
                        Resume
                    </a>
                </div>

                <button
                    className="mobile-menu-btn"
                    aria-label="Menu"
                    onClick={toggleMobileMenu}
                >
                    <i className={`ph ${isMobileMenuOpen ? 'ph-x' : 'ph-list'}`}></i>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
