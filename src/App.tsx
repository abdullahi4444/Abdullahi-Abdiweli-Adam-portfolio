import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // 3D Tilt Effect logic
    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const card = target.closest('.skill-card, .project-card, .tech-card, .contact-item, .hero-visual');

      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        (card as HTMLElement).style.setProperty('--mouse-x', `${x}px`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}px`);
        (card as HTMLElement).style.setProperty('--rotate-x', `${rotateX}deg`);
        (card as HTMLElement).style.setProperty('--rotate-y', `${rotateY}deg`);
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const card = target.closest('.skill-card, .project-card, .tech-card, .contact-item, .hero-visual');
      if (card) {
        (card as HTMLElement).style.setProperty('--rotate-x', '0deg');
        (card as HTMLElement).style.setProperty('--rotate-y', '0deg');
      }
    };

    // Staggered Scroll Animations (Intersection Observer)
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible', 'in-view');
        }
      });
    }, observerOptions);

    // Initial observer targets
    const observeElements = () => {
      document.querySelectorAll('.fade-up, .skills-grid > *, .projects-grid > *, .timeline > *, .contact-container > *').forEach(el => {
        if (!el.classList.contains('stagger-item') && !el.classList.contains('fade-up')) {
          // For direct children of grids that weren't marked
        }
        observer.observe(el);
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave, true);
    observeElements();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
