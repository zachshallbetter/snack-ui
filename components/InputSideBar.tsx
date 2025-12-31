import React, { useMemo } from 'react';
import { MorphState } from '../hooks/useVerticalMorph';

interface InputSideBarProps {
  state: MorphState;
  color?: string;
  mode?: 'default' | 'select' | 'scroll';
  scrollPos?: { top: number; height: number };
  isOpen?: boolean; // New prop to control rotation for selects
  onInteract?: (e: React.MouseEvent) => void;
}

const STATUS_COLORS = {
  idle: 'var(--rail-idle)',
  focus: 'var(--rail-focus)',
  hover: 'var(--rail-hover)',
  active: 'var(--rail-active)',
  error: 'var(--status-error)',
  success: 'var(--status-success)',
  loading: 'var(--status-loading)',
} as const;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
}

export const InputSideBar: React.FC<InputSideBarProps> = ({
  state,
  color,
  mode = 'default',
  scrollPos,
  isOpen = false,
  onInteract,
}) => {
  const reducedMotion = useMemo(prefersReducedMotion, []);

  const config = useMemo(() => {
    const baseColor = color || 'var(--primary)';
    const strokeWidth = 4;

    switch (state) {
      case 'focus':
        return { heightPercent: 70, strokeWidth, color: baseColor, opacity: 1 };
      case 'active':
        return { heightPercent: 80, strokeWidth, color: baseColor, opacity: 1 };
      case 'hover':
        return { heightPercent: 50, strokeWidth, color: baseColor, opacity: 0.7 };
      case 'error':
        return { heightPercent: 80, strokeWidth, color: STATUS_COLORS.error, opacity: 1 };
      case 'success':
        return { heightPercent: 60, strokeWidth, color: STATUS_COLORS.success, opacity: 1 };
      case 'loading':
        // Rail becomes transparent/hidden to let the cookie spin without collision
        return { heightPercent: 0, strokeWidth: 0, color: 'transparent', opacity: 0 };
      case 'idle':
      default:
        // For select mode, we want a visible chevron even in idle state, so we boost opacity slightly
        const idleOpacity = mode === 'select' ? 0.8 : 0.55;
        return { heightPercent: 30, strokeWidth, color: STATUS_COLORS.idle, opacity: idleOpacity };
    }
  }, [state, color, mode]);

  let pathData = '';
  let hitPathData = '';

  if (mode === 'select') {
    // Caret shape for select menus (V shape) centered at 10,50
    pathData = 'M6 48 L10 52 L14 48';
  } else if (mode === 'scroll' && scrollPos) {
    const { top, height } = scrollPos;
    const trackPadding = 10;
    const availableHeight = 100 - trackPadding * 2;
    const barTop = trackPadding + (top / 100) * availableHeight;
    const barHeight = (height / 100) * availableHeight;
    const finalHeight = Math.max(barHeight, 8);
    const maxTop = 100 - trackPadding - finalHeight;
    const finalTop = Math.min(barTop, maxTop);

    pathData = `M10 ${finalTop} L10 ${finalTop + finalHeight}`;
    hitPathData = `M10 0 L10 100`;
  } else if (config.heightPercent > 0) {
    const y1 = 50 - config.heightPercent / 2;
    const y2 = 50 + config.heightPercent / 2;
    pathData = `M10 ${y1} L10 ${y2}`;
  }

  // Cookie shape for loading state
  const cookiePath = 'M10 43C6.13 43 3 46.13 3 50s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm-3.5 4.5c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm5.5 1c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1zm-2.5 4c.55 0 1-.45 1-1s-.45-1-1-1-1 .45-1 1 .45 1 1 1z';

  const isInteractive = mode === 'scroll' && !!onInteract;

  // Rotation logic for select chevron
  const rotation = mode === 'select' && isOpen ? 180 : 0;

  return (
    <div
      data-component="input-sidebar"
      className={[
        'absolute right-1 top-1 bottom-1 w-5 flex items-center justify-center overflow-hidden rounded-full',
        isInteractive ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none',
      ].join(' ')}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 20 100"
        preserveAspectRatio="none"
        onMouseDown={onInteract}
        style={{
            // Apply rotation to the whole SVG content for the chevron flip
            // We use a CSS transition for the flip effect
            transform: `rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
      >
        {mode === 'scroll' && (
          <path d={hitPathData} stroke="transparent" strokeWidth="20" fill="none" />
        )}

        <path
          d={pathData}
          stroke={config.color}
          strokeWidth={config.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={{
            opacity: config.opacity,
            transitionProperty: 'opacity, stroke, stroke-width, d',
            transitionDuration: '500ms',
            transitionTimingFunction: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          }}
        />

        {/* Loading overlay - Cookie spinner */}
        <g
          style={{
            opacity: state === 'loading' ? 1 : 0,
            transform: state === 'loading' ? 'scale(1)' : 'scale(0.85)',
            transformOrigin: '10px 50px',
            transition: 'opacity 250ms ease, transform 250ms ease',
          }}
        >
          <path d={cookiePath} fill={STATUS_COLORS.loading}>
            {!reducedMotion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 10 50"
                to="360 10 50"
                dur="1.5s"
                repeatCount="indefinite"
              />
            )}
          </path>
        </g>
      </svg>
    </div>
  );
};
