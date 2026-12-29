import './portfolio.css'
import { useState, type FormEvent } from 'react'

function Portfolio() {

const [status, setStatus] = useState('')

async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const form = e.currentTarget
  const data = new FormData(form)
  data.append('access_key', 'b32841be-7b09-45a5-ac78-0468c641a19e')
  setStatus('Sending...')

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: data,
    })
    const result = await res.json()
    if (result.success) {
      setStatus('Message sent. Thank you!')
      form.reset()
    } else {
      setStatus('Could not send. Please email me directly.')
    }
  } catch {
    setStatus('Network error. Please try again.')
  }
}

  return (
    <main className="portfolio-page">
      <section className="portfolio-shell">
        <div className="portfolio-intro">
          <p className="eyebrow">Portfolio · 2026</p>
          <h1>Let&apos;s build something exceptional.</h1>
          <p className="lead">
            I design and build polished digital experiences with a focus on clarity,
            motion, and useful interactions.
            I have a strong background in both design and development, allowing me to create
            seamless user experiences from concept to implementation.
          </p>
          <div className="contact-message">
            <span>Do you have a project in mind?</span>
            Let&apos;s collaborate and bring your vision to life.
          </div>
          <div className="download-row">
            <a className="download-button" href="/CV.docx" download="Chebosis-Lynn-Kuboi-CV.docx">
  Download CV
</a>
           
          </div>
          <div  className="experience-note">2 years of experience in Fullstack development and Project management</div>

          <div className="contact-grid" aria-label="Quick contact links">
            <a className="contact-card contact-card--primary" href="mailto:kuboilynn4@gmail.com">
              <span className="contact-label">Direct email</span>
              <span className="contact-value">kuboilynn4@gmail.com</span>
            </a>
            <a className="contact-card" href="tel:+256765763242">
              <span className="contact-label">Make a call</span>
              <span className="contact-value">+256 765 763 242</span>
            </a>
            <a className="contact-card" href="https://www.linkedin.com/in/chebosis-lynn-kuboi" target="_blank" rel="noreferrer">
              <span className="contact-label">LinkedIn profile</span>
              <span className="contact-value">Connect professionally</span>
            </a>
            <a className="contact-card" href="https://github.com" target="_blank" rel="noreferrer">
              <span className="contact-label">GitHub repos</span>
              <span className="contact-value">See code samples</span>
            </a>
          </div>

          <section className="experience-section" aria-labelledby="experience-title">
            <div className="section-heading">
              <p className="eyebrow">Experience</p>
              <h2 id="experience-title">Selected work and responsibilities</h2>
            </div>

            <div className="experience-grid">
              <article className="experience-card">
                <div className="experience-meta">
                  <span className="experience-company">Vetella</span>
                  
                  
                  <span className="experience-role">Frontend Developer</span>
                 
                  <span className="experience-time">JAN 2026-MAY 2026</span>
                </div>
                <p>
                  Building responsive interfaces, reusable components, and clean user journeys for
                  modern web products.
                </p>
              </article>

              <article className="experience-card">
                <div className="experience-meta">
                  <span className="experience-company">Pahappa Limited</span>
                  <span className="experience-role">Project Manger Intern</span>
                  <span className="experience-time">JUNE 2026- AUGUST 2026</span>
                </div>
                <p>
                  Gathering requirements and translating them into clear, actionable tasks for the development team.
                  Translating ideas into polished layouts, design systems, and Figma-ready handoff
                  assets that the development team can implement.
                </p>
              </article>

              <article className="experience-card">
                <div className="experience-meta">
                  <span className="experience-company">Ministry of water and environment</span>
                  <span className="experience-time">March 2026</span>
                </div>
                <p>
                  Taking minutes and recording the proceedings of the meeting, and preparing a report of the meeting.
                </p>
              </article>
            </div>
          </section>
        </div>

        <div className="inquiry-panel">
          <div className="panel-header">
            <span>[ inquiry dispatch ]</span>
            <span className="panel-status">Avg response &lt; 24h</span>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit}>
  <label>
    <span>Your name</span>
    <input type="text" name="name" placeholder="Alex Rivera" required />
  </label>

  <label>
    <span>Email address</span>
    <input type="email" name="email" placeholder="alex@company.com" required />
  </label>

  <fieldset>
    <legend>Engagement scope</legend>
    <div className="radio-row">
      <label>
        <input type="radio" name="scope" value="Site revamp" defaultChecked />
        <span>Site revamp</span>
      </label>
      <label>
        <input type="radio" name="scope" value="Tech PM / Lead" />
        <span>Tech PM / Lead</span>
      </label>
      <label>
        <input type="radio" name="scope" value="Advisory / Retainer" />
        <span>Advisory / Retainer</span>
      </label>
    </div>
  </fieldset>

  <label>
    <span>Project brief / objectives</span>
    <textarea
      name="brief"
      rows={5}
      placeholder="Tell me about the challenge, timeline targets, or business goals."
      required
    />
  </label>

  <button type="submit" className="send-button">
    Send message
  </button>
  <p role="status">{status}</p>
</form>
        </div>
      </section>

      <aside className="floating-tag cloud-1">React · Next.js · Figma</aside>
      <aside className="floating-tag cloud-2">UI systems · PM · Research</aside>
      <aside className="floating-tag cloud-3">Design · Build · Ship</aside>
    </main>
  )
}

export default Portfolio