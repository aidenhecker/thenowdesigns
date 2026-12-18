import { Head } from 'vite-react-ssg'
import HashLink from '../components/HashLink'
import PageHero from '../components/PageHero'
import Marquee from '../components/Marquee'

const WORK = [
  {
    "img": "/img/work-cafe.jpg",
    "cat": "Food & drink \u00b7 Stop motion",
    "title": "One cup late",
    "desc": "A coffee cup tries to catch the morning ferry.",
    "challenge": "A paper departure board flips to LAST CALL.",
    "approach": "A cup hops along a counter one saucer at a time.",
    "outcome": "The lid snaps shut on the beat that starts the loop.",
    "d": 1
  },
  {
    "img": "/img/work-fitness.jpg",
    "cat": "Movement \u00b7 Sound-led reel",
    "title": "The last rep",
    "desc": "The whole workout takes place just outside the frame.",
    "challenge": "A lone timer ticks against an empty mat.",
    "approach": "Cut between a shoelace tightening, chalk lifting and a kettlebell landing.",
    "outcome": "The timer stops. One quiet breath takes us back to the start.",
    "d": 2
  },
  {
    "img": "/img/work-skincare.jpg",
    "cat": "Beauty \u00b7 Macro product film",
    "title": "The tide line",
    "desc": "A single drop becomes a landscape.",
    "challenge": "A bead of water hangs from the pump.",
    "approach": "Match-cut its curve to a reflection moving across the bottle.",
    "outcome": "Pull back to the real scale: a bottle on the bathroom shelf.",
    "d": 3
  }
]

export default function Work() {
  return (
    <>
      <Head>
        <title>Work — The Now Designs</title>
        <meta name="description" content="Three short-form advertising concepts, broken down from opening shot to final frame." />
        <meta property="og:title" content="Work — The Now Designs" />
        <meta property="og:description" content="Three short-form advertising concepts, broken down from opening shot to final frame." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://thenowdesigns.com/work/" />
        <meta property="og:image" content="https://thenowdesigns.com/img/og-card.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://thenowdesigns.com/work/" />
      </Head>

      <PageHero
        eyebrow="Work"
        heading={[{ text: 'Inside the ' }, { text: 'concept room.', em: true }]}
        lead="A paper ferry terminal, an empty gym, a drop of water. Three original treatments show how we turn a simple product story into a short film."
      />

      <Marquee />

      <section className="sec">
        <div className="wrap">
          <div className="work-grid">
            {WORK.map((w) => (
              <article className="work-card" data-reveal data-d={w.d} key={w.title}>
                <div className="work-card__media">
                  <span className="work-card__flag">Spec concept</span>
                  <img src={w.img} alt="" loading="lazy" />
                </div>
                <div className="work-card__cat">{w.cat}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <dl className="case">
                  <div><dt>First frame</dt><dd>{w.challenge}</dd></div>
                  <div><dt>Middle beat</dt><dd>{w.approach}</dd></div>
                  <div><dt>Final frame</dt><dd>{w.outcome}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <p className="work-note" data-reveal>
            Independent creative treatments. Images are mood references, not finished ads or commissioned client work.
          </p>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>What does your product <em>sound like?</em></h2>
          <p data-reveal data-d="1">Send us the product, the audience and one thing you want them to remember.</p>
          <div data-reveal data-d="2"><HashLink to="/#contact" className="btn btn--cherry">Brief the studio <span className="arrow">→</span></HashLink></div>
        </div>
      </section>
    </>
  )
}
