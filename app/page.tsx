
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Phone,
  Download,
  BriefcaseBusiness,
  Database,
  BarChart3,
  Code2,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Users,
  Target,
  Share2,
  Cloud,
  FileSpreadsheet,
  Workflow,
  Layers3,
  ChartNoAxesCombined,
  Handshake,
  Building2,
  ClipboardCheck,
  BrainCircuit
} from "lucide-react";

// Custom LinkedIn brand icon – no lucide-react dependency
function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.555 20.452h3.564V9H3.555v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

const skills = [
  { name: "Power BI", icon: BarChart3 },
  { name: "DAX", icon: ChartNoAxesCombined },
  { name: "Power Query", icon: Workflow },
  { name: "Microsoft Fabric", icon: Layers3 },
  { name: "DP-600", icon: ShieldCheck },
  { name: "Dataflow Gen2", icon: Workflow },
  { name: "Lakehouse", icon: Database },
  { name: "Data Warehouse", icon: Building2 },
  { name: "PySpark", icon: Code2 },
  { name: "SQL", icon: Database },
  { name: "PostgreSQL", icon: Database },
  { name: "Snowflake", icon: Cloud },
  { name: "Azure Data Factory", icon: Workflow },
  { name: "Azure Blob Storage", icon: Cloud },
  { name: "Python", icon: Code2 },
  { name: "Pandas", icon: FileSpreadsheet },
  { name: "NumPy", icon: ChartNoAxesCombined },
  { name: "OpenPyXL", icon: FileSpreadsheet },
  { name: "Alteryx", icon: Workflow },
  { name: "SharePoint", icon: Share2 },
  { name: "Power Automate", icon: Workflow },
  { name: "Microsoft Copilot", icon: BrainCircuit },
  { name: "Excel", icon: FileSpreadsheet },
  { name: "VBA", icon: Code2 },
  { name: "JIRA", icon: ClipboardCheck },
  { name: "RCSA", icon: ShieldCheck },
  { name: "Risk Assessment", icon: ShieldCheck },
  { name: "Control Testing", icon: ClipboardCheck },
  { name: "Change Management", icon: Workflow },
  { name: "Stakeholder Engagement", icon: Handshake },
  { name: "Strategic Planning", icon: Target },
  { name: "Technical Project Leadership", icon: Users },
  { name: "REST API", icon: Code2 },
  { name: "Web API", icon: Code2 }
];

const projects = [
  {
    title: "Mortgage360 Enterprise Analytics",
    category: "Mortgage Analytics",
    description: "Mortgage analytics and enterprise reporting solution.",
    tech: ["Microsoft Fabric", "Power BI", "SQL"],
    url: "https://github.com/Mohanasundaram-Mohi/Mortgage360-Enterprise-Analytics"
  },
  {
    title: "Multi-Bank Financial Analysis",
    category: "Financial Analytics",
    description: "Multi-bank financial analysis and forecasting dashboard.",
    tech: ["Power BI", "Financial Analysis", "Forecasting"],
    url: "https://github.com/Mohanasundaram-Mohi/Power-BI---Multi-Bank-Financial-Analysis-Forecasting-Dashboard"
  },
  {
    title: "BlinkIT Sales Analytics",
    category: "Business Intelligence",
    description: "Retail sales analysis using PostgreSQL and Tableau.",
    tech: ["PostgreSQL", "Tableau", "SQL"],
    url: "https://github.com/Mohanasundaram-Mohi/BlinkIT-Sales-Analytics-PostgreSQL-Tableau"
  },
  {
    title: "Political Financial Dashboard",
    category: "Financial Analytics",
    description: "Financial dashboard and data visualization project.",
    tech: ["Power BI", "Data Analytics"],
    url: "https://github.com/Mohanasundaram-Mohi/Political-Financial-Dashboard"
  },
  {
    title: "Python Mortgage Automation",
    category: "Process Automation",
    description: "Process automation across 63 mortgage servicing processes.",
    tech: ["Python", "Pandas", "OpenPyXL"],
    url: "https://github.com/Mohanasundaram-Mohi"
  },
  {
    title: "Retail Sales Performance",
    category: "Retail Analytics",
    description: "Retail sales performance dashboard using PostgreSQL.",
    tech: ["Power BI", "PostgreSQL"],
    url: "https://github.com/Mohanasundaram-Mohi/Retail-Sales-Performance-Dashboard-power-BI-postgresql"
  }
];

