import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { MapPin, Clock, TrendingUp } from "lucide-react";

const trails = [
  {
    name: "Olympic Peninsula Trail",
    location: "Washington State",
    difficulty: "Moderate",
    duration: "6-8 hours",
    sightings: 23,
    description: "Dense old-growth forests and remote valleys. Multiple credible sightings reported near Sol Duc Hot Springs area.",
    image: "https://images.unsplash.com/photo-1677729293244-7373fd6d0b88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWNpZmljJTIwbm9ydGh3ZXN0JTIwZm9yZXN0fGVufDF8fHx8MTc1OTU5ODg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Blue Ridge Wilderness",
    location: "North Carolina",
    difficulty: "Challenging",
    duration: "10-12 hours",
    sightings: 15,
    description: "Remote Appalachian wilderness with thick canopy cover. Recent tracks found near Grandfather Mountain.",
    image: "https://images.unsplash.com/photo-1643654573194-df41179da112?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHdpbGRlcm5lc3MlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU5NTk4ODY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    name: "Cascade Range Trail",
    location: "Oregon",
    difficulty: "Easy",
    duration: "4-6 hours",
    sightings: 31,
    description: "Well-maintained trail through mixed conifer forests. High concentration of audio encounters reported.",
    image: "https://images.unsplash.com/photo-1538422314488-83e8e11d298c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmFpbCUyMGhpa2luZ3xlbnwxfHx8fDE3NTk1OTg4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function TrailsSection() {
  return (
    <section id="trails" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Popular Bigfoot Trails</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore carefully selected hiking trails in regions with the highest concentration of Bigfoot sightings and encounters.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trails.map((trail, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <ImageWithFallback
                  src={trail.image}
                  alt={trail.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant={trail.difficulty === 'Easy' ? 'default' : trail.difficulty === 'Moderate' ? 'secondary' : 'destructive'}>
                    {trail.difficulty}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {trail.name}
                  <div className="flex items-center text-sm text-muted-foreground">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {trail.sightings}
                  </div>
                </CardTitle>
                <CardDescription className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {trail.location}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center mb-3 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-1" />
                  {trail.duration}
                </div>
                <p className="text-sm leading-relaxed">{trail.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}