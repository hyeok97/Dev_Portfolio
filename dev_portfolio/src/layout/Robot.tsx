import './robot.css'

export default function Robot() {
  return (
    <svg className="robot" viewBox="0 0 100 108" aria-hidden="true">
      <defs>
        <linearGradient id="shell" x2="0" y2="1">
          <stop stopColor="white" />
          <stop offset=".65" stopColor="#eff5ff" />
          <stop offset="1" stopColor="#a4c3f8" />
        </linearGradient>
      </defs>
      <ellipse className="robot-shadow" cx="50" cy="100" rx="22" ry="4" fill="#163a74" opacity=".2" />
      <g className="robot-body" stroke="#20355e" strokeWidth="2.6" fill="url(#shell)">
        <path d="M40 79l5 12h10l5-12" fill="#3865f1" />
        <path d="M31 59Q29 87 50 85Q71 87 69 59Z" />
        <rect x="43" y="69" width="14" height="6" rx="3" fill="#4578ff" stroke="none" />
        <rect x="17" y="60" width="11" height="21" rx="6" transform="rotate(26 22 70)" />
        <g className="robot-arm">
          <rect x="72" y="49" width="12" height="23" rx="6" transform="rotate(32 78 61)" />
        </g>
        <g className="robot-head">
          <path d="M50 22V11" />
          <circle cx="50" cy="9" r="5" fill="#66eaff" />
          <rect x="11" y="34" width="78" height="18" rx="6" fill="#4676ff" />
          <rect x="17" y="18" width="66" height="46" rx="19" />
          <rect x="24" y="28" width="52" height="29" rx="13" fill="#15294a" />
          <g className="robot-eyes" fill="#73f7ff" stroke="none">
            <rect x="34" y="36" width="6" height="12" rx="3" />
            <rect x="60" y="36" width="6" height="12" rx="3" />
          </g>
          <path d="M46 46q4 5 8 0" fill="none" stroke="#73f7ff" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}
