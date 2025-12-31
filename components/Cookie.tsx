import React, { useState, useRef, useEffect, forwardRef, useImperativeHandle, useCallback } from 'react';
import { useYumYum } from '../hooks/useYumYum';
import { Crumb } from '../types';

// --- Integrated Crumbs Component ---
interface CrumbsProps {
  gravity?: number;
  drag?: number;
}

export interface CrumbsHandle {
    add: (newCrumbs: Crumb[]) => void;
    clear: () => void;
}

const Crumbs = forwardRef<CrumbsHandle, CrumbsProps>(({ gravity = 0.2, drag = 0.96 }, ref) => {
    const [crumbs, setCrumbs] = useState<Crumb[]>([]);
    const crumbsRef = useRef<Crumb[]>([]);
    const requestRef = useRef<number | undefined>(undefined);
    const previousTimeRef = useRef<number | undefined>(undefined);

    useImperativeHandle(ref, () => ({
        add: (newCrumbs: Crumb[]) => {
            crumbsRef.current = [...crumbsRef.current, ...newCrumbs];
            // Trigger a render if it was empty to ensure animation starts if needed, 
            // though the animation loop drives the visual updates usually.
            // We mainly rely on the ref for the loop.
            if (crumbsRef.current.length === newCrumbs.length) {
                // Kickstart if it was effectively stopped?
                // The loop runs always if mounted currently.
            }
        },
        clear: () => {
            crumbsRef.current = [];
            setCrumbs([]);
        }
    }));

    const animate = (time: number) => {
        if (previousTimeRef.current !== undefined) {
            const currentCrumbs = crumbsRef.current;
            if (currentCrumbs.length > 0) {
                const nextCrumbs = currentCrumbs.map(crumb => {
                    const newVx = crumb.vx * drag;
                    const newVy = (crumb.vy + gravity) * drag;
                    return {
                        ...crumb,
                        x: crumb.x + newVx,
                        y: crumb.y + newVy,
                        vx: newVx,
                        vy: newVy,
                        rotation: crumb.rotation + crumb.rotationSpeed * drag,
                        life: crumb.life - 0.015
                    };
                }).filter(c => c.life > 0); 
                
                crumbsRef.current = nextCrumbs;
                // Only update React state if there are changes to render
                setCrumbs(nextCrumbs);
            } else if (crumbs.length > 0) {
                 setCrumbs([]);
            }
        }
        previousTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [gravity, drag]); // We want to reset loop if physics change, but keep crumbs? Actually crumbsRef persists.

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 479.3 481.2" preserveAspectRatio="xMidYMid meet">
                {crumbs.map(crumb => {
                    const opacity = Math.min(1, crumb.life);
                    if (crumb.shape === 'triangle') {
                        const s = crumb.size;
                        const h = s * (Math.sqrt(3)/2);
                        return (
                            <path 
                                key={crumb.id}
                                d={`M0,-${h/2} L${s/2},${h/2} L-${s/2},${h/2} Z`}
                                fill={crumb.color}
                                transform={`translate(${crumb.x}, ${crumb.y}) rotate(${crumb.rotation})`}
                                style={{ opacity }}
                            />
                        );
                    } else if (crumb.shape === 'circle') {
                        return (
                            <circle
                                key={crumb.id}
                                cx={0} cy={0} r={crumb.size / 2}
                                fill={crumb.color}
                                transform={`translate(${crumb.x}, ${crumb.y})`}
                                style={{ opacity }}
                            />
                        );
                    } else {
                        return (
                            <rect
                                key={crumb.id}
                                x={-crumb.size/2} y={-crumb.size/2}
                                width={crumb.size}
                                height={crumb.size * (0.6 + Math.random() * 0.8)}
                                fill={crumb.color}
                                rx={crumb.size * 0.2}
                                transform={`translate(${crumb.x}, ${crumb.y}) rotate(${crumb.rotation})`}
                                style={{ opacity }}
                            />
                        );
                    }
                })}
            </svg>
        </div>
    );
});
Crumbs.displayName = 'Crumbs';


// --- Main Cookie Component ---
interface CookieProps {
  svgPath: string;
  viewBox: string;
  colors: {
    base: string;
    shadow: string;
    highlight: string; 
    crumbs: string[];
  };
  config: {
    cx: number;
    cy: number;
    maxR: number;
    biteSizeScale?: number;
    gravity?: number;
    drag?: number;
    showDebug?: boolean;
    showNextBitePreview?: boolean;
    showStructurePreview?: boolean;
    showOnionSkin?: boolean;
    resetDuration?: number;
    animateExit?: boolean;
    animateEnter?: boolean;
    [key: string]: any;
  };
  children?: React.ReactNode; 
}

