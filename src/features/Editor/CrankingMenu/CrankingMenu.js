import { useState, useRef, useEffect } from 'react';
import './SpeedCrankMenu.css';

function CrankingMenu({ videoSrc }) {
  const videoRef = useRef(null);
  
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(10);
  const [speed, setSpeed] = useState(1);

  const speedPresets = [0.25, 0.5, 1, 1.5, 2, 4];

  // Apply playback speed whenever the speed state changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed]);

  // Keep playback within the Start and End time bounds
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.currentTime >= endTime || video.currentTime < startTime) {
      video.currentTime = startTime;
    }
  };

  return (
    <div className="crank-container">
      <video
        ref={videoRef}
        src={videoSrc}
        controls
        onTimeUpdate={handleTimeUpdate}
        className="video-preview"
      />

      <div className="crank-menu">
        {/* Start & End Time Inputs */}
        <div className="control-group">
          <label>
            Start (sec)
            <input
              type="number"
              min="0"
              step="0.1"
              value={startTime}
              onChange={(e) => setStartTime(Number(e.target.value))}
            />
          </label>

          <label>
            End (sec)
            <input
              type="number"
              min="0"
              step="0.1"
              value={endTime}
              onChange={(e) => setEndTime(Number(e.target.value))}
            />
          </label>
        </div>

        {/* Speed Cranking Controls */}
        <div className="control-group">
          <div className="speed-header">
            <span>Speed Crank</span>
            <span className="speed-badge">{speed}x</span>
          </div>

          <input
            type="range"
            min="0.1"
            max="4"
            step="0.05"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="speed-slider"
          />

          <div className="preset-buttons">
            {speedPresets.map((preset) => (
              <button
                key={preset}
                type="button"
                className={speed === preset ? 'active' : ''}
                onClick={() => setSpeed(preset)}
              >
                {preset}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CrankingMenu
