import { Head } from 'vite-react-ssg'
import HashLink from '../components/HashLink'
import PageHero from '../components/PageHero'
import Marquee from '../components/Marquee'

const DETAILS = [
  {
    "num": "01",
    "name": "Short-form product films",
    "intro": "Show the moment the product earns its place in someone\u2019s day. We write around one action rather than cramming the whole label into fifteen seconds.",
    "points": [
      "Opening shot and script",
      "Product-led shot list",
      "Captioned vertical master"
    ],
    "img": "/img/work-skincare.jpg",
    "tag": "Script + edit"
  },
  {
    "num": "02",
    "name": "Stop-motion & motion design",
    "intro": "Give ordinary objects a little attitude. A jar can interrupt, a lid can keep time, a shadow can deliver the punch line.",
    "points": [
      "Storyboard and style frames",
      "Motion or stop-motion treatment",
      "Sound design and seamless loop where it fits"
    ],
    "img": "/img/cherry-plate.jpg",
    "tag": "Objects in motion"
  },
  {
    "num": "03",
    "name": "Campaign variations",
    "intro": "Make different openings for the same story. Keeping the middle and ending steady gives your team a cleaner comparison when the cuts go live.",
    "points": [
      "Alternative opening hooks",
      "Placements and crops agreed up front",
      "Versioned exports for testing"
    ],
    "img": "/img/work-fitness.jpg",
    "tag": "Hooks + cutdowns"
  }
]

export default function Services() {
  return (
    <>
      <Head>
        <title>Services — The Now Designs</title>
        <meta name="description" content="Short-form product films, stop-motion creative and campaign variations for businesses." />
        <meta property="og:title" content="Services — The Now Designs" />
        <meta property="og:description" content="Short-form product films, stop-motion creative and campaign variations for businesses." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://thenowdesigns.com/services/" />
        <meta property="og:image" content="https://thenowdesigns.com/img/og-card.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://thenowdesigns.com/services/" />
      </Head>

      <PageHero
        eyebrow="Services"
        heading={[{ text: 'Small films. ' }, { text: 'Clear ideas.', em: true }]}
        lead="From the first storyboard to the vertical export, we build short-form ads around what makes your product worth a second look."
      />

      <Marquee />

      {/* SERVICE DETAILS */}
      <section className="sec">
        <div className="wrap">
          {DETAILS.map((d) => (
            <div className="svc-detail" data-reveal key={d.num}>
              <div className="svc-detail__text">
                <span className="svc-detail__num">{d.num}</span>
                <h3>{d.name}</h3>
                <p className="svc-detail__intro">{d.intro}</p>
                <ul>
                  {d.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="svc-detail__media">
                <img src={d.img} alt="" loading="lazy" />
                <div className="tag">{d.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec sec--cream" id="process"><div className="wrap">
        <span className="eyebrow">How it works</span><h2 className="h-sec">From brief to <em>final cut.</em></h2>
        <div className="steps">
          {[['Brief','Show us your product and where the ad will run.'],['Boards','Review the hook, the shot sequence and the final frame before production.'],['Cut','Watch the first edit and give notes on pacing, captions and product accuracy.'],['Deliver','Get the approved files sized for the placements in your brief.']].map(([label,copy],i)=><div className="step" key={label}><div className="step__n">0{i+1}</div><h3>{label}</h3><p>{copy}</p></div>)}
        </div></div></section>
      <section className="cta-band" id="pricing"><div className="wrap"><h2>Bring us <em>the brief.</em></h2><p>Tell us your deadline, budget and product. We’ll scope the number of cuts, formats and revisions before production.</p><HashLink to="/#contact" className="btn btn--cherry">Start a project <span className="arrow">→</span></HashLink></div></section>
    </>
  )
}
