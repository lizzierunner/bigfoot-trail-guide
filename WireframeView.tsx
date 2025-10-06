import { Wireframe } from "./components/Wireframe";
import { Button } from "./components/ui/button";
import { useState } from "react";

export default function WireframeView() {
  const [showWireframe, setShowWireframe] = useState(true);

  if (!showWireframe) {
    // This would show the actual app - importing here to avoid circular dependencies
    const { default: App } = require('./App');
    return (
      <div>
        <div className="fixed top-4 right-4 z-50">
          <Button onClick={() => setShowWireframe(true)} variant="outline">
            Show Wireframe
          </Button>
        </div>
        <App />
      </div>
    );
  }

  return (
    <div>
      <div className="fixed top-4 right-4 z-50">
        <Button onClick={() => setShowWireframe(false)} variant="outline">
          Show Live Site
        </Button>
      </div>
      <Wireframe />
    </div>
  );
}