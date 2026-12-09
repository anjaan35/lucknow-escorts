import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProfileGrid from './components/ProfileGrid';
import Footer from './components/Footer';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F9] text-[#1A1518]">
      <Navbar />
      <main>
        <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <ProfileGrid searchQuery={searchQuery} />
      </main>
      <Footer onSelectArea={setSearchQuery} />

      {/* Floating Scroll-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed right-4 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#9B1D55] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#7D1443]"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
