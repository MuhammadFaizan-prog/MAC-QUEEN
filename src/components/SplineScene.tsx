import { useEffect, useRef, useState } from 'react';
import { Application } from '@splinetool/runtime';

interface SplineSceneProps {
  className?: string;
  style?: React.CSSProperties;
}

const SplineScene = ({ className = '', style }: SplineSceneProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<Application | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || appRef.current) return;

    const app = new Application(canvasRef.current);
    appRef.current = app;

    app.load('https://prod.spline.design/z-NuFgMchZHdZ-TZ/scene.splinecode')
      .then(() => setIsLoaded(true));

    return () => {
      if (appRef.current) {
        appRef.current.dispose();
        appRef.current = null;
      }
    };
  }, []);

  return (
    <div className={`flex items-center justify-center ${className}`} style={style}>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full"
      />
    </div>
  );
};

export default SplineScene;
