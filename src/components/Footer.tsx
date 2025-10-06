import { Separator } from "./ui/separator";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground">🦶</span>
              </div>
              <h3 className="text-lg">Bigfoot Trail Guide</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Your comprehensive resource for exploring wilderness areas with documented Bigfoot activity. 
              Promoting safe and respectful wildlife observation in North America's most remote forests.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#trails" className="text-muted-foreground hover:text-primary transition-colors">Trail Maps</a></li>
              <li><a href="#safety" className="text-muted-foreground hover:text-primary transition-colors">Safety Guidelines</a></li>
              <li><a href="#sightings" className="text-muted-foreground hover:text-primary transition-colors">Recent Sightings</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Research</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Equipment Guide</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Weather Conditions</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Local Guides</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <Separator className="my-8" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2025 Bigfoot Trail Guide. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}