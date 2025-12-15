import Hero from './components/home/Hero';
import FeaturedProperties from './components/home/FeaturedProperties';
import FeaturedAgents from './components/home/FeaturedAgents';
import SearchBar from './components/search/SearchBar';
import Categories from './components/home/Categories';
import Stats from './components/home/Stats';

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <SearchBar />
      </div>
      <Categories />
      <FeaturedProperties />
      <FeaturedAgents />
      <Stats />
    </>
  );
}