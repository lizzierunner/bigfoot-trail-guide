import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Play, Clock, Eye } from "lucide-react";

const videos = [
  {
    id: "aFCAFrCHbX8",
    title: "Olympic Peninsula Expedition - Day 3",
    channel: "Bigfoot Research Team",
    duration: "12:45",
    views: "45K",
    description: "Deep forest exploration reveals mysterious tree breaks and unusual footprints in remote wilderness area.",
    thumbnail: "https://img.youtube.com/vi/aFCAFrCHbX8/maxresdefault.jpg"
  },
  {
    id: "sz_dhvp5kfc",
    title: "Audio Analysis: Mount Hood Recordings",
    channel: "Sasquatch Chronicles", 
    duration: "8:32",
    views: "28K",
    description: "Expert acoustic analysis of unusual vocalizations captured during overnight research expedition.",
    thumbnail: "https://img.youtube.com/vi/sz_dhvp5kfc/maxresdefault.jpg"
  },
  {
    id: "OJYDYB6u_j4",
    title: "Wilderness Safety Training",
    channel: "National Geographic",
    duration: "15:20", 
    views: "67K",
    description: "Essential safety protocols for researchers venturing into remote Sasquatch habitat areas.",
    thumbnail: "https://img.youtube.com/vi/OJYDYB6u_j4/maxresdefault.jpg"
  },
  {
    id: "1bI5zDqQmMI",
    title: "Footprint Cast Analysis",
    channel: "Finding Bigfoot",
    duration: "22:15",
    views: "91K", 
    description: "Detailed examination of plaster casts from recent discoveries in the Great Smoky Mountains.",
    thumbnail: "https://img.youtube.com/vi/1bI5zDqQmMI/maxresdefault.jpg"
  },
  {
    id: "Oi26Kj4hKGI",
    title: "Cherokee Forest Night Investigation",
    channel: "Expedition Bigfoot",
    duration: "18:44",
    views: "38K", 
    description: "Thermal imaging and night vision footage from Tennessee expedition reveals interesting anomalies.",
    thumbnail: "https://img.youtube.com/vi/Oi26Kj4hKGI/maxresdefault.jpg"
  },
  {
    id: "7y9EGJ0V3bQ",
    title: "Equipment Guide for Researchers", 
    channel: "Survivorman",
    duration: "9:56",
    views: "52K",
    description: "Comprehensive overview of essential gear for Sasquatch research expeditions and documentation.",
    thumbnail: "https://img.youtube.com/vi/7y9EGJ0V3bQ/maxresdefault.jpg"
  }
];

// Additional resources and links for enhanced user experience
const additionalResources = {
  organizations: [
    {
      name: "Bigfoot Field Researchers Organization (BFRO)",
      url: "https://www.bfro.net/",
      description: "The only scientific research organization exploring the bigfoot/sasquatch mystery."
    },
    {
      name: "Olympic Project", 
      url: "https://www.olympicproject.com/",
      description: "Dedicated to documenting the existence of sasquatch through science and education."
    },
    {
      name: "North America Bigfoot Search",
      url: "https://nabigfootsearch.com/",
      description: "Applying scientific methods to investigate sasquatch phenomena."
    }
  ],
  documentaries: [
    {
      title: "Finding Bigfoot", 
      platform: "Animal Planet",
      url: "https://www.animalplanet.com/tv-shows/finding-bigfoot/",
      description: "Field investigations into bigfoot sightings across North America."
    },
    {
      title: "Expedition Bigfoot",
      platform: "Travel Channel", 
      url: "https://www.travelchannel.com/shows/expedition-bigfoot",
      description: "Using cutting-edge technology to search for sasquatch evidence."
    }
  ]
};

export function VideosSection() {
  const handleVideoClick = (videoId: string) => {
    // Open YouTube video in new tab
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  const handleResourceClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <section id="videos" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-white">Expedition Videos</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Exclusive footage from recent expeditions, expert analysis, and educational content about Sasquatch research.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <Card 
              key={index} 
              className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-300 cursor-pointer group hover:transform hover:scale-105"
              onClick={() => handleVideoClick(video.id)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-48 object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-lg">
                  <div className="bg-red-600 rounded-full p-3 transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="h-6 w-6 text-white fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white px-2 py-1 rounded text-sm font-medium">
                  {video.duration}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-white mb-2 line-clamp-2 group-hover:text-red-400 transition-colors duration-300 font-semibold">
                  {video.title}
                </h3>
                
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-gray-700 text-gray-300 text-xs hover:bg-gray-600 transition-colors">
                    {video.channel}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    <span>{video.views} views</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{video.duration}</span>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
                  {video.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Resources Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl mb-4 text-white">Additional Resources</h3>
            <p className="text-gray-400">
              Explore reputable organizations and documentaries for deeper research
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h4 className="text-white text-lg mb-4 font-semibold">Research Organizations</h4>
              <div className="space-y-3">
                {additionalResources.organizations.map((org, index) => (
                  <div key={index} className="border-b border-gray-700 pb-3 last:border-b-0">
                    <button
                      onClick={() => handleResourceClick(org.url)}
                      className="text-red-400 hover:text-red-300 transition-colors font-medium text-left"
                    >
                      {org.name}
                    </button>
                    <p className="text-gray-400 text-sm mt-1">{org.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h4 className="text-white text-lg mb-4 font-semibold">TV Documentaries</h4>
              <div className="space-y-3">
                {additionalResources.documentaries.map((doc, index) => (
                  <div key={index} className="border-b border-gray-700 pb-3 last:border-b-0">
                    <button
                      onClick={() => handleResourceClick(doc.url)}
                      className="text-red-400 hover:text-red-300 transition-colors font-medium text-left"
                    >
                      {doc.title}
                    </button>
                    <p className="text-gray-300 text-sm mt-1">
                      <span className="text-red-500">{doc.platform}</span> - {doc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm leading-relaxed max-w-2xl mx-auto">
            Subscribe to our channel for weekly expedition updates and research findings. 
            <br />
            <span className="text-gray-500">Always verify sources and approach evidence with critical thinking.</span>
          </p>
        </div>
      </div>
    </section>
  );
}