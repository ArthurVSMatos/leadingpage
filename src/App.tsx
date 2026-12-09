import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Pillars } from './components/Pillars';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { Solutions } from './components/Solutions';

export function App() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#18181B]">
      <Header />
      <main>
        <Hero />
        <Pillars />
        <ProjectsShowcase />
        <Solutions />
        <HowItWorks />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}

export default App;