const experiences = [
  {
    company: "Moder Solutions India Private Limited",
    role: "Team Leader – Risk & Control",
    period: "March 2026 – Present",
    description: "Leading risk and control activities, Power BI and Microsoft Fabric initiatives, Python automation and stakeholder delivery for mortgage servicing.",
    points: [
      "Second Line of Defence (2LOD) activities across 63+ mortgage servicing processes.",
      "Lead Power BI and Microsoft Fabric project delivery.",
      "Drive Python automation and reporting improvements.",
      "Coordinate clients, business stakeholders and leadership."
    ]
  },
  {
    company: "Wells Fargo International Solutions",
    role: "Assistant Vice President – Business Execution Consultant",
    period: "July 2018 – March 2026",
    description: "Business execution, risk and controls, reporting, change management and operational analytics.",
    points: [
      "Power BI dashboards for Risk & Regulatory, Incident Capture, CFIT and Supervisory Review.",
      "RCSA, control testing and risk assessment.",
      "Change Management, JIRA and stakeholder engagement.",
      "FHA escalation support and mortgage claims operations."
    ]
  },
  {
    company: "Infosys",
    role: "Senior Process Executive",
    period: "March 2016 – July 2018",
    description: "Financial services and US mortgage bankruptcy operations.",
    points: [
      "Bankruptcy proof of claim preparation and reconciliation.",
      "JP Morgan Chase loan reconciliation statements.",
      "POC scrub, bar date and collateral file verification."
    ]
  }
];

const featured = [
  {
    icon: BarChart3,
    title: "BI & Analytics",
    text: "Power BI dashboards, KPI reporting, data modelling and business intelligence."
  },
  {
    icon: Database,
    title: "Data Engineering",
    text: "Microsoft Fabric, Lakehouse, Medallion Architecture, SQL and PySpark."
  },
  {
    icon: Code2,
    title: "Python Automation",
    text: "Automated mortgage servicing workflows and Excel-based reporting."
  },
  {
    icon: ShieldCheck,
    title: "Risk & Controls",
    text: "RCSA, control testing, 2LOD, risk assessment and governance."
  },
  {
    icon: Share2,
    title: "SharePoint & Collaboration",
    text: "SharePoint-based information management, collaboration and workflow enablement."
  },
  {
    icon: Target,
    title: "Strategy & Delivery",
    text: "Strategic planning, technical project leadership and stakeholder engagement."
  }
];

const linkedinUrl =
  "https://www.linkedin.com/in/mohanasundaram-selvaraj-a7b78713b";

const githubUrl =
  "https://github.com/Mohanasundaram-Mohi";

const emailAddress =
  "selvamogu@gmail.com";

const whatsappUrl =
  "https://wa.me/91861077603";

