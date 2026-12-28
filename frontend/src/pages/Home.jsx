import HeroSection from '../features/home/components/HeroSection'
import CategoriesSection from '../features/home/components/CategoriesSection'
import FeaturedProducts from '../features/home/components/FeaturedProducts'
import BrandStory from '../features/home/components/BrandStory'

function Home() {
  return (
    <main>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <BrandStory />
    </main>
  )
}

export default Home