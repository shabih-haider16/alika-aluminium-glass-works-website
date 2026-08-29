const services = [
  {
    title: "Aluminium Windows",
    description:
      "Modern, energy-efficient window systems built for homes, offices, and commercial spaces.",
  },
  {
    title: "Glass Partitions",
    description:
      "Elegant partition solutions that enhance natural light and create brighter, more open interiors.",
  },
  {
    title: "Doors & Shopfronts",
    description:
      "Secure and stylish entry systems tailored for retail fronts, residential projects, and business premises.",
  },
  {
    title: "Curtain Walls",
    description:
      "High-performance facade solutions for premium commercial developments and architectural projects.",
  },
  {
    title: "Safety & Tempered Glass",
    description:
      "Durable safety glass installations designed for strength, protection, and visual clarity.",
  },
  {
    title: "Repairs & Maintenance",
    description:
      "Fast, reliable repair and maintenance services to keep your aluminium and glass fixtures in optimal condition.",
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

const projects = [
  { name: "Luxury Villa Facade", type: "Aluminium glazing" },
  { name: "Office Partition Upgrade", type: "Glass interiors" },
  { name: "Retail Front Installation", type: "Shopfront glazing" },
  { name: "Modern Balcony System", type: "Framed glazing" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="container nav">
          <div className="brand">
            <div className="brand-mark">A</div>
            <div>
              <p className="brand-name">Alika</p>
              <span>Aluminium and Glass Works</span>
            </div>
          </div>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-cta" href="#contact">
            Get a Quote
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Precision craftsmanship</span>
            <h1>Modern aluminium and glass solutions for every space.</h1>
            <p>
              Alika Aluminium and Glass Works delivers premium glazing, framing,
              and installation services for residential, commercial, and custom
              architectural projects.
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
                <strong>10+</strong>
                <span>Years of experience</span>
              </li>
              <li>
                <strong>500+</strong>
                <span>Projects completed</span>
              </li>
              <li>
                <strong>24/7</strong>
                <span>Support available</span>
              </li>
            </ul>
          </div>

          <div
            className="hero-visual"
            aria-label="Architectural glass and aluminium showcase"
          >
            <div className="visual-panel panel-main">
              <div className="panel-header">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <div className="glass-scene">
                <div className="building-window building-a" />
                <div className="building-window building-b" />
                <div className="building-window building-c" />
              </div>
            </div>
            <div className="floating-card">
              <span>Trusted quality</span>
              <strong>Custom-built finishing</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="brands-strip">
        <div className="container brands-box">
          <span>Residential</span>
          <span>Commercial</span>
          <span>Architectural</span>
          <span>Renovations</span>
          <span>Fabrication</span>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container intro-grid">
          <div>
            <span className="section-tag">Who we are</span>
            <h2>Built for durability, design, and dependable service.</h2>
          </div>
          <p>
            We design and install premium aluminium and glass systems that
            combine strength, aesthetics, and performance. From modern homes to
            commercial properties, our team focuses on tailored craftsmanship
            and lasting results.
          </p>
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
                <div className="service-icon">▣</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container features-wrap">
          <div className="section-heading left-aligned">
            <span className="section-tag">Why Alika</span>
            <h2>Professional quality that makes a lasting impression.</h2>
          </div>

          <div className="feature-list">
            {strengths.map((item) => (
              <div key={item} className="feature-item">
                <span className="check">✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section alt-bg">
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">Recent work</span>
            <h2>Projects designed for modern living and business</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.name} className="project-card">
                <div className="project-visual" aria-hidden="true" />
                <div className="project-copy">
                  <span>{project.type}</span>
                  <h3>{project.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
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
                We understand your project goals, budget, and technical needs.
              </p>
            </div>
            <div className="process-step">
              <span>02</span>
              <h3>Design & Fabrication</h3>
              <p>
                We create tailored systems that match your style and function.
              </p>
            </div>
            <div className="process-step">
              <span>03</span>
              <h3>Installation</h3>
              <p>
                Our team ensures clean finishing and precise, on-site execution.
              </p>
            </div>
            <div className="process-step">
              <span>04</span>
              <h3>Support</h3>
              <p>
                We stay available for maintenance, upgrades, and after-sales
                help.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container contact-box">
          <div>
            <span className="section-tag">Let&apos;s build</span>
            <h2>Request a custom quote for your next project.</h2>
          </div>

          <div className="contact-details">
            <p>📞 +000 000 0000</p>
            <p>📍 Your location, city or region</p>
            <p>✉️ info@alikaaluminium.com</p>
          </div>

          <a href="mailto:info@alikaaluminium.com" className="primary-btn">
            Email us today
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© 2026 Alika Aluminium and Glass Works</p>
          <p>Crafting durable, elegant spaces.</p>
        </div>
      </footer>
    </main>
  );
}
