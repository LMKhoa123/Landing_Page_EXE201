import './App.css'
import HeroSearch from './components/HeroSearch'
import NewPostsSection from './components/NewPostsSection'
import FeaturesSection from './components/FeaturesSection'
import ReviewsSection from './components/ReviewsSection'
import PricingSection from './components/PricingSection'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <HeroSearch />
      <NewPostsSection />
      <FeaturesSection />
      <ReviewsSection />
      <PricingSection />
      <ScrollToTop />
    </>
  )
}
