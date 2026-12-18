import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from '../motion/MotionPrimitives';

interface PhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  hoverZoom?: boolean;
  priority?: boolean;
  overlayGradient?: boolean;
}

/**
 * Optimized editorial photography container with loading skeleton,
 * graceful error fallback, object-cover framing, and optional hover zoom.
 */
export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  hoverZoom = true,
  priority = false,
  overlayGradient = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`relative overflow-hidden bg-[#E9EEF8] ${aspectClassName} ${className}`}
    >
      {!loaded && !errored && (
        <div className="skeleton-shimmer absolute inset-0" aria-hidden="true" />
      )}

      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#DCE7FF]/55 px-6 text-center">
          <div className="h-8 w-8 rounded-full border-2 border-[#315EF5]/30 bg-white/80" />
          <p className="mt-2.5 text-xs font-medium text-[#172554]/80">{alt}</p>
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          whileHover={hoverZoom && !prefersReduced ? { scale: 1.045 } : undefined}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {overlayGradient && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101827]/80 via-[#101827]/25 to-transparent"
        />
      )}
    </div>
  );
};
