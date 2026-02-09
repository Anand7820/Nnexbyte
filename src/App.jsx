import logo from './assets/logo.png'

const services = [
  {
    title: '🌐 Web Application Development',
    description:
      'We build secure, scalable, and high-performance web applications tailored to your business needs.',
    subtitle: 'Solutions Include',
    items: [
      'Business Management Systems',
      'CRM & ERP Platforms',
      'SaaS Applications',
      'Admin Dashboards',
      'Customer Portals',
    ],
    meta: 'Technologies: React • Node.js • MongoDB • PHP • Cloud Deployment',
  },
  {
    title: '📱 Mobile App Development',
    description:
      'We develop powerful Android applications designed for usability and performance.',
    subtitle: 'App Solutions',
    items: [
      'Business Apps',
      'E-commerce Apps',
      'Booking & Service Apps',
      'Logistics & Delivery Apps',
      'Internal Employee Apps',
    ],
    meta:
      'Features: Secure Login • Cloud Sync • Push Notifications • Payment Integration',
  },
  {
    title: '🤖 AI Agent & Automation Solutions',
    description: 'Transform your business with intelligent AI systems.',
    subtitle: 'AI Services',
    items: [
      'Customer Support Chatbots',
      'Website AI Assistants',
      'Lead Generation Bots',
      'WhatsApp Automation',
      'Voice AI Agents',
      'Workflow Automation AI',
    ],
    meta:
      'Benefits: 24/7 Support • Cost Reduction • Faster Operations • Smart Insights',
  },
  {
    title: '☁️ Cloud & Backend Solutions',
    items: [
      'Cloud Hosting & Deployment',
      'API Development',
      'Database Architecture',
      'Server Management',
      'System Integration',
    ],
  },
  {
    title: '🔐 Cybersecurity & Maintenance',
    items: [
      'Security Audits',
      'Data Protection',
      'Application Monitoring',
      'Regular Updates',
      'Technical Support',
    ],
  },
]

const reviews = [
  {
    name: 'Rahul Mehta',
    role: 'Startup Founder',
    text:
      '“Their team built our complete web platform from scratch. The performance, UI, and scalability exceeded our expectations. Highly recommended for any startup looking for reliable tech partners.”',
  },
  {
    name: 'Priya Sharma',
    role: 'E-commerce Business Owner',
    text:
      '“We hired them for our Android app development, and the results were outstanding. Smooth user experience, fast delivery, and great support even after launch.”',
  },
  {
    name: 'Amit Verma',
    role: 'Operations Manager',
    text:
      '“The AI chatbot they developed reduced our customer support workload by 60%. It’s smart, fast, and works 24/7. A game-changer for our business.”',
  },
  {
    name: 'Sneha Patil',
    role: 'Institute Director',
    text:
      '“Professional team with strong technical expertise. They delivered our management system on time with full customization.”',
  },
  {
    name: 'Daniel Joseph',
    role: 'SaaS Business Owner',
    text:
      '“From planning to deployment, everything was handled perfectly. Their AI automation solutions helped us scale operations efficiently.”',
  },
]

const sliderQuotes = [
  'They transformed our business idea into a powerful web app.',
  'Best team for Android app development and support.',
  'AI automation saved us time and operational costs.',
]

const stack = [
  'Frontend: React, Next.js',
  'Backend: Node.js, PHP',
  'Mobile: Kotlin, Java',
  'Database: MongoDB, MySQL',
  'Cloud: AWS, Firebase',
  'AI: OpenAI, Python ML',
]

const reasons = [
  '✔ Business-Focused Solutions',
  '✔ Scalable Architecture',
  '✔ Latest Technology Stack',
  '✔ Dedicated Development Team',
  '✔ On-Time Delivery',
  '✔ Long-Term Support',
]

const industries = [
  'E-commerce',
  'Healthcare',
  'Education',
  'Logistics',
  'Real Estate',
  'Finance',
  'Startups & SaaS',
]

const process = [
  'Requirement Analysis',
  'Planning & Architecture',
  'UI/UX Design',
  'Development',
  'Testing',
  'Deployment',
  'Maintenance & Support',
]

