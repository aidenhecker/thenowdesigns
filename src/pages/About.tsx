import { Head } from 'vite-react-ssg'
import HashLink from '../components/HashLink'
import PageHero from '../components/PageHero'

export default function About() {
  return (
    <>
      <Head>
        <title>About the Studio | The Now Designs</title>
        <meta name="description" content="The Now Designs makes short-form ads and product videos for businesses." />
        <link rel="canonical" href="https://thenowdesigns.com/about/" />
      </Head>
      <PageHero eyebrow="About the studio" heading={[{ text: 'Good content makes the product ' }, { text: 'the point.', em: true }]} lead="The Now Designs is a creative studio for businesses that want something better than a generic social template." />
      <section className="sec">
        <div className="wrap">
          <div className="sec-head" data-reveal><span className="eyebrow">Our approach</span><h2 className="h-sec">Build around <em>what’s real.</em></h2></div>
          <div className="steps">
            <div className="step" data-reveal><div className="step__n">01</div><h4>Start with the product</h4><p>Find a real reason to care before choosing the edit, effect, or format.</p></div>
            <div className="step" data-reveal><div className="step__n">02</div><h4>Make the idea visible</h4><p>Use storyboards, motion design, and AI-assisted concept visuals where they help. Don’t present a mockup as real footage.</p></div>
            <div className="step" data-reveal><div className="step__n">03</div><h4>Learn from the cut</h4><p>Change one element at a time and let performance inform the next edit.</p></div>
          </div>
          <p className="svc-more"><HashLink to="/#contact" className="btn btn--cherry">Start a project <span className="arrow">→</span></HashLink></p>
        </div>
      </section>
    </>
  )
}
