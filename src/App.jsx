import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { AREA_PAGES } from './data/areas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProfileGrid from './components/ProfileGrid';
import Footer from './components/Footer';

const DEFAULT_TITLE =
  'Call Girls & Escorts in Lucknow, Uttar Pradesh | Lucknow Escorts';
const DEFAULT_DESC =
  'Explore independent call girls and adult companionship listings in Lucknow, Uttar Pradesh. Browse Gomti Nagar, Hazratganj & Indira Nagar profiles with direct Call and WhatsApp.';

function getSlugFromPath(pathname = '/') {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return AREA_PAGES[clean] ? clean : '';
}

export default function App({ initialPath }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showTop, setShowTop] = useState(false);
  const [areaSlug, setAreaSlug] = useState(() =>
    getSlugFromPath(
      initialPath ??
        (typeof window !== 'undefined' ? window.location.pathname : '/')
    )
  );

  const activeArea = areaSlug ? AREA_PAGES[areaSlug] : null;

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setAreaSlug(getSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const title = activeArea ? activeArea.title : DEFAULT_TITLE;
    const desc = activeArea ? activeArea.description : DEFAULT_DESC;
    const canonicalUrl = activeArea
      ? `https://www.callgirllucknow.in/${activeArea.slug}`
      : 'https://www.callgirllucknow.in/';

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);
  }, [activeArea]);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setAreaSlug(getSlugFromPath(path));
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F9] text-[#1A1518]">
      <Navbar />
      <main>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeArea={activeArea}
          onNavigate={navigate}
        />
        <ProfileGrid searchQuery={searchQuery} activeArea={activeArea} />
      </main>
      <Footer onSelectArea={setSearchQuery} onNavigate={navigate} />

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
