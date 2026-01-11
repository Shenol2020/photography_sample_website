import Scene from './components/3d/Scene';
import VideoBackground from './components/ui/VideoBackground';
import Hero from './components/ui/Hero';
import Portfolio from './components/ui/Portfolio';

import About from './components/ui/About';
import Contact from './components/ui/Contact';

function App() {
  return (
    <main style={{ position: 'relative', width: '100%', minHeight: '100vh', background: '#050505' }}>
      <VideoBackground />
      <Scene />

      <div style={{ position: 'relative', zIndex: 20 }}>
        <Hero />
        <Portfolio />
        <About />
        <Contact />
      </div>
    </main>
  );
}

export default App;
