import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import HashLink from '../components/HashLink'
import KineticHeading from '../components/KineticHeading'
import Marquee from '../components/Marquee'
import HeroVisual from '../components/HeroVisual'
import ContactForm from '../components/ContactForm'
import StudioSound from '../components/StudioSound'
import { CONTACT_EMAIL } from '../lib/contact'
import '../styles/content-studio.css'

export default function Home() {
  return (
    <>
      <Head>
        <title>The Now Designs | Short-Form Content Studio</title>
        <meta name="description" content="Short-form ads, product demos, and social content for businesses. From first hook to finished cut." />
        <meta property="og:title" content="The Now Designs | Short-Form Content Studio" />
        <meta property="og:description" content="Short-form ads, product demos, and social content for businesses." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://thenowdesigns.com/img/studio-cherry.webp" />
        <meta property="og:url" content="https://thenowdesigns.com/" />
        <link rel="canonical" href="https://thenowdesigns.com/" />
      </Head>
      <header className="hero hero--split studio-hero">
        <div className="hero__inner hero__grid">
          <div className="hero__copy">
            <span className="aco-pill" data-reveal><span className="live-dot" aria-hidden="true"></span> SHORT-FORM CONTENT STUDIO</span>
            <KineticHeading className="display" segments={[{ text: 'Make the ' }, { text: 'moment land.', em: true }]} />
            <p className="lead" data-reveal data-d="2">Short-form ads, product demos, and social content for businesses. We turn what makes your product worth a closer look into a video people can get in seconds.</p>
            <div className="hero__cta" data-reveal data-d="3">
              <HashLink to="/#contact" className="btn btn--cherry btn--lg">Pitch us a product <span className="arrow">→</span></HashLink>
              <Link to="/work/" className="hero__link">See creative concepts <span className="arrow">→</span></Link>
            </div>
            <StudioSound />
          </div>
          <HeroVisual />
        </div>
      </header>
      <Marquee text="Short-form ads  /  Product demos  /  Social content" />
      <section className="sec">
        <div className="wrap">
          <div className="sec-head" data-reveal><span className="eyebrow">What we make</span><h2 className="h-sec">One product. <em>More than one angle.</em></h2></div>
          <div className="studio-grid">
            <article data-reveal><span>01 / SOCIAL ADS</span><h3>Win the first seconds.</h3><p>Lead with a visual or a line that earns attention. Cut alternate openings so you can test the hook without changing the whole ad.</p></article>
            <article data-reveal data-d="1"><span>02 / PRODUCT DEMOS</span><h3>Show it in action.</h3><p>Give people a close look at what your product does and why they’d choose it, even with the sound off.</p></article>
            <article data-reveal data-d="2"><span>03 / SOCIAL SERIES</span><h3>Give them a reason to come back.</h3><p>Build recurring formats for your feed: quick explainers, product stories, and behind-the-scenes cuts.</p></article>
          </div>
          <p className="svc-more"><Link to="/services/" className="btn btn--ink">Explore services <span className="arrow">→</span></Link></p>
        </div>
      </section>
      <section className="sec studio-process">
        <div className="wrap">
          <div className="sec-head" data-reveal><span className="eyebrow">A simple first project</span><h2 className="h-sec">Start with one <em>testable cut.</em></h2></div>
          <div className="studio-grid">
            <article data-reveal><span>01 / BRIEF</span><h3>Pick the moment.</h3><p>Tell us what you’re promoting, who it’s for, and what you want viewers to do next.</p></article>
            <article data-reveal><span>02 / CONCEPT</span><h3>See the direction.</h3><p>We turn the brief into an opening, a visual payoff, and a clear call to action. We can use AI for concept visuals, with human review before delivery.</p></article>
            <article data-reveal><span>03 / EDIT</span><h3>Test the hooks.</h3><p>Review the cut and compare variants. Judge the result by a metric that matches the goal, not by views alone.</p></article>
          </div>
        </div>
      </section>
      <section className="sec sec--cream contact" id="contact">
        <div className="wrap contact-grid">
          <div data-reveal>
            <span className="eyebrow" style={{ color: 'var(--ink)' }}>Start a project</span>
            <h2 className="h-sec" style={{ marginTop: 16 }}>What are you <em>promoting?</em></h2>
            <p className="lead" style={{ color: 'rgba(21,20,15,.72)' }}>Tell us what you need and share a target date. We’ll suggest a first angle and scope.</p>
            <ContactForm />
          </div>
          <aside className="contact__aside" data-reveal data-d="2">
            <h3>What to send us</h3>
            <div className="pts">
              <div><span className="c">✓</span> Your product or business link</div>
              <div><span className="c">✓</span> Who you want to reach</div>
              <div><span className="c">✓</span> Any footage, photos, or examples you own</div>
            </div>
            <p className="aside__or">Prefer email?</p>
            <a className="mail" href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
          </aside>
        </div>
      </section>
    </>
  )
}
