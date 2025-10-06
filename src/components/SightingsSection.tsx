import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Eye, Volume2 } from "lucide-react";

const recentSightings = [
  {
    date: "March 15, 2025",
    location: "Mount Hood National Forest, OR",
    type: "Visual",
    credibility: "High",
    description: "Two hikers reported seeing a large, bipedal figure crossing a clearing approximately 200 yards away. Creature was estimated to be 8-9 feet tall.",
    witnesses: 2
  },
  {
    date: "February 28, 2025",
    location: "Olympic National Park, WA",
    type: "Audio",
    credibility: "Medium",
    description: "Campers heard unusual vocalizations and wood knocking sounds throughout the night. Sounds were unlike known wildlife in the area.",
    witnesses: 4
  },
  {
    date: "February 10, 2025",
    location: "Great Smoky Mountains, TN",
    type: "Physical Evidence",
    credibility: "High",
    description: "Large footprints found in muddy creek bed. Prints measured 17 inches long with clear toe impressions. Photos submitted to researchers.",
    witnesses: 1
  },
  {
    date: "January 22, 2025",
    location: "Gifford Pinchot National Forest, WA",
    type: "Visual",
    credibility: "Medium",
    description: "Solo hiker observed dark figure moving through dense forest. Encounter lasted approximately 30 seconds before creature disappeared.",
    witnesses: 1
  }
];

export function SightingsSection() {
  return (
    <section id="sightings" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Recent Sightings</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay informed about the latest documented encounters and evidence from the field. 
            All reports are verified and catalogued by experienced researchers.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {recentSightings.map((sighting, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {sighting.type === 'Visual' && <Eye className="w-5 h-5 text-primary" />}
                      {sighting.type === 'Audio' && <Volume2 className="w-5 h-5 text-primary" />}
                      {sighting.type === 'Physical Evidence' && <MapPin className="w-5 h-5 text-primary" />}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{sighting.type} Encounter</CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <Calendar className="w-4 h-4 mr-1" />
                        {sighting.date}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={sighting.credibility === 'High' ? 'default' : 'secondary'}>
                      {sighting.credibility} Credibility
                    </Badge>
                    <Badge variant="outline">
                      {sighting.witnesses} {sighting.witnesses === 1 ? 'Witness' : 'Witnesses'}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="mb-3">
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {sighting.location}
                  </div>
                </div>
                <p className="text-sm leading-relaxed">{sighting.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Have an encounter to report? Contact us at{" "}
            <span className="text-primary">sightings@bigfoottrails.com</span>
          </p>
        </div>
      </div>
    </section>
  );
}