export default function Art() {
  return (
    <svg className="art" viewBox="0 0 360 360" role="img" aria-label="Qulf rasmi">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b7fd4" />
          <stop offset="0.4" stopColor="#4a5cc4" />
          <stop offset="1" stopColor="#ee9ab8" />
        </linearGradient>
        <clipPath id="round"><rect width="360" height="360" rx="12" /></clipPath>
      </defs>
      <g clipPath="url(#round)">
        <rect width="360" height="360" fill="url(#bg)" />
        <path d="M360 0C270 70 260 140 280 220S330 290 360 290Z" fill="#e6b8d8" opacity=".65" />
        <path d="M0 175C70 170 60 260 150 270S300 250 360 310V360H0Z" fill="#d7b4e3" opacity=".8" />
        <path d="M0 210C80 230 80 330 200 300S290 310 310 360H0Z" fill="#8b5fd0" opacity=".35" />
        <rect x="127" y="214" width="120" height="20" rx="10" fill="#fff" />
        <path d="M232 180v-10a15 15 0 0 1 30 0v14" fill="none" stroke="#c9c4ee" strokeWidth="7" />
        <g transform="rotate(12 243 207)">
          <rect x="218" y="177" width="50" height="62" rx="9" fill="#6d28d9" />
          <circle cx="243" cy="202" r="6" fill="#3b0f8c" />
          <rect x="241" y="204" width="4" height="16" fill="#3b0f8c" />
        </g>
        <circle cx="228" cy="128" r="9" fill="#7c3aed" />
        <circle cx="275" cy="136" r="12" fill="#6d28d9" />
      </g>
    </svg>
  );
}