export default function Home() {
  return (
    <main className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand">
          MOHAN<span>.</span>
        </a>

        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-contact-links" aria-label="Contact links">
          <a
            className="nav-contact-link"
            href={`mailto:${emailAddress}`}
            aria-label="Send email"
          >
            <Mail size={18} />
            <span>Email</span>
          </a>

          <a
            className="nav-contact-link"
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={19} />
            <span>LinkedIn</span>
          </a>
        </div>

        <a
          className="nav-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with me on WhatsApp"
        >
          <MessageCircle size={17} />
          WhatsApp
        </a>

        <a className="nav-button" href="/resume.pdf" download>
          Resume <Download size={16} />
        </a>
      </nav>

      {/* HERO */}
      <section className="hero section" id="home">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span className="pulse" />
            OPEN TO PROFESSIONAL OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Mohanasundaram
            <br />
            <span>Selvaraj.</span>
          </h1>

          <h2>
            BI &amp; Data Analytics Leader
            <br />
            <span>
              Power BI&nbsp; | &nbsp;Microsoft Fabric&nbsp; | &nbsp;Risk &amp; Controls
            </span>
          </h2>

          <p className="hero-description">
            Transforming complex business challenges into meaningful insights,
            intelligent reporting solutions and automated processes. Bringing
            10+ years of financial services, business execution and analytics experience.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              <ArrowRight size={18} />
              Explore My Work
            </a>

            <a href="/resume.pdf" download className="secondary-button">
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-links">

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Code2 size={21} />
              GitHub
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={21} />
              LinkedIn
            </a>

            <a
              href={`mailto:${emailAddress}`}
              aria-label="Email"
            >
              <Mail size={21} />
              Email
            </a>

          </div>
        </motion.div>

        {/* HERO EXPERTISE LABELS */}
        <div className="hero-skill-labels" aria-label="Core expertise">

          <motion.div
            className="hero-skill-label label-powerbi"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <BarChart3 />
            <span>Power BI</span>
          </motion.div>

          <motion.div
            className="hero-skill-label label-fabric"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Layers3 />
            <span>Microsoft Fabric</span>
          </motion.div>

          <motion.div
            className="hero-skill-label label-risk"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <ShieldCheck />
            <span>Risk &amp; Controls</span>
          </motion.div>

          <motion.div
            className="hero-skill-label label-python"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Code2 />
            <span>Python Automation</span>
          </motion.div>

          <motion.div
            className="hero-skill-label label-leadership"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05 }}
          >
            <Users />
            <span>Project Leadership</span>
          </motion.div>

          <motion.div
            className="hero-skill-label label-sharepoint-sql"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <Share2 />
            <span>SharePoint <b>·</b> SQL Server</span>
          </motion.div>

          <motion.div
            className="hero-skill-label label-adf-copilot"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35 }}
          >
            <Workflow />
            <span>
              Azure Data Factory <b>·</b> AI Prompt Engineering – Copilot
            </span>
            <BrainCircuit className="secondary-skill-icon" />
          </motion.div>

        </div>

        <a className="scroll-indicator" href="#about">
          <ArrowDown size={18} />
          SCROLL TO EXPLORE
        </a>

      </section>

      {/* STATISTICS */}
      <section className="stats section">
        <div>
          <strong>10+</strong>
          <span>Years Experience</span>
        </div>

        <div>
          <strong>63+</strong>
          <span>Processes Automated</span>
        </div>

        <div>
          <strong>5 Days → 1 Hr</strong>
          <span>Automation Achievement</span>
        </div>

        <div>
          <strong>3</strong>
          <span>Professional Organizations</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section content-section" id="about">

        <div className="section-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-grid">

          <div>
            <p className="large-copy">
              Connecting business strategy, data intelligence and operational excellence.
            </p>

            <p className="body-copy">
              I am a Microsoft Fabric and Power BI professional with over
              10 years of experience across financial services, mortgage servicing,
              risk and controls, business execution, data analysis and reporting.
            </p>

            <p className="body-copy">
              My experience combines technical project leadership and stakeholder
              engagement with hands-on analytics, data engineering, process
              optimization and Python automation.
            </p>
          </div>

          <div className="feature-grid">
            {featured.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="feature-card"
                  key={item.title}
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section content-section" id="experience">

        <div className="section-heading">
          <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
          <h2>
            Career <span>Experience</span>
          </h2>
        </div>

        <div className="timeline">

          {experiences.map((job) => (
            <motion.article
              className="timeline-card"
              key={job.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <div className="timeline-dot" />

              <div className="job-header">
                <div>
                  <p className="job-period">{job.period}</p>
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>
                </div>

                <BriefcaseBusiness />
              </div>

              <p>{job.description}</p>

              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

            </motion.article>
          ))}

        </div>
      </section>

      {/* SKILLS */}
      <section className="section content-section" id="skills">

        <div className="section-heading">
          <p className="eyebrow">MY TECHNOLOGY TOOLKIT</p>

          <h2>
            Skills &amp; <span>Expertise</span>
          </h2>

          <p className="body-copy">
            A broad combination of data, analytics, automation, Microsoft
            technologies, project leadership and business risk expertise.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = skill.icon;

            return (
              <motion.div
                className="skill-chip"
                key={skill.name}
                initial={{ opacity: 0, y: 9 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 10) * 0.025 }}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{skill.name}</span>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* PROJECTS */}
      <section className="section content-section" id="projects">

        <div className="section-heading">
          <p className="eyebrow">SELECTED WORK</p>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p className="body-copy">
            A selection of analytics, reporting and data projects.
            Explore the repositories for source code and details.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.article
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="project-number">
                PROJECT / 0{i + 1}
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-tags">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub <ExternalLink size={15} />
              </a>

            </motion.article>
          ))}
        </div>

        <a
          href="https://github.com/Mohanasundaram-Mohi?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="all-projects"
        >
          Explore All GitHub Repositories
          <ArrowRight />
        </a>

      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">

        <p className="eyebrow">LET'S CONNECT</p>

        <h2>
          Have a project or opportunity
          <br />
          in <span>mind?</span>
        </h2>

        <p>
          Let's connect and explore how I can contribute to your team.
        </p>

        <div className="contact-actions">

          <a
            className="primary-button"
            href={`mailto:${emailAddress}`}
          >
            <Mail />
            Get In Touch
          </a>

          <a
            className="secondary-button"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Phone />
            WhatsApp
          </a>

        </div>

        <div className="contact-details">

          <span>
            <Mail size={16} />
            {emailAddress}
          </span>

          <span>
            <Phone size={16} />
            +91 8610777603
          </span>

          <span>
            <ExternalLink size={16} />
            Bengaluru, India
          </span>

        </div>

      </section>

      {/* FOOTER */}
      <footer>

        <a href="#home" className="brand">
          MOHAN<span>.</span>
        </a>

        <p>
          Designed to showcase experience, technology and impact.
        </p>

        <div className="social-links footer-social">

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={19} />
            GitHub
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon size={19} />
            LinkedIn
          </a>

          <a href={`mailto:${emailAddress}`}>
            <Mail size={19} />
            Email
          </a>

        </div>

        <p>
          © 2026 Mohanasundaram Selvaraj. All rights reserved.
        </p>

      </footer>

    </main>
  );
}
