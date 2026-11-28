import { useEffect, useRef, useState } from 'react'
import { profile, chapters, projects, skills, education, certificates, whatIDo, howIWork, training } from './data.js'

function useScrollProgress(ref) {
  const [active, setActive] = useState('intro')
  const [timecode, setTimecode] = useState('00:00')

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? window.scrollY / h : 0
      ref.current = p
      const secs = Math.floor(p * 180)
      const m = String(Math.floor(secs / 60)).padStart(2, '0')
      const s = String(secs % 60).padStart(2, '0')
      setTimecode(`${m}:${s}`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ref])

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
        }
      },
      { threshold: 0.4 }
    )
    chapters.forEach(c => {
      const el = document.getElementById(c.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return { active, timecode }
}

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const scrollRef = useRef(0)
  const { active, timecode } = useScrollProgress(scrollRef)
  useReveal()

  return (
    <>
      <div className="grain" />

      <header className="chrome top">
        <div className="wordmark"><b>A</b>·<i>S</i><span className="dot" />studio</div>
        <nav className="chapters">
          {chapters.map(c => (
            <a key={c.id} href={`#${c.id}`} className={active === c.id ? 'active' : ''}>
              {c.label}
            </a>
          ))}
        </nav>
      </header>

      <footer className="chrome bottom">
        <div className="timecode">REEL · {timecode} / 03:00</div>
        <div className="timecode">{profile.location.toUpperCase()} · {profile.status.toUpperCase()}</div>
      </footer>

      <main className="content">
        {/* ========== INTRO ========== */}
        <section className="section intro" id="intro">
          <span className="num">00 / Prologue</span>
          <div className="wrap">
            <div className="kicker reveal"><span className="line" /> A portfolio in eight movements · 2026</div>
            <h1 className="reveal d1">
              Hello, I am<br/>
              <em>{profile.firstName}</em>{profile.lastName ? <> <span className="soft">{profile.lastName}</span></> : null}.<br/>
              I build <em>delightful</em> web.
            </h1>
            <div className="meta reveal d2">
              <div className="cell">
                <div className="label">Discipline</div>
                <div className="value">{profile.role}</div>
              </div>
              <div className="cell">
                <div className="label">Currently</div>
                <div className="value">{profile.focus}</div>
              </div>
              <div className="cell">
                <div className="label">Status</div>
                <div className="value">{profile.status}. Based in {profile.location}.</div>
              </div>
            </div>
            <div className="what-i-do reveal d3">
              {whatIDo.map(w => (
                <div className="cell" key={w.title}>
                  <div className="label">{w.title}</div>
                  <div className="value">{w.detail}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="scroll-hint">
            Scroll
            <span className="bar" />
          </div>
        </section>

        {/* ========== ABOUT ========== */}
        <section className="section about" id="about">
          <span className="num">01 / The Self</span>
          <div className="wrap">
            <div className="left">
              <div className="label reveal">01 — About</div>
              <h2 className="reveal d1">
                Curious, careful, and focused on<br/>products that feel <em>great to use</em>.
              </h2>
            </div>
            <div className="right">
              <p className="para reveal d1">{profile.intro}</p>
              <div className="sub-label reveal d2">Career objective</div>
              <p className="para-sm reveal d2">{profile.objective}</p>
              <div className="sub-label reveal d3">How I work</div>
              <ul className="work-list reveal d3">
                {howIWork.map(h => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* ========== SKILLS ========== */}
        <section className="section skills" id="skills">
          <span className="num">02 / Instruments</span>
          <div className="wrap">
            <div className="label reveal">02 — Technical skills</div>
            <h2 className="reveal d1">The <em>tools</em> on my desk.</h2>
            <div className="grid grid-auto">
              {skills.map((s, i) => (
                <div className={`card reveal d${(i % 4) + 1}`} key={s.name}>
                  <div className="cat">{s.name}</div>
                  <ul>
                    {s.items.map(it => <li key={it}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== WORK ========== */}
        <section className="section work" id="work">
          <span className="num">03 / Archive</span>
          <div className="wrap">
            <div className="head">
              <div>
                <div className="label reveal">03 — Featured projects</div>
                <h2 className="reveal d1">Things I built, and <em>what they taught me</em>.</h2>
              </div>
              <div className="count reveal d2">{String(projects.length).padStart(2, '0')} entries · 2024–2025</div>
            </div>
            <div className="projects">
              {projects.map((p, i) => (
                <div className={`project reveal d${Math.min(i + 1, 4)}`} key={p.id}>
                  <div className="idx">{p.index}</div>
                  <div className="yr">{p.year}</div>
                  <div className="title">
                    <span>
                      <span className="dot-color" style={{ background: p.accent }} />
                      {p.title}
                    </span>
                    <span className="kind">{p.kind}</span>
                  </div>
                  <div className="blurb">
                    {p.blurb}
                    <div className="stack">
                      {p.stack.map(s => <span key={s}>{s}</span>)}
                    </div>
                    <div className="proj-links">
                      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
                      {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source ↗</a>}
                    </div>
                  </div>
                  <div className="arrow">↗</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== EDUCATION ========== */}
        <section className="section education" id="education">
          <span className="num">04 / Schooling</span>
          <div className="wrap">
            <div className="label reveal">04 — Education timeline</div>
            <h2 className="reveal d1">Where I <em>learned</em>, and what I carried forward.</h2>
            <div className="edu-list">
              {education.map((e, i) => (
                <div className={`edu-row reveal d${(i % 4) + 1}`} key={e.when}>
                  <div className="edu-when">{e.when}</div>
                  <div className="edu-body">
                    <div className="edu-title">{e.what}</div>
                    <div className="edu-where">{e.where}</div>
                    <div className="edu-detail">{e.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {training.length > 0 && (
              <>
                <div className="sub-label reveal" style={{ marginTop: '56px' }}>Training</div>
                <div className="edu-list">
                  {training.map((t, i) => (
                    <div className={`edu-row reveal d${(i % 4) + 1}`} key={t.when}>
                      <div className="edu-when">{t.when}</div>
                      <div className="edu-body">
                        <div className="edu-title">{t.what}</div>
                        <div className="edu-where">{t.where}</div>
                        <div className="edu-detail">{t.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ========== CERTIFICATES ========== */}
        <section className="section certs" id="certificates">
          <span className="num">05 / Credentials</span>
          <div className="wrap">
            <div className="label reveal">05 — Certificates</div>
            <h2 className="reveal d1">Pieces of paper that <em>back up</em> the practice.</h2>
            <div className="cert-grid">
              {certificates.map((c, i) => (
                <a className={`cert reveal d${(i % 4) + 1}`} key={c.title} href={c.link} target="_blank" rel="noreferrer">
                  <div className="cert-plate">
                    <span className="cert-stamp">{String(i + 1).padStart(2, '0')}</span>
                    <span className="cert-year">{c.year}</span>
                  </div>
                  <div className="cert-meta">
                    <div className="cert-issuer">{c.issuer}</div>
                    <div className="cert-title">{c.title}</div>
                    <div className="cert-view">View credential ↗</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ========== RESUME ========== */}
        <section className="section resume" id="resume">
          <span className="num">06 / CV</span>
          <div className="wrap">
            <div className="label reveal">06 — Resume</div>
            <h2 className="reveal d1">Everything above, on <em>one page</em>.</h2>
            <div className="resume-row reveal d2">
              <div className="resume-preview">
                <iframe src={profile.resume} title="Resume preview" />
              </div>
              <div className="resume-side">
                <p className="para-sm">A snapshot of my education, experience, projects and skills. Open it in a new tab or download for your records.</p>
                <div className="resume-actions">
                  <a className="btn primary" href={profile.resume} target="_blank" rel="noreferrer">Open resume ↗</a>
                  <a className="btn" href={profile.resume} download="Ayush_CV.pdf">Download PDF</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== CONTACT ========== */}
        <section className="section contact" id="contact">
          <span className="num">07 / Epilogue</span>
          <div className="wrap">
            <div className="label reveal">07 — Say hello</div>
            <h2 className="reveal d1">Let's build <em>something</em><br/>great together.</h2>
            <a className="mail reveal d2" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="contact-meta reveal d3">
              <span>{profile.location}</span>
              <span>·</span>
              <span>{profile.status}</span>
            </div>
            <div className="socials reveal d3">
              {profile.socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              ))}
            </div>
            <div className="foot reveal d4">
              <span>© {new Date().getFullYear()} {profile.name}</span>
              <span>Designed & coded in {profile.location}</span>
              <span>End of reel ·</span>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
