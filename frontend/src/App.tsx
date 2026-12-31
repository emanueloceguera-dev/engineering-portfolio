import { useEffect, useState } from 'react'
import CursorTrail from './CursorTrail'
import booz from './assets/booz-allen.png'
import northrop from './assets/northrop-grumman.svg'
import usaf from './assets/usaf.svg'
import diagram from './assets/cloud.svg'
import './App.css'

const sections = [
  'About',
  'Projects',
  'Experience',
  'Certifications',
  'Education',
  'Contact',
]
const paths = [
  'M20 21a8 8 0 0 0-16 0 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M12 11v3',
  'M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0 M8 15l-1 7 5-3 5 3-1-7 M9 9l2 2 4-4',
  'M1 9l11-5 11 5-11 5z M5 11v6q7 5 14 0v-6 M22 10v6',
  'M2 5h20v14H2z M2 6l10 7L22 6',
]
const badges = [
  [
    'aws-saa',
    'AWS Certified Solutions Architect – Associate',
    '95d6eaab-6127-45c6-aa8b-63da954f6e18',
  ],
  [
    'aws-ccp',
    'AWS Certified Cloud Practitioner',
    '6abbb430-5073-451d-a690-c4372f453873',
  ],
  [
    'security-plus',
    'CompTIA Security+',
    'fdfaa422-dfae-4d39-ba33-ad1b41f07d23',
  ],
]
const github = 'https://github.com/emanueloceguera-dev'
const linkedin = 'https://www.linkedin.com/in/emanuel-oceguera/'
const photos = import.meta.glob<string>(
  './assets/headshot.{jpg,jpeg,png,webp}',
  { eager: true, import: 'default' },
)
const photo = Object.values(photos)[0]

const experience = [
  {
    company: 'Booz Allen Hamilton',
    logo: booz,
    role: 'DevOps Engineer 2, Cloud Operations',
    dates: 'Nov 2025 – Present',
    text: 'Operations team member managing and building GovCloud infrastructure for the warfighter.',
  },
  {
    company: 'Northrop Grumman',
    logo: northrop,
    role: 'Associate Software Engineer',
    dates: 'Jul – Nov 2025',
    text: 'I transitioned from a SkillBridge internship to a full-time engineering role supporting DAFCLOUDworks, where I built my foundation in cloud computing.',
  },
  {
    company: 'U.S. Air Force',
    logo: usaf,
    role: 'Staff Sergeant · Aircraft Maintenance',
    dates: 'Sep 2019 – Sep 2025',
    text: 'I led maintenance teams supporting mission-critical KC-135 and E-8C JSTARS aircraft. Troubleshooting aircraft faults taught me to isolate problems, communicate clearly, and guide my team under pressure.',
  },
]

