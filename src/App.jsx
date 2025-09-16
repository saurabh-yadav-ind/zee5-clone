import React from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import TrendingContent from './components/TrendingContent';
import ContentSection from './components/ContentSection';
import LiveTVSection from './components/LiveTVSection';
import KidsSection from './components/KidsSection';
import Footer from './components/Footer';
import { popularMovies, webSeries } from './data/content';

function App() {
  return (
    <div className="min-h-screen bg-zee5-dark">
      <Header />
      <section id="home">
        <HeroCarousel />
      </section>
      <section id="tv-shows">
        <TrendingContent />
      </section>
      <section id="movies">
        <ContentSection 
          title="Popular Movies" 
          content={popularMovies} 
          showRating={true} 
          showYear={true} 
        />
      </section>
      <section id="webseries">
        <ContentSection 
          title="Web Series" 
          content={webSeries} 
          showRating={true} 
          showSeasons={true} 
        />
      </section>
      <section id="live-tv">
        <LiveTVSection />
      </section>
      <section id="kids">
        <KidsSection />
      </section>
      <section id="news">
        <div className="py-16 px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">News Section</h2>
          <p className="text-zee5-text text-lg">Latest entertainment news and updates coming soon!</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;