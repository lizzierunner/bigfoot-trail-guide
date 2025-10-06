import { Card } from "./ui/card";

export function Wireframe() {
  return (
    <div className="bg-gray-50 min-h-screen p-4 font-mono text-sm">
      <div className="max-w-6xl mx-auto space-y-4">
        
        {/* Header Wireframe */}
        <div className="bg-white border-2 border-gray-400 p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 border border-gray-400"></div>
              <div className="bg-gray-300 h-4 w-32 border border-gray-400"></div>
            </div>
            <div className="hidden md:flex space-x-4">
              <div className="bg-gray-200 h-4 w-16 border border-gray-400"></div>
              <div className="bg-gray-200 h-4 w-16 border border-gray-400"></div>
              <div className="bg-gray-200 h-4 w-20 border border-gray-400"></div>
            </div>
            <div className="md:hidden w-6 h-6 bg-gray-300 border border-gray-400"></div>
          </div>
          <div className="text-xs text-gray-600 mt-2">HEADER COMPONENT</div>
        </div>

        {/* Hero Section Wireframe */}
        <div className="bg-gray-800 border-2 border-gray-400 p-8 text-white relative h-96">
          <div className="text-center space-y-4 relative z-10">
            <div className="bg-gray-600 h-12 w-80 mx-auto border border-gray-500"></div>
            <div className="bg-gray-600 h-6 w-96 mx-auto border border-gray-500"></div>
            <div className="bg-gray-600 h-6 w-72 mx-auto border border-gray-500"></div>
            <div className="flex justify-center space-x-4 mt-6">
              <div className="bg-white h-10 w-32 border border-gray-400"></div>
              <div className="bg-transparent border-2 border-white h-10 w-32"></div>
            </div>
          </div>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="w-4 h-4 bg-white border border-gray-300"></div>
          </div>
          <div className="absolute top-2 left-2 text-xs text-gray-300">HERO SECTION - Full Height with Background Image</div>
        </div>

        {/* Trails Section Wireframe */}
        <div className="bg-gray-100 border-2 border-gray-400 p-6">
          <div className="text-center mb-6">
            <div className="bg-gray-400 h-8 w-64 mx-auto mb-2 border border-gray-500"></div>
            <div className="bg-gray-300 h-4 w-96 mx-auto border border-gray-400"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-2 border-gray-400">
                <div className="h-32 bg-gray-300 border-b-2 border-gray-400 relative">
                  <div className="absolute top-2 right-2 bg-gray-500 h-4 w-16 border border-gray-600"></div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="bg-gray-400 h-4 w-32 border border-gray-500"></div>
                  <div className="bg-gray-300 h-3 w-24 border border-gray-400"></div>
                  <div className="bg-gray-300 h-3 w-20 border border-gray-400"></div>
                  <div className="bg-gray-200 h-3 w-full border border-gray-300"></div>
                  <div className="bg-gray-200 h-3 w-4/5 border border-gray-300"></div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-xs text-gray-600 mt-4">TRAILS SECTION - Card Grid Layout</div>
        </div>

        {/* Safety Section Wireframe */}
        <div className="bg-white border-2 border-gray-400 p-6">
          <div className="text-center mb-6">
            <div className="bg-gray-400 h-8 w-48 mx-auto mb-2 border border-gray-500"></div>
            <div className="bg-gray-300 h-4 w-80 mx-auto border border-gray-400"></div>
          </div>

          {/* Alert Box */}
          <div className="bg-orange-100 border-2 border-orange-400 p-4 mb-6">
            <div className="flex items-start space-x-2">
              <div className="w-4 h-4 bg-orange-400 border border-orange-500 mt-0.5"></div>
              <div className="space-y-1 flex-1">
                <div className="bg-orange-400 h-4 w-40 border border-orange-500"></div>
                <div className="bg-orange-300 h-3 w-full border border-orange-400"></div>
                <div className="bg-orange-300 h-3 w-3/4 border border-orange-400"></div>
              </div>
            </div>
          </div>

          {/* Safety Tips Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="border-2 border-gray-400 p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 bg-blue-200 border border-blue-400"></div>
                  <div className="bg-gray-400 h-4 w-24 border border-gray-500"></div>
                </div>
                <div className="space-y-1">
                  <div className="bg-gray-300 h-3 w-full border border-gray-400"></div>
                  <div className="bg-gray-300 h-3 w-4/5 border border-gray-400"></div>
                </div>
              </Card>
            ))}
          </div>

          {/* Protocol Section */}
          <Card className="border-2 border-gray-400 p-4">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-5 h-5 bg-green-300 border border-green-400"></div>
              <div className="bg-gray-400 h-4 w-48 border border-gray-500"></div>
            </div>
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center space-x-2">
                  <div className="w-1 h-1 bg-gray-400"></div>
                  <div className="bg-gray-300 h-3 w-64 border border-gray-400"></div>
                </div>
              ))}
            </div>
          </Card>
          
          <div className="text-xs text-gray-600 mt-4">SAFETY SECTION - Alert + Grid + Protocol</div>
        </div>

        {/* Sightings Section Wireframe */}
        <div className="bg-gray-100 border-2 border-gray-400 p-6">
          <div className="text-center mb-6">
            <div className="bg-gray-400 h-8 w-48 mx-auto mb-2 border border-gray-500"></div>
            <div className="bg-gray-300 h-4 w-80 mx-auto border border-gray-400"></div>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="border-2 border-gray-400 p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-200 border border-blue-400"></div>
                    <div className="space-y-1">
                      <div className="bg-gray-400 h-4 w-32 border border-gray-500"></div>
                      <div className="bg-gray-300 h-3 w-24 border border-gray-400"></div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div className="bg-green-200 h-5 w-20 border border-green-400"></div>
                    <div className="bg-gray-200 h-5 w-16 border border-gray-400"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="bg-gray-300 h-3 w-48 border border-gray-400"></div>
                  <div className="bg-gray-200 h-3 w-full border border-gray-300"></div>
                  <div className="bg-gray-200 h-3 w-5/6 border border-gray-300"></div>
                  <div className="bg-gray-200 h-3 w-2/3 border border-gray-300"></div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-6">
            <div className="bg-gray-300 h-3 w-64 mx-auto border border-gray-400"></div>
          </div>
          
          <div className="text-xs text-gray-600 mt-4">SIGHTINGS SECTION - Timeline Cards</div>
        </div>

        {/* Videos Section Wireframe */}
        <div className="bg-gray-800 border-2 border-gray-400 p-6 text-white">
          <div className="text-center mb-6">
            <div className="bg-gray-600 h-8 w-56 mx-auto mb-2 border border-gray-500"></div>
            <div className="bg-gray-500 h-4 w-80 mx-auto border border-gray-400"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="border-2 border-gray-600 bg-gray-700">
                <div className="h-32 bg-gray-600 border-b-2 border-gray-600 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 bg-red-600 rounded-full border border-red-500"></div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black h-4 w-12 border border-gray-500"></div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="bg-gray-500 h-4 w-full border border-gray-400"></div>
                  <div className="bg-gray-600 h-3 w-20 border border-gray-500"></div>
                  <div className="flex space-x-2">
                    <div className="bg-gray-600 h-3 w-12 border border-gray-500"></div>
                    <div className="bg-gray-600 h-3 w-12 border border-gray-500"></div>
                  </div>
                  <div className="bg-gray-500 h-3 w-full border border-gray-400"></div>
                  <div className="bg-gray-500 h-3 w-4/5 border border-gray-400"></div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-6">
            <div className="bg-gray-500 h-3 w-96 mx-auto border border-gray-400"></div>
          </div>
          
          <div className="text-xs text-gray-400 mt-4">VIDEOS SECTION - YouTube Grid Layout</div>
        </div>

        {/* Community Section Wireframe */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-gray-400 p-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
            {/* Content Side */}
            <div className="space-y-4">
              <div className="bg-gray-400 h-8 w-64 border border-gray-500"></div>
              <div className="space-y-2">
                <div className="bg-gray-300 h-4 w-full border border-gray-400"></div>
                <div className="bg-gray-300 h-4 w-5/6 border border-gray-400"></div>
                <div className="bg-gray-300 h-4 w-4/5 border border-gray-400"></div>
              </div>
              <div className="flex space-x-4">
                <div className="bg-green-600 h-10 w-32 border border-green-700"></div>
                <div className="bg-white border-2 border-gray-400 h-10 w-28"></div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center space-y-1">
                  <div className="bg-green-600 h-5 w-16 mx-auto border border-green-700"></div>
                  <div className="bg-gray-300 h-3 w-20 mx-auto border border-gray-400"></div>
                </div>
                <div className="text-center space-y-1">
                  <div className="bg-green-600 h-5 w-12 mx-auto border border-green-700"></div>
                  <div className="bg-gray-300 h-3 w-16 mx-auto border border-gray-400"></div>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative">
              <div className="h-64 bg-gradient-to-br from-amber-200 to-green-200 border-2 border-gray-400 rounded-lg flex items-center justify-center">
                <div className="text-gray-600 text-center">
                  <div className="text-4xl mb-2">🦍</div>
                  <div className="text-sm">BIGFOOT JOGGING IMAGE</div>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-white h-8 w-32 border border-gray-400 rounded"></div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="border-2 border-gray-400 p-4 text-center">
                <div className="w-8 h-8 bg-blue-200 border border-blue-400 rounded mx-auto mb-2"></div>
                <div className="bg-gray-400 h-4 w-20 mx-auto mb-2 border border-gray-500"></div>
                <div className="space-y-1">
                  <div className="bg-gray-300 h-3 w-full border border-gray-400"></div>
                  <div className="bg-gray-300 h-3 w-4/5 mx-auto border border-gray-400"></div>
                </div>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Card className="border-2 border-gray-400 p-6 max-w-2xl mx-auto">
              <div className="bg-gray-400 h-6 w-48 mx-auto mb-3 border border-gray-500"></div>
              <div className="space-y-2 mb-4">
                <div className="bg-gray-300 h-3 w-full border border-gray-400"></div>
                <div className="bg-gray-300 h-3 w-5/6 mx-auto border border-gray-400"></div>
              </div>
              <div className="flex justify-center space-x-3">
                <div className="bg-green-600 h-8 w-28 border border-green-700"></div>
                <div className="bg-white border-2 border-gray-400 h-8 w-32"></div>
              </div>
            </Card>
          </div>
          
          <div className="text-xs text-gray-600 mt-4">COMMUNITY SECTION - Hero + Features + CTA</div>
        </div>

        {/* Footer Wireframe */}
        <div className="bg-white border-2 border-gray-400 p-6">
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gray-300 border border-gray-400"></div>
                <div className="bg-gray-400 h-4 w-32 border border-gray-500"></div>
              </div>
              <div className="space-y-1">
                <div className="bg-gray-200 h-3 w-full border border-gray-300"></div>
                <div className="bg-gray-200 h-3 w-5/6 border border-gray-300"></div>
                <div className="bg-gray-200 h-3 w-4/5 border border-gray-300"></div>
              </div>
              <div className="flex space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-5 h-5 bg-gray-300 border border-gray-400"></div>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="bg-gray-400 h-4 w-20 border border-gray-500"></div>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-200 h-3 w-16 border border-gray-300"></div>
              ))}
            </div>
            
            <div className="space-y-2">
              <div className="bg-gray-400 h-4 w-20 border border-gray-500"></div>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-200 h-3 w-18 border border-gray-300"></div>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-gray-400 pt-4">
            <div className="flex justify-between items-center">
              <div className="bg-gray-300 h-3 w-48 border border-gray-400"></div>
              <div className="flex space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-gray-200 h-3 w-16 border border-gray-300"></div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="text-xs text-gray-600 mt-4">FOOTER COMPONENT - Multi-column Layout</div>
        </div>

        {/* Legend */}
        <div className="bg-white border-2 border-gray-400 p-4">
          <h3 className="font-bold mb-2">WIREFRAME LEGEND</h3>
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-gray-400 border border-gray-500"></div>
                <span>Primary Text/Headers</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-gray-300 border border-gray-400"></div>
                <span>Secondary Text/Content</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-gray-200 border border-gray-300"></div>
                <span>Body Text/Descriptions</span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-200 border border-blue-400"></div>
                <span>Icons/Interactive Elements</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-orange-200 border border-orange-400"></div>
                <span>Alert/Warning Components</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-600 border border-red-500"></div>
                <span>Video Play Buttons</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-600 border border-green-700"></div>
                <span>Community/Action Buttons</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-white border-2 border-gray-400"></div>
                <span>Secondary Buttons/CTAs</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}