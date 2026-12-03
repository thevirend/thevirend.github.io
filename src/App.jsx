import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, MoveUpRight, Code2, Layers3, ShoppingBag, Workflow, X } from 'lucide-react'
import { useState } from 'react'

const projects = [
  {
    number: '01',
    name: 'Lavaggi Artworks',
    type: 'WordPress · Website development',
    description: 'A visual-first website implementation designed to let the artwork and creative work take centre stage.',
    url: 'https://lavaggiartworks.com/',
    note: 'Featured project',
    tone: 'green',
    mark: 'LA',
  },
  {
    number: '02',
    name: 'Lavaggi Fine Jewelry',
    type: 'Shopify · eCommerce',
    description: 'An online jewelry storefront showcasing product collections and a direct-to-customer shopping experience.',
    url: 'https://lavaggi.com/',
    note: 'Shopify store',
    tone: 'sand',
    mark: 'LJ',
  },
  {
    number: '03',
    name: 'Chandon Jewellery',
    type: 'eCommerce · Website development',
    description: 'A jewellery eCommerce website focused on presenting collections and making product discovery straightforward.',
    url: 'https://chandonjewellery.com/',
    note: 'eCommerce project',
    tone: 'peach',
    mark: 'CJ',
  },
  {
    number: '04',
    name: 'Reflux Summit',
    type: 'WordPress · Elementor · Integrations',
    description: 'A content-led event platform with a connected marketing and product delivery workflow.',
    url: 'https://refluxsummit.com/',
    note: 'Client project',
    tone: 'sand',
    mark: 'RS',
  },
  {
    number: '05',
    name: 'Hosthrone',
    type: 'WordPress · Website development',
    description: 'A business website built around clear content structure and a straightforward user journey.',
    url: 'https://hosthrone.com/',
    note: 'Direct client',
    tone: 'blue',
    mark: 'H',
  },
  {
    number: '06',
    name: 'Neocrumb',
    type: 'WordPress · Agency project',
    description: 'A polished web presence delivered as part of an agency engagement.',
    url: 'https://neocrumb.com/',
    note: 'Agency project',
    tone: 'peach',
    mark: 'N',
  },
]

const skills = [
  ['CMS & commerce', 'WordPress', 'WooCommerce', 'Shopify', 'Webflow', 'Elementor', 'ACF / CPT'],
  ['Development', 'PHP', 'JavaScript', 'TypeScript', 'React', 'HTML & CSS', 'MySQL'],
  ['Automation & growth', 'AI integrations', 'n8n', 'Make', 'Zapier', 'GHL', 'Technical SEO'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="topline">
        <a className="wordmark" href="#top" onClick={closeMenu}>VR<span>.</span></a>
        <span className="topline-note">INDEPENDENT DEVELOPER <i /> INDORE, INDIA</span>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
        </nav>
      </div>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
            <h1>Building useful<br/><em>things for</em> the web.</h1>
            <p className="hero-intro">I'm Virendra Rai — a web developer focused on WordPress, commerce experiences and practical automation. I turn complex requirements into websites that are clear, dependable and easy to use.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={16}/></a>
              <a className="text-link" href="https://www.linkedin.com/in/thevirendra/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <div className="hero-aside">
            <div className="portrait-card">
              <div className="portrait-top"><span>PROFILE / 001</span><span>2026</span></div>
              <div className="monogram">V<span>R</span></div>
              <div className="portrait-caption"><span>VIRENDRA RAI</span><span>WEB DEVELOPER</span></div>
            </div>
            <p className="aside-caption">Thoughtful development.<br/>Practical solutions. Long-term value.</p>
          </div>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15}/></div>
        </section>

        <section className="proof-strip">
          <div><strong>6+</strong><span>Years building<br/>for the web</span></div>
          <div><strong>CMS</strong><span>WordPress &<br/>eCommerce</span></div>
          <div><strong>AI</strong><span>Integrations &<br/>automation</span></div>
          <div><strong>Remote</strong><span>Open to global<br/>collaboration</span></div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-heading">
            <div><p className="eyebrow">01 / SELECTED WORK</p><h2>Some things<br/><em>I've worked on.</em></h2></div>
            <p className="section-note">A selection of websites and digital projects across direct-client and agency work. Each project had its own goals, constraints and details to get right.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <a className={`project-art ${project.tone}`} href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                  <span className="art-label">{project.note}</span><span className="art-mark">{project.mark}</span><span className="art-open"><ArrowUpRight size={19}/></span>
                </a>
                <div className="project-info">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit website <MoveUpRight size={14}/></a>
                </div>
              </article>
            ))}
          </div>
          <p className="project-footnote">More work and case-study details can be added as the portfolio is refined.</p>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <div><p className="eyebrow">02 / A LITTLE ABOUT ME</p><h2>Good work starts<br/><em>with good thinking.</em></h2></div>
            <div className="about-copy">
              <p className="lead">I enjoy the part of development where design, technology and business needs meet.</p>
              <p>Over the years, I've worked on business websites, eCommerce builds, custom WordPress functionality and integrations. I care about clean implementation, sensible performance decisions and making things manageable for the people who use them after launch.</p>
              <p>More recently, I've been expanding into AI integrations and workflow automation — using the right tools to reduce repetitive work and connect systems more effectively.</p>
              <a className="text-link" href="https://www.linkedin.com/in/thevirendra/" target="_blank" rel="noreferrer">More about my experience <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="section-heading">
            <div><p className="eyebrow">03 / WHAT I BRING</p><h2>Tools are useful.<br/><em>How you use them matters.</em></h2></div>
            <p className="section-note">A practical mix of development, content platforms and connected workflows — chosen to fit the problem, not just the trend.</p>
          </div>
          <div className="skill-grid">
            {skills.map(([title, ...items], index) => (
              <div className="skill-column" key={title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">04 / HAVE SOMETHING IN MIND?</p>
          <div className="contact-main"><h2>Let's make<br/><em>it work.</em></h2><a className="contact-arrow" href="https://www.linkedin.com/in/thevirendra/" target="_blank" rel="noreferrer"><ArrowUpRight size={35}/></a></div>
          <div className="contact-bottom"><p>Have a project, a role or an interesting problem to solve? I'd be glad to hear about it.</p><a className="button button-light" href="https://www.linkedin.com/in/thevirendra/" target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={16}/></a></div>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark" href="#top">VR<span>.</span></a>
        <span>© {new Date().getFullYear()} Virendra Rai. Built with care.</span>
        <div className="socials"><a href="https://www.linkedin.com/in/thevirendra/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://github.com/thevirend" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a></div>
      </footer>
    </div>
  )
}

export default App