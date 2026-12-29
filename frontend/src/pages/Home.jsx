import HeroSection from '../features/home/components/HeroSection'
import CategoriesSection from '../features/home/components/CategoriesSection'
import FeaturedProducts from '../features/home/components/FeaturedProducts'
import BrandStory from '../features/home/components/BrandStory'
import WhyChooseYamielle from '../features/home/components/WhyChooseYamielle'
import CollectionCTA from '../features/home/components/CollectionCTA'

function Home() {
    return (
        <main>
            <HeroSection />
            <CategoriesSection />
            <FeaturedProducts />
            <BrandStory />
            <WhyChooseYamielle />
            <CollectionCTA />
        </main>
    )
}

export default Home