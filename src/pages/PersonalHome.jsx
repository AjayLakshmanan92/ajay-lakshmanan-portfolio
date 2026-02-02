import { useEffect } from "react";

export default function PersonalHome() {
  useEffect(() => {
    document.title =
      "Ajay Lakshmanan | Senior Full-Stack Engineer (.NET, React, Azure)";
  }, []);

  return (
    <main className="personal-container">
      {/* HERO */}
      <section className="hero">
        <h1>Ajay Lakshmanan</h1>
        <h2>Senior Full-Stack Engineer (.NET | React | Azure)</h2>

        <p className="hero-sub">
          I build scalable, business-ready web applications with .NET,
          React, and Azure.
          <br />
          8+ years of experience · Open to relocation (Europe)
        </p>

        <div className="hero-actions">
          <a
            href="https://bika-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View Live Projects
          </a>

          <a
            href="mailto:ajaylakshmanan08@gmail.com"
            className="btn-secondary"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h3>About Me</h3>
        <p>
          I’m a Senior Full-Stack Engineer with over 8 years of experience
          building cloud-native applications using .NET, React, SQL,
          and Microsoft Azure.
        </p>
        <p>
          I focus on clean architecture, performance optimization, and
          real-world business solutions. I also build independent
          projects, including a live billing system used as a
          production-ready demo.
        </p>
      </section>

      {/* FEATURED WORK */}
      <section className="section">
        <h3>Featured Work</h3>

        <div className="featured-card">
          <h4>Billing & Invoicing System</h4>
          <p>
            A production-ready billing system for small businesses,
            featuring invoice generation, customer management, and
            sales reporting.
          </p>

          <div className="feature-actions">
            <a
              href="https://bika-billing.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View Live Demo
            </a>

            <a
              href="https://bika-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              View Full Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact">
        <h3>Contact</h3>
        <p>
          Email:{" "}
          <a href="mailto:ajaylakshmanan08@gmail.com">
            ajaylakshmanan08@gmail.com
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/ajay-lakshmanan"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/ajay-lakshmanan
          </a>
        </p>
        <p>Location: Chennai, India · Open to relocation (Europe)</p>
      </section>
    </main>
  );
}
