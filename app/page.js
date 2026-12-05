import Loader from '@/components/Loader';
import Cursor from '@/components/Cursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import HistoryRace from '@/components/HistoryRace';
import EventsTimeline from '@/components/EventsTimeline';
import Legacy from '@/components/Legacy';
import Leaderboard from '@/components/Leaderboard';
import Team from '@/components/Team';
import Achievements from '@/components/Achievements';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <RevealObserver />
      <div className="noise" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <HistoryRace />
        <EventsTimeline />
        <Legacy />
        <Leaderboard />
        <Achievements />
        <Team />
      </main>
      <Footer />
    </>
  );
}
