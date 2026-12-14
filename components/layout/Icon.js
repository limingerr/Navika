"use client";

export function ActionIcon({ name, size = 26 }) {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m16.2 16.2 5 5" />
      </>
    ),
    sliders: (
      <>
        <path d="M3 7h10m4 0h4M3 17h4m4 0h10" />
        <circle cx="15" cy="7" r="2" />
        <circle cx="9" cy="17" r="2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 10h18" />
      </>
    ),
    settings: (
      <>
        <path
          d="M10 2h4l.7 2.3 1.8.8 2.1-1.1 2.8 2.8-1.1 2.1.8 1.8 2.3.7v4l-2.3.7-.8 1.8 1.1 2.1-2.8 2.8-2.1-1.1-1.8.8L14 24h-4l-.7-2.3-1.8-.8-2.1 1.1-2.8-2.8 1.1-2.1-.8-1.8L.6 14v-4l2.3-.7.8-1.8-1.1-2.1 2.8-2.8 2.1 1.1 1.8-.8L10 2Z"
          transform="translate(1 -1) scale(.92)"
        />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  };

  return (
    <svg
      className="action-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function Icon({ name, size = 24, alt = "" }) {
  if (name === "search.svg") return <ActionIcon name="search" size={size} />;
  if (name === "settings.jpg") return <ActionIcon name="sliders" size={size} />;
  if (name === "kalender.jpg") return <ActionIcon name="calendar" size={size} />;
  return <img src={`/asset/${name}`} width={size} height={size} alt={alt} />;
}
