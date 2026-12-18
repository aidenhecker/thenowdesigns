import { Head } from 'vite-react-ssg'
import HashLink from '../components/HashLink'
import PageHero from '../components/PageHero'
import PortfolioVideo from '../components/PortfolioVideo'
import '../styles/spec-work.css'

const path = '/portfolio/'
const campaigns = [
  {
    id: 'rind-relay', title: 'Rind / Relay', category: '01 / Food & drink · 6-second ad',
    idea: 'First the hush. Then the fizz.',
    description: 'A grapefruit slice moves out of the way to reveal a cold can. One locked shot, with a tab click and fizz doing the work.',
    test: 'Grapefruit eclipse vs. a straight product opening. Compare three-second hold with the rest of the edit unchanged.',
  },
  {
    id: 'tarnfold', title: 'Tarnfold', category: '02 / Outdoor goods · 6-second ad',
    idea: 'Night has a shape.',
    description: 'An ember-orange lantern lights up a folded paper landscape. The shadows move so the camera can stay still.',
    test: 'Dark silhouette vs. an already-lit opening. Compare three-second hold and check that completion doesn’t drop.',
  },
]

export default function Work() {
  return (
    <>
      <Head>
        <title>Creative Portfolio | The Now Designs</title>
        <meta name="description" content="Three fictional campaigns from The Now Designs: two short product ads and a roller-rink campaign for feed and Stories." />
        <meta property="og:title" content="Creative Portfolio | The Now Designs" />
        <meta property="og:image" content="https://thenowdesigns.com/portfolio/sidequest-poster.webp" />
        <link rel="canonical" href="https://thenowdesigns.com/work/" />
      </Head>
      <PageHero eyebrow="Selected spec work"
        heading={[{text:'Three brands. '},{text:'Three ways to stop the scroll.',em:true}]}
        lead="Original ads and social creative for fictional brands. These are finished samples, not client commissions or performance case studies." />
      <section className="sec">
        <div className="wrap">
          <div className="work-grid spec-grid">
            {campaigns.map(c => <article className="work-card" key={c.id}>
              <PortfolioVideo title={c.title} poster={path + c.id + '.webp'} file={path + c.id + '.mp4'} />
              <p className="work-card__cat">{c.category}</p>
              <h3>{c.title}</h3>
              <p className="spec-idea">{c.idea}</p>
              <p>{c.description}</p>
              <details className="spec-details"><summary>What we’d test</summary><p>{c.test}</p></details>
            </article>)}
            <article className="work-card">
              <div className="work-card__media spec-media spec-media--poster">
                <img src={path + 'sidequest-poster.webp'} alt="Sidequest Skate Club spec poster: Offline on Wheels, Friday Night Skate" loading="lazy" width={720} height={900} />
              </div>
              <p className="work-card__cat">03 / Local events · Feed and Story</p>
              <h3>Sidequest Skate Club</h3>
              <p className="spec-idea">Offline on wheels.</p>
              <p>One rink-floor image does two jobs: a bold feed poster and a Story that gives the group chat a reason to get out.</p>
              <a className="spec-story" href={path + 'sidequest-story.webp'}>Open the Story version <span aria-hidden="true">↗</span></a>
              <details className="spec-details"><summary>What we’d test</summary><p>Social-first vs. schedule-first copy. Compare session-page clicks per 1,000 impressions with the same art.</p></details>
            </article>
          </div>
          <p className="work-note">Fictional brands. AI-assisted visuals, finished by the studio. The tests above are proposals, not results.</p>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap">
          <h2 data-reveal>What could your product <em>look like in six seconds?</em></h2>
          <p data-reveal data-d="1">Send the product, the audience, and one thing you want them to remember.</p>
          <div data-reveal data-d="2"><HashLink to="/#contact" className="btn btn--cherry">Brief the studio <span className="arrow">→</span></HashLink></div>
        </div>
      </section>
    </>
  )
}
