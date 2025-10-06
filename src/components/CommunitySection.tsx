import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Users, Camera, MapPin, Award } from "lucide-react";
// Bigfoot jogging image - you can replace this with your actual image path
const bigfootJogging = '/images/bigfoot-jogging.png';

export function CommunitySection() {
  return (
    <section id="community" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Hero Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl text-gray-900">
                  Join the Bigfoot Trail Community
                </h2>
                <p className="text-lg text-gray-600">
                  Connect with fellow adventurers, share your experiences, and be part of the growing community of Sasquatch researchers and wilderness enthusiasts.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Join Our Community
                </Button>
                <Button variant="outline" size="lg">
                  Share Your Story
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-2xl text-green-600 mb-1">2,400+</div>
                  <div className="text-sm text-gray-600">Active Members</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-green-600 mb-1">150+</div>
                  <div className="text-sm text-gray-600">Trail Reports</div>
                </div>
              </div>
            </div>

            {/* Bigfoot Image */}
            <div className="relative">
              <div className="relative">
                <img 
                  src={bigfootJogging} 
                  alt="Bigfoot jogging through the forest trails" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-3 shadow-lg border">
                  <div className="text-sm text-gray-600">Ready for your next adventure?</div>
                </div>
              </div>
            </div>
          </div>

          {/* Community Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2 text-gray-900">Trail Groups</h3>
              <p className="text-sm text-gray-600">
                Join organized expeditions and group hikes to popular Bigfoot locations
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Camera className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-2 text-gray-900">Photo Sharing</h3>
              <p className="text-sm text-gray-600">
                Share your trail photos, evidence, and wildlife encounters with the community
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="mb-2 text-gray-900">Trail Reports</h3>
              <p className="text-sm text-gray-600">
                Get real-time updates on trail conditions and recent sighting activity
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="mb-2 text-gray-900">Achievements</h3>
              <p className="text-sm text-gray-600">
                Earn badges for completing trails and contributing to the research community
              </p>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg border max-w-2xl mx-auto">
              <h3 className="text-2xl mb-4 text-gray-900">Ready to Start Your Adventure?</h3>
              <p className="text-gray-600 mb-6">
                Whether you're a seasoned researcher or curious beginner, our community welcomes all who respect the wilderness and approach the mystery with an open mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-green-600 hover:bg-green-700">
                  Create Free Account
                </Button>
                <Button variant="outline">
                  Browse Public Content
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}