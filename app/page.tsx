"use client";

import { useState } from "react";

const services = [
  {
    title: "Aluminium Windows",
    description:
      "Modern, energy-efficient window systems built for homes, offices, and commercial spaces.",
    image: "/assets/windows.jpg",
  },
  {
    title: "Glass Partitions",
    description:
      "Elegant partition solutions that enhance natural light and create brighter, more open interiors.",
    image: "/assets/service-partitions.jpg",
  },
  {
    title: "Doors & Shopfronts",
    description:
      "Secure and stylish entry systems tailored for retail fronts, residential projects, and business premises.",
    image: "/assets/shopfronts.jpg",
  },
  {
    title: "Curtain Walls",
    description:
      "High-performance facade solutions for premium commercial developments and architectural projects.",
    image: "/assets/curtain-walls.jpg",
  },
  {
    title: "Safety & Tempered Glass",
    description:
      "Durable safety glass installations designed for strength, protection, and visual clarity.",
    image: "/assets/service-tempered-glass.jpg",
  },
  {
    title: "Repairs & Maintenance",
    description:
      "Fast, reliable repair and maintenance services to keep your aluminium and glass fixtures in optimal condition.",
    image: "/assets/service-maintenance.jpg",
  },
];

const strengths = [
  "Custom fabrication and installation",
  "Premium aluminium and glass materials",
  "Residential and commercial expertise",
  "On-time project delivery",
  "Professional workmanship and finishing",
  "Trusted support and after-sales service",
];

const expertiseItems = [
  "Residential Glazing",
  "Commercial Facades",
  "Architectural Aluminium",
  "Curtain Wall Systems",
  "Custom Fabrication",
  "Tempered Safety Glass",
  "Luxury Villa Windows",
  "Modern Shopfronts",
  "Acoustic Glass Partitions",
  "Frameless Balustrades",
  "Structural Glazing",
  "Renovations & Maintenance",
];

const projects = [
  {
    name: "Luxury Villa Facade",
    type: "Aluminium glazing",
    detail:
      "A sleek, high-end facade installation designed to elevate curb appeal.",
    image: "/assets/project-villa.jpg",
  },
  {
    name: "Office Partition Upgrade",
    type: "Glass interiors",
    detail:
      "A bright and structured office transformation for better flow and daily productivity.",
    image: "/assets/project-office.jpg",
  },
  {
    name: "Retail Front Installation",
    type: "Shopfront glazing",
    detail:
      "Modern storefront glazing that balances visibility, branding, and security.",
    image: "/assets/project-retail.jpg",
  },
  {
    name: "Modern Balcony System",
    type: "Framed glazing",
    detail:
      "Weather-resistant balcony glazing built for comfort, style, and long-term use.",
    image: "/assets/project-balcony.jpg",
  },
];

const initialForm = {
  name: "",
  email: "",
  service: "Aluminium Windows",
  message: "",
};

