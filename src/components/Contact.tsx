import React, { useState } from 'react';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [status, setStatus] = useState('idle'); // idle, sending, sent

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        let isValid = true;
        const newErrors = { name: '', email: '', message: '' };

        if (!formData.name.trim()) {
            newErrors.name = 'Please enter your name';
            isValid = false;
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Please enter your email';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
            isValid = false;
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Please enter a message';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus('sending');

        // WhatsApp logic
        const phoneNumber = '252613667595';
        const text = `Hello, my name is ${formData.name}.\nMy email is ${formData.email}.\n\nMessage:\n${formData.message}`;
        const encodedText = encodeURIComponent(text);
        const waUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

        setTimeout(() => {
            window.open(waUrl, '_blank');
            setStatus('sent');
            setFormData({ name: '', email: '', message: '' });

            setTimeout(() => {
                setStatus('idle');
            }, 3000);
        }, 1000);
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-container">
                <div className="contact-info fade-up visible">
                    <p className="section-label">Available for Projects</p>
                    <h2 className="contact-title">
                        Let's build something <br />{' '}
                        <span className="text-gradient">extraordinary.</span>
                    </h2>
                    <p className="contact-desc">
                        Whether you have a specific project in mind or just want to chat about tech.
                    </p>

                    <div className="contact-methods">
                        <a href="mailto:abdalapoi223@gmail.com" className="contact-item">
                            <div className="icon-circle">
                                <i className="ph ph-envelope"></i>
                            </div>
                            <div>
                                <span className="label">Email</span>
                                <span className="value">abdalapoi223@gmail.com</span>
                            </div>
                        </a>
                        <a
                            href="https://github.com/Abdullahi4444"
                            className="contact-item"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div className="icon-circle">
                                <i className="ph ph-github-logo"></i>
                            </div>
                            <div>
                                <span className="label">Github</span>
                                <span className="value">Abdullahi4444</span>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="contact-form-wrapper fade-up visible delay-200">
                    <h3>Send a Message</h3>
                    <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                className={errors.name ? 'input-error' : ''}
                            />
                            <div className="error-msg">{errors.name}</div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="email@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                className={errors.email ? 'input-error' : ''}
                            />
                            <div className="error-msg">{errors.email}</div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                className={errors.message ? 'input-error' : ''}
                            ></textarea>
                            <div className="error-msg">{errors.message}</div>
                        </div>
                        <button
                            type="submit"
                            className={`btn btn-primary btn-block ${status === 'sent' ? 'success' : ''
                                }`}
                            style={{
                                background: status === 'sent' ? '#10b981' : '',
                                opacity: status === 'sending' ? '0.7' : '1',
                            }}
                            disabled={status === 'sending'}
                        >
                            {status === 'idle' && (
                                <>
                                    Send Message <i className="ph ph-paper-plane-right"></i>
                                </>
                            )}
                            {status === 'sending' && 'Opening WhatsApp...'}
                            {status === 'sent' && (
                                <>
                                    Message Sent! <i className="ph ph-check"></i>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
