import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { TrailsSection } from "./components/TrailsSection";
import { SafetySection } from "./components/SafetySection";
import { SightingsSection } from "./components/SightingsSection";
import { VideosSection } from "./components/VideosSection";
import { CommunitySection } from "./components/CommunitySection";
import { Footer } from "./components/Footer";
import { Button } from "./components/ui/button";
import { Wireframe } from "./components/Wireframe";
import { useState } from "react";

export default function App() {
  const [showWireframe, setShowWireframe] = useState(false);

  if (showWireframe) {
    return (
      <div>
        <div className="fixed top-4 right-4 z-50">
          <Button onClick={() => setShowWireframe(false)} variant="outline">
            Show Live Site
          </Button>
        </div>
        <Wireframe />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="fixed top-4 right-4 z-50">
        <Button onClick={() => setShowWireframe(true)} variant="outline">
          Show Wireframe
        </Button>
      </div>
      <Header />
      <main>
        <HeroSection />
        <TrailsSection />
        <SafetySection />
        <SightingsSection />
        <VideosSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}