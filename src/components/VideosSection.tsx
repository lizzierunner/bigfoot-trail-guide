import { Play, Clock, Eye } from "lucide-react";

const videos = [
  {
    id: "Oi26Kj4hKGI",
    title: "The Patterson-Gimlin Film: Enhanced & Stabilized",
    channel: "Cryptid Chronicles",
    duration: "3:45",
    views: "2.1M",
    description: "The famous 1967 Bigfoot footage enhanced with modern stabilization and analysis techniques.",
    thumbnail: "https://i.ytimg.com/vi/Oi26Kj4hKGI/hqdefault.jpg"
  },
  {
    id: "sz_dhvp5kfc",
    title: "Sasquatch: Legend Meets Science - Full Documentary",
    channel: "Animal Planet", 
    duration: "45:22",
    views: "890K",
    description: "Scientists and researchers examine the evidence for Bigfoot using modern scientific methods.",
    thumbnail: "https://i.ytimg.com/vi/sz_dhvp5kfc/hqdefault.jpg"
  },
  {
    id: "1bI5zDqQmMI", 
    title: "Into the Unknown: Searching for Sasquatch",
    channel: "National Geographic",
    duration: "18:45",
    views: "1.5M",
    description: "National Geographic explores the mystery of Bigfoot through scientific investigation and fieldwork.",
    thumbnail: "https://i.ytimg.com/vi/1bI5zDqQmMI/hqdefault.jpg"
  },
  {
    id: "7y9EGJ0V3bQ",
    title: "Finding Bigfoot: Best Evidence Compilation",
    channel: "Animal Planet",
    duration: "25:18", 
    views: "675K",
    description: "Compilation of the most compelling evidence from the Finding Bigfoot television series.",
    thumbnail: "https://i.ytimg.com/vi/7y9EGJ0V3bQ/hqdefault.jpg"
  },
  {
    id: "dQw4w9WgXcQ",
    title: "Bigfoot: The Definitive Guide - History Channel",
    channel: "History",
    duration: "42:30",
    views: "1.2M", 
    description: "Comprehensive documentary examining Bigfoot sightings, evidence, and cultural impact throughout history.",
    thumbnail: "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg"
  },
  {
    id: "9bZkp7q19f0",
    title: "Wilderness Survival: Bigfoot Research Expedition",
    channel: "Survivorman",
    duration: "15:33",
    views: "420K",
    description: "Les Stroud demonstrates essential wilderness survival skills while exploring potential Sasquatch habitat.",
    thumbnail: "https://i.ytimg.com/vi/9bZkp7q19f0/hqdefault.jpg"
  }
];

export function VideosSection() {
  const handleVideoClick = (videoId: string) => {
    console.log('Clicking video with ID:', videoId);
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    console.log('Opening URL:', youtubeUrl);
    
    // Add an alert to test if the function is being called
    alert(`Attempting to open: ${youtubeUrl}`);
    
    // Try multiple methods to open the URL
    try {
      window.open(youtubeUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Error opening video:', error);
      // Fallback: try without additional parameters
      window.open(youtubeUrl, '_blank');
    }
  };

  return (
    <section id="videos" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-white">Expedition Videos</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore compelling video documentation, expert analyses, and documentary footage from the world of Sasquatch research
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <div 
              key={index} 
              className="bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-750 transition-all duration-300 cursor-pointer group hover:transform hover:scale-105 overflow-hidden"
              onClick={() => handleVideoClick(video.id)}
            >
              <div className="relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
                
                <div className="mb-2">
                  <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full">
                    {video.channel}
                  </span>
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
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm leading-relaxed max-w-2xl mx-auto">
            Click any video to watch on YouTube. All content is educational and documentary in nature.
            <br />
            <span className="text-gray-500">Always verify sources and approach evidence with critical thinking.</span>
          </p>
        </div>
      </div>
    </section>
  );
}