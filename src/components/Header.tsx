import { Button } from "./ui/button";
import { Menu, MapPin, Info, AlertTriangle, Video, Users } from "lucide-react";

export function Header() {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground">🦶</span>
              </div>
              <h1 className="text-xl">Bigfoot Trail Guide</h1>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#trails" className="flex items-center space-x-1 hover:text-primary transition-colors">
              <MapPin className="w-4 h-4" />
              <span>Trails</span>
            </a>
            <a href="#safety" className="flex items-center space-x-1 hover:text-primary transition-colors">
              <AlertTriangle className="w-4 h-4" />
              <span>Safety</span>
            </a>
            <a href="#sightings" className="flex items-center space-x-1 hover:text-primary transition-colors">
              <Info className="w-4 h-4" />
              <span>Sightings</span>
            </a>
            <a href="#videos" className="flex items-center space-x-1 hover:text-primary transition-colors">
              <Video className="w-4 h-4" />
              <span>Videos</span>
            </a>
            <a href="#community" className="flex items-center space-x-1 hover:text-primary transition-colors">
              <Users className="w-4 h-4" />
              <span>Community</span>
            </a>
          </nav>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}