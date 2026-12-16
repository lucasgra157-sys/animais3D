import { useEffect, useRef } from 'react';
import { drawWobbleCat } from '../engine/canvasRenderer';
import { WobbleCatConfig } from '../types/studio';

interface CatMiniCanvasProps {
  cat: WobbleCatConfig;
  size?: number;
  headAngle?: number;
}

export function CatMiniCanvas({ cat, size = 84, headAngle = 0 }: CatMiniCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = (size * dpr) / 245;
    drawWobbleCat(ctx, cat, (size * dpr) / 2, size * dpr * 0.92, scale, {
      xOffset: 0,
      yOffset: 0,
      headAngleDeg: headAngle,
      tailAngleDeg: -headAngle * 1.4,
      scaleX: 1,
      scaleY: 1,
      bodyRotationRad: 0,
      headDropY: 0,
      opacity: 1,
      blink: false,
    });
  }, [cat, size, headAngle]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className="block shrink-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