function App() {
  return (
    <>
      <header className="sticky-top bg-white shadow-sm">
        <nav className="navbar navbar-expand-lg py-3">
          <div className="container">
            <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
              <img src={logo} alt="Nexbyte logo" className="brand-logo" />
              <span className="fw-bold text-primary">Nexbyte</span>
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNav"
              aria-controls="mainNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="mainNav">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About Us', href: '#about' },
                  { label: 'Services', href: '#services' },
                  { label: 'Solutions', href: '#solutions' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li className="nav-item" key={link.href}>
                    <a className="nav-link" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a className="btn btn-primary ms-lg-3 mt-3 mt-lg-0" href="#contact">
                Get Free Consultation
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <p className="eyebrow fade-up">🌐 HOME PAGE</p>
                <h1 className="display-5 fw-bold fade-up delay-1">
                  Empowering Businesses with Smart IT Solutions
                </h1>
                <p className="lead text-muted fade-up delay-2">
                  We design, develop, and deploy powerful web applications, mobile
                  apps, and AI automation systems that help businesses grow faster
                  and operate smarter.
                </p>
                <div className="d-flex flex-wrap gap-3 fade-up delay-3">
                  <a className="btn btn-primary btn-lg" href="#contact">
                    Start Your Project
                  </a>
                  <a className="btn btn-outline-primary btn-lg" href="#contact">
                    Get Free Consultation
                  </a>
                </div>
                <div className="hero-metrics mt-4 fade-up delay-4">
                  {[
                    { value: '120+', label: 'Projects Delivered' },
                    { value: '4.9/5', label: 'Client Rating' },
                    { value: '80%', label: 'Repeat Clients' },
                  ].map((item) => (
                    <div key={item.label}>
                      <span className="metric-value">{item.value}</span>
                      <span className="metric-label">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-5">
                <div className="hero-card glass-card float-card">
                  <h3 className="fw-semibold">Full-Service IT Partner</h3>
                  <p className="text-muted">
                    From scalable web platforms to intelligent AI agents — we turn your
                    business ideas into high-performance technology solutions.
                  </p>
                  <ul className="text-muted">
                    <li>Custom Web & Mobile Apps</li>
                    <li>AI Automation & Chatbots</li>
                    <li>Secure Cloud Architecture</li>
                    <li>Long-Term Maintenance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section py-4">
          <div className="container">
            <p className="text-center text-muted fs-5 mb-0">
              We are a full-service IT solutions company delivering innovative digital
              products for startups, enterprises, and growing businesses. From scalable
              web platforms to intelligent AI agents — we turn your business ideas into
              high-performance technology solutions.
            </p>
          </div>
        </section>

        <section id="about" className="section-padding">
          <div className="container">
            <div className="section-title">
              <h2>🏢 ABOUT US</h2>
            </div>
            <p className="text-muted">
              We are a technology-driven IT service company focused on building modern
              digital infrastructure for businesses. Our expertise spans web application
              development, mobile app solutions, cloud systems, and AI automation.
            </p>
            <p className="text-muted">
              We partner with clients to understand their operations, challenges, and
              goals — delivering customized solutions that improve efficiency, customer
              experience, and profitability.
            </p>
            <div className="row g-3 mt-2">
              {[
                {
                  title: 'Our Vision',
                  text: 'To become a trusted global technology partner for digital transformation.',
                },
                {
                  title: 'Our Mission',
                  text: 'Deliver scalable, secure, and intelligent IT solutions that drive business success.',
                },
              ].map((item) => (
                <div className="col-md-6" key={item.title}>
                  <div className="card soft-card h-100">
                    <div className="card-body">
                      <h5 className="card-title">{item.title}</h5>
                      <p className="card-text text-muted">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section-padding bg-light">
          <div className="container">
            <div className="section-title">
              <h2>💼 OUR SERVICES</h2>
            </div>
            <div className="row g-4">
              {services.map((service) => (
                <div className="col-md-6 col-lg-4" key={service.title}>
                  <div className="card soft-card h-100">
                    <div className="card-body">
                      <h5 className="card-title">{service.title}</h5>
                      {service.description && (
                        <p className="text-muted">{service.description}</p>
                      )}
                      {service.subtitle && <h6>{service.subtitle}</h6>}
                      {service.items && (
                        <ul className="text-muted">
                          {service.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {service.meta && (
                        <p className="text-muted small mb-0">{service.meta}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="section-padding">
          <div className="container">
            <div className="section-title">
              <h2>🧠 TECHNOLOGY STACK</h2>
            </div>
            <div className="row g-3">
              {stack.map((item) => (
                <div className="col-sm-6 col-lg-4" key={item}>
                  <div className="stack-tile">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-light">
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="section-title">
                  <h2>🎯 WHY CHOOSE US</h2>
                </div>
                <div className="pill-grid">
                  {reasons.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="col-lg-6">
                <div className="section-title">
                  <h2>📊 INDUSTRIES WE SERVE</h2>
                </div>
                <div className="pill-grid">
                  {industries.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <div className="section-title">
              <h2>🚀 DEVELOPMENT PROCESS</h2>
            </div>
            <ol className="process-list">
              {process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-padding bg-light">
          <div className="container">
            <div className="section-title">
              <h2>⭐ Client Reviews & Testimonials</h2>
            </div>
            <p className="text-muted">
              We take pride in delivering high-quality IT solutions that create real
              business impact. Here’s what our clients say about working with us.
            </p>
            <div className="row g-4">
              {reviews.map((review) => (
                <div className="col-md-6 col-lg-4" key={review.name}>
                  <div className="card soft-card h-100">
                    <div className="card-body">
                      <span>🌟🌟🌟🌟🌟</span>
                      <h5 className="mt-2">{review.name}</h5>
                      <p className="text-muted small">{review.role}</p>
                      <p className="text-muted mb-0">{review.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="review-highlights">
              <div>⭐ 4.9/5 Average Client Rating</div>
              <div>🚀 120+ Projects Delivered</div>
              <div>🌍 Clients Across Multiple Industries</div>
              <div>🔁 80% Repeat Clients</div>
            </div>

            <div
              className="carousel slide slider-preview"
              id="reviewSlider"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                {sliderQuotes.map((quote, index) => (
                  <div
                    className={`carousel-item ${index === 0 ? 'active' : ''}`}
                    key={quote}
                  >
                    <p className="mb-0">“{quote}”</p>
                  </div>
                ))}
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#reviewSlider"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#reviewSlider"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>

            <div className="cta-banner mt-4">
              <div>
                <h3 className="mb-1">Join Our Growing List of Happy Clients</h3>
                <p className="text-muted mb-0">
                  We’re ready to build your next digital solution.
                </p>
              </div>
              <a className="btn btn-primary btn-lg" href="#contact">
                Start Your Project Today
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding">
          <div className="container">
            <div className="section-title">
              <h2>📞 CONTACT US</h2>
            </div>
            <p className="text-muted">Let’s build your next digital solution.</p>
            <div className="row g-3">
              <div className="col-md-6 col-lg-3">
                <div className="contact-card">
                  <h6>📧 Email</h6>
                  <p className="mb-1">
                    <a href="mailto:siddharthnaik1304@gmail.com">
                      siddharthnaik1304@gmail.com
                    </a>
                  </p>
                  <p className="mb-0">
                    <a href="mailto:contactanandkamble@gmail.com">
                      contactanandkamble@gmail.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="contact-card">
                  <h6>📱 Phone</h6>
                  <p className="mb-1">
                    <a href="tel:+919370495291">+91 93704 95291</a>
                  </p>
                  <p className="mb-0">
                    <a href="tel:+919309495066">+91 9309495066</a>
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="contact-card">
                  <h6>🌐 Website</h6>
                  <p className="mb-0">
                    <a href="https://www.yourcompany.com">www.yourcompany.com</a>
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="contact-card">
                  <h6>📍 Location</h6>
                  <p className="mb-0">Kolhapur, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container text-center">
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-2">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#solutions">Solutions</a>
            <a href="#contact">Contact</a>
          </div>
          <p className="mb-0">© 2026 Your Company Name — All Rights Reserved</p>
        </div>
      </footer>
    </>
  )
}

export default App
