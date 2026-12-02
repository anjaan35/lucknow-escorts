import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProfileGrid from './components/ProfileGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1A1518]">
      <Navbar />
      <main>
        <Hero />
        <ProfileGrid />
      </main>
      <Footer />
    </div>
  );
}
