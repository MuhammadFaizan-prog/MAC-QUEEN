import { useEffect, useRef, useState } from 'react';
import { Application, SPEObject } from '@splinetool/runtime';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollingCar = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const carObjectRef = useRef<SPEObject | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const initialRotationRef = useRef<number>(0);
  const initialScaleRef = useRef<{ x: number; y: number; z: number }>({ x: 1, y: 1, z: 1 });

  // Base scale multiplier for the car (makes it ~60% of viewport)
  const BASE_SCALE = 1.35;

  // Load Spline
  useEffect(() => {
    if (!canvasRef.current || appRef.current) return;

    const canvas = canvasRef.current;
    const app = new Application(canvas);
    appRef.current = app;

    app.load('https://prod.spline.design/z-NuFgMchZHdZ-TZ/scene.splinecode')
      .then(() => {
        setIsLoaded(true);
        
        // Try to find the main car object
        const allObjects = app.getAllObjects();
        if (allObjects.length > 0) {
          const carObject = allObjects[0];
          carObjectRef.current = carObject;
          
          // Store initial Y rotation
          if (carObject.rotation) {
            initialRotationRef.current = carObject.rotation.y;
          }
          
          // Store initial scale and apply base scale
          if (carObject.scale) {
            initialScaleRef.current = {
              x: carObject.scale.x,
              y: carObject.scale.y,
              z: carObject.scale.z
            };
            // Apply base scale to make car larger
            carObject.scale.x = initialScaleRef.current.x * BASE_SCALE;
            carObject.scale.y = initialScaleRef.current.y * BASE_SCALE;
            carObject.scale.z = initialScaleRef.current.z * BASE_SCALE;
          }
        }
      });

    // Handle resize
    const handleResize = () => {
      if (appRef.current && canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        appRef.current.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    
    // Initial size
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (appRef.current) {
        appRef.current.dispose();
        appRef.current = null;
      }
    };
  }, []);

  // Hero section animation - car starts centered, moves left on scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isLoaded) return;

    // Start position: centered
    gsap.set(container, { 
      xPercent: 0,
      yPercent: 0,
    });

    const scaleProgress = { value: 0 };

    const ctx = gsap.context(() => {
      // Container movement animation
      gsap.to(container, {
        xPercent: -25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Subtle scale-up during hero scroll
      gsap.to(scaleProgress, {
        value: 1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: '#hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          onUpdate: () => {
            const car = carObjectRef.current;
            if (car && car.scale) {
              // Scale from BASE_SCALE to BASE_SCALE * 1.08 (8% increase)
              const scaleMultiplier = BASE_SCALE * (1 + 0.08 * scaleProgress.value);
              car.scale.x = initialScaleRef.current.x * scaleMultiplier;
              car.scale.y = initialScaleRef.current.y * scaleMultiplier;
              car.scale.z = initialScaleRef.current.z * scaleMultiplier;
            }
          },
        },
      });
    });

    return () => ctx.revert();
  }, [isLoaded]);

  // About section animation - rotate car to face camera
  useEffect(() => {
    if (!isLoaded) return;

    const rotationTween = { progress: 0 };

    const ctx = gsap.context(() => {
      gsap.to(rotationTween, {
        progress: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: '#showcase-section',
          start: 'top 80%',
          end: 'bottom 50%',
          scrub: 1.5,
          onUpdate: () => {
            const car = carObjectRef.current;
            
            if (car && car.rotation) {
              // Rotate 90 degrees (PI/2) on Y axis
              const targetRotation = Math.PI / 2;
              car.rotation.y = initialRotationRef.current + (targetRotation * rotationTween.progress);
            }
          },
        },
      });
    });

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-10 pointer-events-none will-change-transform overflow-hidden"
    >
      {/* Soft shadow beneath the car */}
      {isLoaded && (
        <div 
          className="absolute left-1/2 top-[60%] -translate-x-1/2 w-[50vw] h-[15vh] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 40%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />
      )}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <p className="text-muted-foreground text-sm">Loading 3D scene...</p>
          </div>
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        style={{ 
          width: '100vw', 
          height: '100vh',
          display: 'block',
        }}
      />
    </div>
  );
};

export default ScrollingCar;
