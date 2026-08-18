import Island from '../components/Island'
import Hero from '../components/sections/Hero'
import Intro from '../components/sections/Intro'
import Offers from '../components/sections/Offers'
import VideoSection from '../components/sections/VideoSection'
import ConditionsSlider from '../components/sections/ConditionsSlider'
import Articles from '../components/sections/Articles'
import BookingForm from '../components/sections/BookingForm'
import ClosingCta from '../components/sections/ClosingCta'

/**
 * Home Page - section order mirrors the reference page top to bottom.
 * The three sections that need JavaScript are marked as islands; the rest is
 * pre-rendered markup that is never hydrated.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Offers />

      <Island name="video">
        <VideoSection />
      </Island>

      <Island name="slider">
        <ConditionsSlider />
      </Island>

      <Articles />

      <Island name="booking">
        <BookingForm />
      </Island>

      <ClosingCta />
    </>
  )
}
