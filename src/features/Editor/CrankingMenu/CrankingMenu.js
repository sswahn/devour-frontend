import React, { useState, useRef } from 'react';
import './CrankingMenu.css';

export default function CrankingMenu({ 
  startTime = 0, 
  endTime = 10, 
  currentTime = 0, 
  onSpeedChange 
}) {
  // Normalized vertical position (0 = top/4x speed, 100 = bottom/0.1x speed)
  const [crankY, setCrankY] = useState(50); 
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef(null);

  const width = 400;
  const height = 160;
  const midX = width / 2;

  // Convert vertical Y position (0-100) into a playback speed (0.1x to 4.0x)
  const calculateSpeed = (yPercent) => {
    if (yPercent <= 50) {
      // Top half: 1.0x to 4.0x
      const ratio = (50 - yPercent) / 50;
      return Number((1 + ratio * 3).toFixed(2));
    } else {
      // Bottom half: 0.1x to 1.0x
      const ratio = (100 - yPercent) / 50;
      return Number((0.1 + ratio * 0.9).toFixed(2));
    }
  };

  const currentSpeed = calculateSpeed(crankY);

  // Calculate playhead X position based on your existing video's currentTime
  const duration = Math.max(endTime - startTime, 0.1);
  const progress = Math.min(Math.max((currentTime - startTime) / duration, 0), 1);
  const playheadX = progress * width;

  // Handle dragging the speed node up and down
  const handlePointerMove = (e) => {
    if (!isDragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedY = Math.min(Math.max(rawY, 10), 90);
    
    setCrankY(clampedY);
    if (onSpeedChange) onSpeedChange(calculateSpeed(clampedY));
  };

  // SVG Cubic Bezier Path: Ramps smoothly from 1x (y=80) to crankY, then back to 1x
  const nodeY = (crankY / 100) * height;
  const baseY = height / 2; // 1.0x baseline
  const curvePath = `
    M 0 ${baseY} 
    C ${midX * 0.5} ${baseY}, ${midX * 0.5} ${nodeY}, ${midX} ${nodeY} 
    S ${width - midX * 0.5} ${baseY}, ${width} ${baseY}
  `;

  // Closed path for the gradient fill underneath the curve
  const areaPath = `${curvePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div 
      className="speed-viz-card"
      onPointerMove={handlePointerMove}
      onPointerUp={() => setIsDragging(false)}
      onPointerLeave={() => setIsDragging(false)}
    >
      <div className="viz-header">
        <span className="viz-title">SPEED RAMP CURVE</span>
        <span className={`viz-readout ${currentSpeed > 1 ? 'fast' : currentSpeed < 1 ? 'slow' : ''}`}>
          {currentSpeed}x {currentSpeed > 1 ? 'FAST' : currentSpeed < 1 ? 'SLOW' : 'NORMAL'}
        </span>
      </div>

      <div className="svg-wrapper">
        <svg 
          ref={svgRef} 
          viewBox={`0 0 ${width} ${height}`} 
          className="speed-svg"
        >
          <defs>
            {/* Gradient under the curve */}
            <linearGradient id="curveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Background Grid & 1.0x Baseline */}
          <line x1="0" y1={baseY} x2={width} y2={baseY} className="baseline-grid" />
          <text x="8" y="18" className="grid-label">4.0x</text>
          <text x="8" y={baseY - 6} className="grid-label">1.0x</text>
          <text x="8" y={height - 8} className="grid-label">0.1x</text>

          {/* Shaded Area & Glowing Speed Curve */}
          <path d={areaPath} fill="url(#curveFill)" />
          <path d={curvePath} className="glow-curve" />

          {/* Live Playhead Line */}
          <line 
            x1={playheadX} y1="0" 
            x2={playheadX} y2={height} 
            className="playhead-line" 
          />

          {/* Interactive Draggable Control Node */}
          <circle
            cx={midX}
            cy={nodeY}
            r="8"
            className="drag-node"
            onPointerDown={() => setIsDragging(true)}
          />
        </svg>
      </div>
    </div>
  );
}
