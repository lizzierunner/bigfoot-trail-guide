import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { AlertTriangle, Shield, Radio, Flashlight, Cross, Map } from "lucide-react";

const safetyTips = [
  {
    icon: Radio,
    title: "Communication",
    description: "Carry a satellite communicator or emergency beacon. Cell service is often unavailable in remote areas."
  },
  {
    icon: Cross,
    title: "First Aid Kit",
    description: "Pack a comprehensive first aid kit and know how to use it. Include emergency medications."
  },
  {
    icon: Map,
    title: "Navigation",
    description: "Bring physical maps and compass as backup to GPS devices. Mark your route and planned return time."
  },
  {
    icon: Flashlight,
    title: "Lighting",
    description: "Pack multiple light sources including headlamps, flashlights, and emergency glow sticks."
  }
];

export function SafetySection() {
  return (
    <section id="safety" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">Safety Guidelines</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Wilderness exploration requires proper preparation. Follow these essential safety guidelines when venturing into remote areas.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Alert className="mb-8 border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertTitle className="text-orange-800">Important Safety Notice</AlertTitle>
            <AlertDescription className="text-orange-700">
              Always inform someone of your hiking plans, expected return time, and emergency contacts. 
              Consider hiring a local guide familiar with the terrain for multi-day expeditions.
            </AlertDescription>
          </Alert>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {safetyTips.map((tip, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <tip.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span>{tip.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {tip.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Wildlife Encounter Protocol</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="mb-2">If you encounter unusual wildlife behavior:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                  <li>• Remain calm and do not make sudden movements</li>
                  <li>• Do not attempt to follow or approach</li>
                  <li>• Document the encounter (photos/video from a safe distance)</li>
                  <li>• Report sightings to local park authorities</li>
                  <li>• Leave the area slowly and deliberately</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}