
import React, { useEffect, useRef, ReactNode } from 'react';

interface TubesCursorProps {
  children?: ReactNode;
  onColorChange?: () => void;
}

export default function TubesCursor({ children, onColorChange }: TubesCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const randomColors = (count: number) => {
    return new Array(count)
      .fill(0)
      .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
  };

  useEffect(() => {
    let app: any = null;

    const init = async () => {
      try {
        const module = await import('https://esm.sh/threejs-components@0.0.19/build/cursors/tubes1.min.js');
        const TubesCursorInit = module.default;

        if (canvasRef.current) {
          app = TubesCursorInit(canvasRef.current, {
            tubes: {
              colors: ["#6366f1", "#a855f7", "#ec4899"],
              lights: {
                intensity: 200,
                colors: ["#818cf8", "#c084fc", "#fb7185", "#22d3ee"]
              }
            }
          });
          appRef.current = app;
        }
      } catch (err) {
        console.error("Failed to load TubesCursor module:", err);
      }
    };

    const timer = setTimeout(init, 150);

    const handleResize = () => {
      if (app && typeof app.resize === 'function') {
        app.resize();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (appRef.current && typeof appRef.current.dispose === 'function') {
        appRef.current.dispose();
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    if (appRef.current) {
      const newTubeColors = randomColors(3);
      const newLightColors = randomColors(4);

      appRef.current.tubes.setColors(newTubeColors);
      appRef.current.tubes.setLightsColors(newLightColors);
      if (onColorChange) onColorChange();
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className="fixed inset-0 w-screen h-screen bg-black overflow-hidden cursor-pointer z-[100]"
    >
      <canvas ref={canvasRef} className="fixed inset-0 z-0 touch-none" />
      <div className="relative h-full flex flex-col items-center justify-center z-10 pointer-events-none">
        {children}
      </div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/20 text-[9px] uppercase font-black tracking-[0.5em] pointer-events-none animate-pulse">
        Tap space to shift aura
      </div>
    </div>
  );
}
