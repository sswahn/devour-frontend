import React, { useState } from "react";
import "./TypeToggle.css";

const CaptionIcon = () => (
  <svg
    className="type-toggle__icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v9A2.5 2.5 0 0 1 17.5 17H9l-4 3.5V17H6.5A2.5 2.5 0 0 1 4 14.5v-9Z" />
    <line x1="8" y1="8.5" x2="16" y2="8.5" />
    <line x1="8" y1="12" x2="13.5" y2="12" />
  </svg>
);

const TitleCardIcon = () => (
  <svg
    className="type-toggle__icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="9" width="18" height="11" rx="2" />
    <path d="M3.5 9 19 4.5a1.5 1.5 0 0 1 1.9 1L21.5 8 4 12.5" />
    <line x1="8" y1="7.8" x2="10" y2="10.8" />
    <line x1="13.5" y1="6.2" x2="15.5" y2="9.2" />
  </svg>
);

const OPTIONS = [
  { id: "caption", label: "Caption", Icon: CaptionIcon },
  { id: "title-card", label: "Title Card", Icon: TitleCardIcon },
];

export default function TypeToggle({ value, onChange, defaultValue = "caption" }) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const active = value !== undefined ? value : internalValue;

  const handleSelect = (nextValue) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  return (
    <div className="type-toggle-row">
      <span className="type-toggle-row__label" id="type-toggle-label">
        TYPE
      </span>

      <div
        className="type-toggle"
        role="radiogroup"
        aria-labelledby="type-toggle-label"
      >
        {OPTIONS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`type-toggle__option ${
                isActive ? "type-toggle__option--active" : ""
              }`}
              onClick={() => handleSelect(id)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
