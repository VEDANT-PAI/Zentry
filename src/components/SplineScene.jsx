import React, { useEffect, useRef, useState } from "react";
import { Application } from "@splinetool/runtime";

const SplineScene = ({ scene, className = "", onLoaded, fallback = null }) => {
  const canvasRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let app = null;
    let isMounted = true;

    const init = async () => {
      if (!canvasRef.current || !scene) return;
      try {
        app = new Application(canvasRef.current);
        await app.load(scene);
        if (isMounted) {
          setLoading(false);
          if (onLoaded) onLoaded(app);
        }
      } catch (err) {
        console.warn("Spline loading error, falling back:", err);
        if (isMounted) {
          setHasError(true);
          setLoading(false);
        }
      }
    };

    init();

    return () => {
      isMounted = false;
      try {
        if (app && typeof app.dispose === "function") {
          app.dispose();
        }
      } catch (e) {
        // ignore dispose error
      }
    };
  }, [scene, onLoaded]);

  if (hasError && fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className={`relative ${className}`}>
      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-none transition-opacity duration-500">
          <div className="flex items-center gap-2 text-xs font-general uppercase tracking-widest text-violet-300">
            <span className="size-2 rounded-full bg-violet-400 animate-ping" />
            Initializing 3D Space...
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className={`size-full transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
};

export default SplineScene;
