import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Play, MapPin, Camera, Users } from "lucide-react";
import wireframeImage from 'figma:asset/ac17988775321438ecc20163cd5316e49edf9a5a.png';

export function WireframePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
                <span className="text-white">🦶</span>
              </div>
              <h1 className="text-xl">Bigfoot Trail Guide</h1>
            </div>
            
            <nav className="flex items-center space-x-8">
              <a href="#trails" className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <MapPin className="w-4 h-4" />
                <span>Trail Maps</span>
              </a>
              <a href="#evidence" className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <Camera className="w-4 h-4" />
                <span>Evidence Gallery</span>
              </a>
              <a href="#community" className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <Users className="w-4 h-4" />
                <span>Join Expedition</span>
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4 text-gray-900">
            Discover the Legend: Bigfoot Trail Expeditions
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Embark on guided adventures through the Pacific Northwest's most mysterious wilderness areas, where countless Sasquatch encounters have been documented.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-2xl text-gray-900">
              Explore Authenticated Bigfoot Territory
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                Our expert-led expeditions take you deep into the heart of Washington's Olympic Peninsula, 
                Oregon's Cascade Range, and other hotspots where Bigfoot activity has been consistently 
                reported for decades.
              </p>
              
              <p>
                Each trail has been carefully selected based on historical sighting data, environmental 
                factors that attract large primates, and accessibility for researchers of all experience levels.
              </p>
              
              <p>
                Join fellow cryptozoology enthusiasts as we search for footprints, analyze tree breaks, 
                and listen for the distinctive vocalizations that have puzzled scientists for generations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Book Your Expedition
              </Button>
              <Button variant="outline" size="lg">
                View Trail Difficulty
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t">
              <div className="text-center">
                <div className="text-2xl text-green-600 mb-1">47</div>
                <div className="text-sm text-gray-600">Documented Sightings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-green-600 mb-1">12</div>
                <div className="text-sm text-gray-600">Active Trail Routes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-green-600 mb-1">890+</div>
                <div className="text-sm text-gray-600">Research Hours</div>
              </div>
            </div>
          </div>

          {/* Right Media */}
          <div className="relative">
            <Card className="overflow-hidden shadow-xl">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop&q=80" 
                  alt="Misty forest trail in the Pacific Northwest"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                  <div className="bg-green-600 rounded-full p-4 shadow-lg">
                    <Play className="h-8 w-8 text-white fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-80 text-white px-3 py-1 rounded text-sm">
                  Watch Trail Preview
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg mb-2 text-gray-900">Olympic Peninsula Deep Forest Trail</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Experience the remote wilderness where the famous 1987 Olympic Sasquatch footage was captured. 
                  This challenging 8-mile trail takes you through old-growth cedar forests and pristine creek valleys.
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>Difficulty: Advanced</span>
                    <span>Duration: 6-8 hours</span>
                  </div>
                  <Button size="sm" variant="outline">
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="mb-2 text-gray-900">GPS Tracking</h3>
            <p className="text-sm text-gray-600">
              Every expedition includes professional GPS tracking and detailed trail mapping for safety and research documentation.
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Camera className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="mb-2 text-gray-900">Evidence Collection</h3>
            <p className="text-sm text-gray-600">
              Learn proper techniques for documenting potential Bigfoot evidence including footprints, hair samples, and audio recordings.
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="mb-2 text-gray-900">Expert Guides</h3>
            <p className="text-sm text-gray-600">
              Our certified wilderness guides have over 20 years of combined experience in cryptozoology research and outdoor safety.
            </p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-green-600 rounded flex items-center justify-center">
                <span className="text-white text-sm">🦶</span>
              </div>
              <span className="text-lg">Bigfoot Trail Guide</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Responsibly exploring the wilderness in search of North America's most elusive cryptid.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Trail Safety</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
            <div className="text-xs text-gray-500 mt-4">
              © 2024 Bigfoot Trail Guide. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}