function App() {
  const [day, toggle] = useState(
    () => localStorage.getItem('eo-theme') === 'light',
  )
  const [active, select] = useState('About')
  useEffect(() => {
    function update() {
      const nearEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3
      const current = sections.findLast(
        (s) =>
          (document.getElementById(s.toLowerCase())?.getBoundingClientRect()
            .top ?? Infinity) <=
          window.innerHeight * 0.34,
      )
      select(nearEnd ? 'Contact' : (current ?? 'About'))
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <div id="eoCloud" className={day ? 'day' : ''}>
      <CursorTrail />
      <div className="layout">
        <aside>
          <a href="#about" className="id">
            {photo ? (
              <img className="monogram" src={photo} alt="" />
            ) : (
              <span className="monogram">EO</span>
            )}
            Emanuel Oceguera<small>Southern California</small>
          </a>
          <nav aria-label="Portfolio">
            {sections.map((s, i) => (
              <a
                key={s}
                href={'#' + s.toLowerCase()}
                aria-current={active === s ? 'location' : undefined}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={paths[i]} />
                </svg>
                {s}
              </a>
            ))}
          </nav>

          <div className="social">
            <a href={github} aria-label="GitHub">
              GitHub
            </a>
            <a href={linkedin} aria-label="LinkedIn">
              LinkedIn
            </a>
            <button
              aria-label="Light theme"
              aria-pressed={day}
              onClick={() => {
                toggle(!day)
                localStorage.setItem('eo-theme', day ? 'dark' : 'light')
              }}
            >
              {day ? '☾' : '☀'}
            </button>
          </div>
        </aside>
        <main className="main">
          <section id="about" className="hero">
            <div className="copy">
              <div className="eyebrow">USAF veteran</div>
              <h1>
                Emanuel
                <br />
                Oceguera<span>.</span>
              </h1>
              <div className="role">Cleared Cloud Engineer</div>
              <div className="actions">
                <a href="#projects" className="primary">
                  View projects ↘
                </a>
                <a href="#contact">Contact ↗</a>
              </div>
            </div>
            <div className="stage">
              <img
                className="stack"
                src={diagram}
                alt="Cloud platform connected to source control and object storage"
              />
            </div>
          </section>
          <div className="detail">
            <div className="eyebrow">About me</div>
            <p>
              I enlisted in the Air Force at 17 and spent six years maintaining
              military aircraft before finding my way into technology. I’ve hung
              up the uniform, but I still want to serve my country.
            </p>
            <p>
              Today, I support our nation’s defense as a cloud engineer. I’m
              pursuing a master’s degree in IT management and exploring AI and
              other new technologies.
            </p>
            <p>
              I’m a husband, father, and son. Taking care of my family is the
              most fulfilling part of my life.
            </p>
            <p>
              Outside of work, I enjoy playing basketball, gaming, tinkering
              with technology, and spending time with family and friends. I’m
              always curious, eager to learn, and looking for ways to make a
              difference.
            </p>
          </div>
          <section id="projects" className="detail">
            <div className="eyebrow">01 / Selected projects</div>
            <h2>Cloud engineering portfolio</h2>
            <p>
              This site runs on React and TypeScript. I’m building a deployment
              pipeline around Terraform, GitHub Actions, Amazon S3 and
              CloudFront.
            </p>
            <details>
              <summary>Explore the proposed architecture</summary>
              <p>
                Vite builds static files. The pipeline will upload them to a
                private S3 bucket, and visitors will reach the site through
                CloudFront. This keeps the build environment separate from the
                hosting infrastructure and removes the need for an always-on
                application server.
              </p>
            </details>
            <a href={github + '/engineering-portfolio'}>View repository ↗</a>
            <h2>Raspberry Pi home lab</h2>
            <p>
              I configured Plex on a Raspberry Pi 5 with Docker Compose. When a
              USB drive change broke startup, I traced the failure to missing
              host directories for the container’s bind mounts.
            </p>
          </section>
          <section id="experience" className="detail">
            <div className="eyebrow">02 / Experience</div>
            {experience.map(({ company, logo, role, dates, text }) => (
              <article className="job" key={company}>
                <div className={logo === booz ? 'emblem booz' : 'emblem'}>
                  <img loading="lazy" src={logo} alt="" />
                </div>
                <div>
                  <div className="job-heading">
                    <h2>{company}</h2>
                    <span>{dates}</span>
                  </div>
                  <strong>{role}</strong>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </section>
          <section id="certifications" className="detail">
            <div className="eyebrow">03 / Certifications</div>
            <h2>Verified credentials</h2>
            <div className="badges">
              {badges.map(([file, title, id]) => (
                <a
                  key={id}
                  href={'https://www.credly.com/badges/' + id + '/public_url'}
                >
                  <img
                    src={'/credentials/' + file + '.png'}
                    loading="lazy"
                    alt={'Verify ' + title}
                    width="120"
                    height="120"
                  />
                </a>
              ))}
            </div>
          </section>
          <section id="education" className="detail">
            <div className="eyebrow">04 / Education</div>
            <dl className="degrees">
              <div>
                <dt>M.S. Information Technology Management</dt>
                <dd>
                  Golden Gate University · January 2027 – April 2028 (expected)
                </dd>
              </div>
              <div>
                <dt>B.S. Computer Science</dt>
                <dd>Southwestern College · August 2025 · GPA 3.79</dd>
              </div>
              <div>
                <dt>A.A.S. Aviation Technology Management</dt>
                <dd>Community College of the Air Force</dd>
              </div>
            </dl>
          </section>
          <section id="contact" className="detail">
            <div className="eyebrow">05 / Contact</div>
            <div className="contact-links">
              <a href={github}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.4 3.5 1.1.1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0C17.4 5 18.4 5.3 18.4 5.3c.7 1.6.3 2.8.2 3.1.7.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z" />
                </svg>
                See my work on GitHub<span aria-hidden="true">↗</span>
              </a>
              <a href={linkedin}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.6 8.5v10h3.1v-10Zm1.55-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9.5v10h3.1v-5.1c0-1.4.4-2.4 1.9-2.4s1.6 1.3 1.6 2.5v5h3.1V14c0-2.7-.6-4.8-3.7-4.8-1.5 0-2.5.8-3 1.6V9.5Z"
                    fillRule="evenodd"
                  />
                </svg>
                Connect on LinkedIn<span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
export default App