const Cookie: React.FC<CookieProps> = ({ svgPath, viewBox, colors, config, children }) => {
  const crumbsHandleRef = useRef<CrumbsHandle>(null);
  
  const handleAddCrumbs = useCallback((newCrumbs: Crumb[]) => {
      crumbsHandleRef.current?.add(newCrumbs);
  }, []);

  const { bites, isResetting, scale, triggerBite, isFinished, nextBite, structure } = useYumYum(
      config, 
      svgPath, 
      viewBox, 
      colors.crumbs,
      handleAddCrumbs
  );
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isEntering, setIsEntering] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const wasResetting = useRef(isResetting);

  // Key ensures component remounts fully if path changes, resetting internal hook state cleanly
  const itemKey = svgPath.substring(0, 15); 

  useEffect(() => {
      if (wasResetting.current && !isResetting) {
          setIsEntering(true);
          const timer = setTimeout(() => setIsEntering(false), 500); 
          // Also clear crumbs on reset
          crumbsHandleRef.current?.clear();
          return () => clearTimeout(timer);
      }
      wasResetting.current = isResetting;
  }, [isResetting]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!config.showDebug) return;
    if (!svgRef.current) return;
    const pt = svgRef.current.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svgRef.current.getScreenCTM()?.inverse());
    setMousePos({ x: svgP.x, y: svgP.y });
  };

  const handleManualBite = (e: React.MouseEvent) => {
      if (!svgRef.current) return;
      const pt = svgRef.current.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgP = pt.matrixTransform(svgRef.current.getScreenCTM()?.inverse());
      triggerBite({ x: svgP.x, y: svgP.y });
  };

  const resetDur = config.resetDuration || 800;
  const shouldShrink = config.animateExit ?? true;
  const shouldGrow = config.animateEnter ?? true;

  let duration = 150; 
  let transformScale = scale; 
  let opacity = 1;
  let timingFunction = "cubic-bezier(0.25, 0.46, 0.45, 0.94)"; 

  if (isResetting) {
      duration = resetDur * 0.8;
      transformScale = shouldShrink ? 0.05 : 1;
      opacity = 0;
      timingFunction = "ease-in-out";
  } else if (isEntering) {
      duration = shouldGrow ? 500 : 0;
      transformScale = 1; 
      opacity = 1;
      timingFunction = "ease-out";
  }

  const transitionStyle = {
    transition: `transform ${duration}ms ${timingFunction}, opacity ${isResetting ? resetDur * 0.5 : 300}ms ease`,
    transform: `scale(${transformScale})`,
    opacity
  };

  const estimatedBiteR = (50 * (config.maxR / 240)) * (config.biteSizeScale || 1);

  return (
    <div 
      data-component="cookie"
      className="relative w-full h-full cursor-none select-none touch-manipulation group" 
      onClick={handleManualBite}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <svg
        ref={svgRef}
        key={itemKey}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        className="w-full h-full drop-shadow-2xl"
        style={transitionStyle}
        onMouseMove={handleMouseMove}
      >
        <defs>
            <path id="yumBody" d={svgPath} />
            <mask id="yumMask">
                <rect x="-3000" y="-3000" width="10000" height="10000" fill="white" />
                {bites.map((bite) => (
                    <path
                        key={bite.id}
                        d={bite.path}
                        fill="black"
                        transform={`translate(${bite.x}, ${bite.y}) rotate(${bite.rotation}) scale(${bite.scale})`}
                    />
                ))}
            </mask>
            <marker id="arrowHead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="var(--cyan)" />
            </marker>
        </defs>

        {config.showOnionSkin && !isResetting && !isEntering && (
             <path 
                d={svgPath} 
                fill={colors.base} 
                fillOpacity="0.1" 
                stroke={colors.base} 
                strokeWidth="2" 
                strokeDasharray="6,6"
                className="pointer-events-none"
             />
        )}

        <g mask="url(#yumMask)" className={`transition-opacity duration-300 ${isFinished ? 'opacity-0' : 'opacity-100'}`}>
            <use href="#yumBody" fill={colors.base} />
            {children}
        </g>
        
        {config.showStructurePreview && !isFinished && !isResetting && (
            <g className="pointer-events-none">
                {structure.perimeter.map((pt, i) => (
                    <circle key={`p-${i}`} cx={pt.x} cy={pt.y} r={2} fill="#06B6D4" opacity={0.6} />
                ))}
                {structure.tips?.map((pt, i) => (
                    <circle key={`t-${i}`} cx={pt.x} cy={pt.y} r={4} fill="#D946EF" opacity={0.9} />
                ))}
                {structure.islands.map((pt, i) => (
                    <circle key={`i-${i}`} cx={pt.x} cy={pt.y} r={3} fill="#EF4444" opacity={0.8} />
                ))}
            </g>
        )}

        {nextBite && !isFinished && !isResetting && config.showNextBitePreview && (
             <g 
                transform={`translate(${nextBite.x}, ${nextBite.y}) rotate(${nextBite.rotation})`} 
                className="opacity-60 pointer-events-none transition-transform duration-300"
             >
                <path 
                    d={nextBite.path} 
                    fill="none" 
                    stroke="var(--cyan)" 
                    strokeWidth="3" 
                    strokeDasharray="6,4"
                    strokeLinecap="round"
                />
                <line 
                    x1="0" y1="20" 
                    x2="0" y2="-15" 
                    stroke="var(--cyan)" 
                    strokeWidth="3" 
                    markerEnd="url(#arrowHead)" 
                />
             </g>
        )}

        {!isFinished && isHovering && config.showDebug && (
           <circle 
             cx={mousePos.x} 
             cy={mousePos.y} 
             r={estimatedBiteR} 
             fill="none" 
             stroke="white" 
             strokeWidth="2" 
             strokeDasharray="5,5"
             className="opacity-40 group-hover:opacity-80 transition-opacity duration-200"
             style={{ pointerEvents: 'none' }}
           />
        )}
      </svg>

      <div className="absolute inset-0 w-full h-full pointer-events-none">
         <Crumbs 
            ref={crumbsHandleRef}
            gravity={config.gravity} 
            drag={config.drag} 
         />
      </div>
    </div>
  );
};

export default Cookie;