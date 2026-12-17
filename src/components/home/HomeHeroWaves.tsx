export function HomeHeroWaves() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 800"
      fill="none"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full opacity-80"
    >
      <defs>
        <linearGradient
          id="goldWaveLeft"
          x1="0"
          y1="540"
          x2="620"
          y2="680"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E8C374" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#D4AF63" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="goldWaveRight"
          x1="1440"
          y1="620"
          x2="980"
          y2="800"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E8C374" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="goldArcTopRight"
          x1="1440"
          y1="120"
          x2="1120"
          y2="420"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E8C374" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#D4AF63" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M1440 135 C 1365 225, 1265 305, 1140 375"
        stroke="url(#goldArcTopRight)"
        strokeWidth="1.2"
      />
      <path
        d="M-10 545 C 195 600, 325 660, 620 650"
        stroke="url(#goldWaveLeft)"
        strokeWidth="1.75"
      />
      <path
        d="M-10 705 C 175 685, 315 620, 520 632"
        stroke="url(#goldWaveLeft)"
        strokeWidth="0.9"
        opacity="0.7"
      />
      <path
        d="M1450 660 C 1295 720, 1160 770, 960 795"
        stroke="url(#goldWaveRight)"
        strokeWidth="1.6"
      />
      <path
        d="M1450 688 C 1315 740, 1195 782, 1020 800"
        stroke="url(#goldWaveRight)"
        strokeWidth="0.85"
        opacity="0.65"
      />
    </svg>
  );
}
