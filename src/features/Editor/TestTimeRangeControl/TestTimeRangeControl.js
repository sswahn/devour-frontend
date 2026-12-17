import React, { useState, useMemo } from "react";
import "./TestTimeRangeControl.css";

function formatTime(seconds) {
  const clamped = Math.max(0, seconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  const minsStr = String(mins).padStart(2, "0");
  const secsStr = secs.toFixed(2).padStart(5, "0"); // e.g. "04.20"
  return `${minsStr}:${secsStr}`;
}

function parseTime(str) {
  // Supports "MM:SS.ms" or raw seconds like "4.2"
  const trimmed = str.trim();
  if (!trimmed.includes(":")) {
    const num = parseFloat(trimmed);
    return Number.isNaN(num) ? null : num;
  }
  const [mPart, sPart] = trimmed.split(":");
  const mins = parseInt(mPart, 10);
  const secs = parseFloat(sPart);
  if (Number.isNaN(mins) || Number.isNaN(secs)) return null;
  return mins * 60 + secs;
}

export default function TestTimeRangeControl({
  min = 0,
  max = 15,
  step = 0.05,
  initialStart = 4.2,
  initialEnd = 6.6,
  onChange,
}) {
  const [start, setStart] = useState(initialStart);
  const [end, setEnd] = useState(initialEnd);
  const [isLocked, setIsLocked] = useState(true);
  const [lockedDuration, setLockedDuration] = useState(
    Number((initialEnd - initialStart).toFixed(2))
  );

  // Local text states so typing in inputs feels natural
  const [startText, setStartText] = useState(formatTime(initialStart));
  const [endText, setEndText] = useState(formatTime(initialEnd));

  const duration = useMemo(
    () => Math.max(0, Number((end - start).toFixed(2))),
    [start, end]
  );

  const commitRange = (nextStart, nextEnd) => {
    const roundedStart = Number(nextStart.toFixed(2));
    const roundedEnd = Number(nextEnd.toFixed(2));
    setStart(roundedStart);
    setEnd(roundedEnd);
    setStartText(formatTime(roundedStart));
    setEndText(formatTime(roundedEnd));
    onChange?.({ start: roundedStart, end: roundedEnd, duration: Number((roundedEnd - roundedStart).toFixed(2)) });
  };

  const handleStartChange = (rawVal) => {
    let nextStart = Math.max(min, Math.min(rawVal, max));

    if (isLocked) {
      const dur = lockedDuration;
      if (nextStart + dur > max) {
        nextStart = Math.max(min, max - dur);
      }
      const nextEnd = Math.min(max, nextStart + dur);
      commitRange(nextStart, nextEnd);
    } else {
      // Prevent start from passing end
      nextStart = Math.min(nextStart, end);
      commitRange(nextStart, end);
    }
  };

  const handleEndChange = (rawVal) => {
    let nextEnd = Math.max(min, Math.min(rawVal, max));

    if (isLocked) {
      const dur = lockedDuration;
      if (nextEnd - dur < min) {
        nextEnd = Math.min(max, min + dur);
      }
      const nextStart = Math.max(min, nextEnd - dur);
      commitRange(nextStart, nextEnd);
    } else {
      // Prevent end from going below start
      nextEnd = Math.max(nextEnd, start);
      commitRange(start, nextEnd);
    }
  };

  const toggleLock = () => {
    const nextLocked = !isLocked;
    setIsLocked(nextLocked);
    if (nextLocked) {
      setLockedDuration(duration);
    }
  };

  const handleStartInputBlur = () => {
    const parsed = parseTime(startText);
    if (parsed === null) {
      setStartText(formatTime(start));
      return;
    }
    handleStartChange(parsed);
  };

  const handleEndInputBlur = () => {
    const parsed = parseTime(endText);
    if (parsed === null) {
      setEndText(formatTime(end));
      return;
    }
    handleEndChange(parsed);
  };

  const handleKeyDown = (e, onCommit) => {
    if (e.key === "Enter") {
      e.currentTarget.blur();
      onCommit();
    }
  };

  // Percentages for active slider fill & thumb visual sync
  const span = max - min || 1;
  const startPercent = ((start - min) / span) * 100;
  const endPercent = ((end - min) / span) * 100;

  return (
    <div className="trp-card">
      {/* Top Row: Labels */}
      <div className="trp-labels">
        <span className="trp-label">START</span>
        <span className="trp-label">END</span>
      </div>

      {/* Middle Row: Start Box + Connector + Lock Pill + Connector + End Box */}
      <div className="trp-inputs-row">
        <div className="trp-time-box">
          <input
            type="text"
            className="trp-time-input"
            value={startText}
            aria-label="Start time"
            onChange={(e) => setStartText(e.target.value)}
            onBlur={handleStartInputBlur}
            onKeyDown={(e) => handleKeyDown(e, handleStartInputBlur)}
          />
          <span className="trp-bracket-arrow" aria-hidden="true">
            [&larr;
          </span>
        </div>

        {/* Left connector line */}
        <div className="trp-connector" />

        {/* Center Lock / Duration Button */}
        <button
          type="button"
          className={`trp-lock-pill ${isLocked ? "is-locked" : ""}`}
          onClick={toggleLock}
          title={isLocked ? "Unlock duration" : "Lock duration"}
          aria-pressed={isLocked}
        >
          <svg
            className="trp-link-icon"
            viewBox="0 0 24 24"
            width="13"
            height="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span>{duration.toFixed(1)}s</span>
        </button>

        {/* Right connector line */}
        <div className="trp-connector" />

        <div className="trp-time-box">
          <input
            type="text"
            className="trp-time-input"
            value={endText}
            aria-label="End time"
            onChange={(e) => setEndText(e.target.value)}
            onBlur={handleEndInputBlur}
            onKeyDown={(e) => handleKeyDown(e, handleEndInputBlur)}
          />
          <span className="trp-bracket-arrow" aria-hidden="true">
            &rarr;]
          </span>
        </div>
      </div>

      {/* Bottom Row: Dual-Thumb Range Slider */}
      <div className="trp-slider-container">
        {/* Base track */}
        <div className="trp-slider-track" />

        {/* Active highlighted range */}
        <div
          className="trp-slider-range"
          style={{
            left: `${startPercent}%`,
            width: `${Math.max(0, endPercent - startPercent)}%`,
          }}
        />

        {/* Start Thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={start}
          aria-label="Start range slider"
          className="trp-range-input trp-range-start"
          onChange={(e) => handleStartChange(parseFloat(e.target.value))}
        />

        {/* End Thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={end}
          aria-label="End range slider"
          className="trp-range-input trp-range-end"
          onChange={(e) => handleEndChange(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}
