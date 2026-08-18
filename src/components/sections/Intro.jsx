import SectionHeading from '../ui/SectionHeading'
import { intro } from '../../data/home'

/** Short positioning block that follows the hero on the reference page. */
export default function Intro() {
  return (
    <section className="section section--tight" aria-labelledby="intro-title">
      <div className="container container--narrow">
        <SectionHeading id="intro-title" title={intro.title} subtitle={intro.subtitle} />
      </div>
    </section>
  )
}