export default function Home() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(false);

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/alikaaluminium110@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...payload,
            _subject: "New project enquiry",
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setIsSubmitted(true);
      setFormData(initialForm);
      form.reset();
    } catch (error) {
      console.error("Form submit failed:", error);
      alert(
        "Your request could not be sent right now. Please try again or use WhatsApp.",
      );
    }
  };

  return (
    <main className="page-shell">
      {/* Top Pre-header */}
      <div className="pre-header">
        <div className="container pre-header-inner">
          <div className="pre-header-contacts">
            <a href="mailto:alikaaluminium110@gmail.com" className="pre-item">
              <span className="pre-icon">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span>alikaaluminium110@gmail.com</span>
            </a>

            <span className="pre-divider" aria-hidden="true">
              |
            </span>

            <a
              href="https://maps.google.com/?q=Shop-2,+R-561+FB+Area,+Block-16,+Water+Pump,+Glass+Market,+Karachi"
              target="_blank"
              rel="noopener noreferrer"
              className="pre-item"
              title="Open location in Google Maps"
            >
              <span className="pre-icon">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span>
                Shop-2, R-561 FB Area, Block-16, Water Pump, Glass Market
              </span>
            </a>

            <span className="pre-divider" aria-hidden="true">
              |
            </span>

            <a href="tel:03312910916" className="pre-item">
              <span className="pre-icon">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span>Call: 0331-2910916</span>
            </a>

            <span className="pre-divider" aria-hidden="true">
              |
            </span>

            <a
              href="https://wa.me/923002338656"
              target="_blank"
              rel="noopener noreferrer"
              className="pre-item"
            >
              <span className="pre-icon whatsapp-icon">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25.7-.72 1.28-1.39 1.63-.48.25-1.07.39-1.92.39-1.3 0-2.8-.62-4.29-2.11s-2.11-2.99-2.11-4.29c0-.85.14-1.44.39-1.92.35-.67.93-1.14 1.63-1.39.26-.09.54-.14.81-.14.2 0 .41.03.6.1.18.06.33.17.44.31.29.38.64 1.23.75 1.5.06.14.07.28.02.42-.05.14-.15.28-.27.42l-.4.43c-.11.12-.13.25-.07.39.23.55.65 1.18 1.18 1.71.53.53 1.16.95 1.71 1.18.14.06.27.04.39-.07l.43-.4c.14-.12.28-.22.42-.27.14-.05.28-.04.42.02.27.11 1.12.46 1.5.75.14.11.25.26.31.44.07.19.1.4.1.6 0 .27-.05.55-.14.81" />
                </svg>
              </span>
              <span>WhatsApp: 0300-2338656</span>
            </a>
          </div>

          <div className="pre-header-socials">
            <a
              href="https://www.facebook.com/syed.meraj.syed.meraj.2025"
              target="_blank"
              rel="noopener noreferrer"
              className="pre-social-link facebook"
              aria-label="Visit our Facebook page"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://wa.me/923002338656"
              target="_blank"
              rel="noopener noreferrer"
              className="pre-social-link whatsapp"
              aria-label="Chat on WhatsApp"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25.7-.72 1.28-1.39 1.63-.48.25-1.07.39-1.92.39-1.3 0-2.8-.62-4.29-2.11s-2.11-2.99-2.11-4.29c0-.85.14-1.44.39-1.92.35-.67.93-1.14 1.63-1.39.26-.09.54-.14.81-.14.2 0 .41.03.6.1.18.06.33.17.44.31.29.38.64 1.23.75 1.5.06.14.07.28.02.42-.05.14-.15.28-.27.42l-.4.43c-.11.12-.13.25-.07.39.23.55.65 1.18 1.18 1.71.53.53 1.16.95 1.71 1.18.14.06.27.04.39-.07l.43-.4c.14-.12.28-.22.42-.27.14-.05.28-.04.42.02.27.11 1.12.46 1.5.75.14.11.25.26.31.44.07.19.1.4.1.6 0 .27-.05.55-.14.81" />
              </svg>
            </a>
            <a
              href="http://www.youtube.com/@AlikaAluminium"
              target="_blank"
              rel="noopener noreferrer"
              className="pre-social-link youtube"
              aria-label="Visit our YouTube channel"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <header className="topbar">
        <div className="container nav">
          <a
            href="#home"
            className="brand"
            aria-label="Alica Aluminium & Glass"
            onClick={closeMenu}
          >
            <img
              src="/assets/alika-logo.png"
              alt="Alica logo"
              className="brand-logo"
            />
            <div className="brand-text">
              <span className="brand-name">Alica Aluminium</span>
              <span className="brand-sub">&amp; Glass Works</span>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav className="nav-links desktop-only" aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-cta desktop-only" href="#contact">
            Get a Quote
          </a>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className={`hamburger-btn ${isMenuOpen ? "active" : ""}`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>

        {/* Mobile dropdown menu */}
        <div
          className={`mobile-menu ${isMenuOpen ? "open" : ""}`}
          aria-hidden={!isMenuOpen}
        >
          <nav className="mobile-nav-links" aria-label="Mobile navigation">
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#services" onClick={closeMenu}>
              Services
            </a>
            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
            <a className="mobile-cta" href="#contact" onClick={closeMenu}>
              Get a Quote
            </a>
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Precision craftsmanship</span>
            <h1>Modern aluminium and glass solutions for every project.</h1>
            <p>
              <span className="brand-name">
                Alica Aluminium &amp; Glass Works
              </span>{" "}
              creates elegant and durable glass, aluminium, and facade systems
              for homes, offices, retail spaces, and custom architectural
              builds.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#contact">
                Request a free quote
              </a>
              <a className="secondary-btn" href="#services">
                Explore services
              </a>
            </div>

            <ul className="hero-stats" aria-label="Company highlights">
              <li>
                <strong>30+</strong>
                <span>Years of experience</span>
              </li>
              <li>
                <strong>500+</strong>
                <span>Projects complete</span>
              </li>
              <li>
                <strong>100%</strong>
                <span>Customer Satisfaction</span>
              </li>
            </ul>
          </div>

          <div
            className="hero-visual"
            aria-label="Architectural glass showcase"
          >
            <div className="visual-panel panel-main">
              <div className="panel-header">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <div className="glass-scene">
                <img
                  src="/assets/main-photo.jpg"
                  alt="Alika Aluminium and Glass Works showcase"
                  className="hero-main-photo"
                />
              </div>
            </div>
            <div className="floating-card">
              <span>Trusted quality</span>
              <strong>Custom-built finishing</strong>
            </div>
          </div>
        </div>
      </section>

      <section
        className="brands-strip"
        aria-label="Our expertise and specializations"
      >
        <div className="container">
          <div className="carousel-wrapper">
            <div className="carousel-track">
              {expertiseItems.concat(expertiseItems).map((item, idx) => (
                <div key={`${item}-${idx}`} className="carousel-item">
                  <span className="carousel-dot" aria-hidden="true">
                    ✦
                  </span>
                  <span className="carousel-text">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container about-grid">
          <div>
            <span className="section-tag">About us</span>
            <h2>Built for durability, elegance, and dependable workmanship.</h2>
          </div>

          <div className="about-copy">
            <p>
              We design and install premium aluminium and glass systems that
              combine strength, aesthetics, and performance. Whether it is a new
              installation or a renovation, our focus is always on quality,
              clean finishing, and long-term value.
            </p>

            <div className="feature-list compact">
              {strengths.map((item) => (
                <div key={item} className="feature-item">
                  <span className="check">✓</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section alt-bg">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">Our services</span>
            <h2>Complete aluminium and glass solutions</h2>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <div
                  className="service-media"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className="service-content">
                  <div className="service-icon">▣</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">Projects</span>
            <h2>Modern work designed for living and business</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.name} className="project-card">
                <div
                  className="project-visual"
                  style={{ backgroundImage: `url(${project.image})` }}
                  aria-hidden="true"
                />
                <div className="project-copy">
                  <span>{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.detail}</p>

                  <div className="project-extra">
                    <span className="project-extra-label">Project scope</span>
                    <strong>Custom glazing • Installation • Finishing</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section alt-bg">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">Process</span>
            <h2>How we deliver projects smoothly</h2>
          </div>

          <div className="process-grid">
            <div className="process-step">
              <span>01</span>
              <h3>Consultation</h3>
              <p>
                We understand your goals, scope, and budget before planning.
              </p>
            </div>
            <div className="process-step">
              <span>02</span>
              <h3>Design</h3>
              <p>
                We create tailored aluminum and glass solutions for your space.
              </p>
            </div>
            <div className="process-step">
              <span>03</span>
              <h3>Installation</h3>
              <p>
                Our team handles precision fitting and quality finishing onsite.
              </p>
            </div>
            <div className="process-step">
              <span>04</span>
              <h3>Support</h3>
              <p>
                We stay on hand for upkeep, future changes, and after-sales
                care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-layout">
          <div className="contact-content">
            <span className="section-tag light">Contact us</span>
            <h2>Need a durable, modern aluminium and glass solution?</h2>
            <p>
              Tell us about your project and we will help you with the right
              solution, design recommendation, and estimate.
            </p>

            <div className="contact-details">
              <p>
                📞 <a href="tel:03312910916">0331-2910916</a> /{" "}
                <a
                  href="https://wa.me/923002338656"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  0300-2338656 (WhatsApp)
                </a>
              </p>
              <p>
                📍{" "}
                <a
                  href="https://maps.google.com/?q=Shop-2,+R-561+FB+Area,+Block-16,+Water+Pump,+Glass+Market,+Karachi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shop-2, R-561 FB Area, Block-16, Water Pump, Glass Market
                </a>
              </p>
              <p>
                ✉️{" "}
                <a href="mailto:alikaaluminium110@gmail.com">
                  alikaaluminium110@gmail.com
                </a>
              </p>
              <p>
                ▶️{" "}
                <a
                  href="http://www.youtube.com/@AlikaAluminium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube: @AlikaAluminium
                </a>
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="New project enquiry" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

            <div className="field-row">
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>
            </div>

            <div className="field-row">
              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </label>
            </div>

            <div className="field-row">
              <label>
                Service Needed
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                >
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="field-row">
              <label>
                Project Details
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your requirement"
                  required
                />
              </label>
            </div>

            <div className="contact-form-actions">
              <button
                type="submit"
                className={`primary-btn submit-btn ${isSubmitted ? "success-btn" : ""}`}
              >
                {isSubmitted ? "Request sent" : "Send request"}
              </button>

              <a
                href="https://wa.me/923002338656?text=Hello%20Alica%20Aluminium%20and%20Glass%20Works%2C%20I%20want%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                Chat on WhatsApp
              </a>
            </div>

            {isSubmitted && (
              <p className="success-message" aria-live="polite">
                Your request has been received. We will contact you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Alica Aluminium and Glass Works</p>
          <p>Crafting durable, elegant spaces.</p>
        </div>
      </footer>
    </main>
  );
}
