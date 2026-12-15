const MOUTH = {
  neutral: "M90 166Q100 171 110 166",
  happy: "M85 164Q100 180 115 164",
  playful: "M86 164Q102 182 116 160",
  loving: "M86 164Q100 178 114 164",
  shy: "M93 167Q100 170 107 167",
  thoughtful: "M92 168Q100 165 108 168",
};
const BLUSH = { shy: 0.6, loving: 0.45, playful: 0.3, happy: 0.2 };

// Stylized, illustrated avatar: blinks, changes expression with mood, and moves her lips while she replies
export default function Avatar({ mood = "neutral", talking = false, className = "w-64" }) {
  const eyeRy = mood === "shy" || mood === "loving" ? 5 : 7.5;
  const brows = mood === "playful"
    ? "M70 106Q80 99 92 105M108 101Q120 93 130 103"
    : "M70 106Q80 101 92 106M108 106Q120 101 130 106";
  return (
    <div className={`relative bob ${className}`}>
      <div className="glow absolute inset-8 rounded-full bg-mira-pink/30 blur-3xl" />
      <svg viewBox="0 0 200 240" className="relative h-auto w-full" role="img" aria-label={`Mira, looking ${mood}`}>
        <defs>
          <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c084fc" />
            <stop offset="1" stopColor="#4c1d95" />
          </linearGradient>
          <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbd9c4" />
            <stop offset="1" stopColor="#eab595" />
          </linearGradient>
          <linearGradient id="dress" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#be185d" />
            <stop offset="1" stopColor="#581c87" />
          </linearGradient>
        </defs>
        <path d="M52 120Q38 40 100 28Q162 40 148 120L152 205Q100 226 48 205Z" fill="url(#hair)" />
        <path d="M40 240Q44 190 88 184L112 184Q156 190 160 240Z" fill="url(#dress)" />
        <rect x="88" y="158" width="24" height="32" fill="#eab595" />
        <ellipse cx="100" cy="122" rx="40" ry="48" fill="url(#skin)" />
        <path d="M58 108Q62 48 100 46Q140 50 143 108Q124 82 100 80Q76 84 58 108Z" fill="url(#hair)" />
        <circle cx="66" cy="142" r="9" fill="#f472b6" opacity={BLUSH[mood] ?? 0} />
        <circle cx="134" cy="142" r="9" fill="#f472b6" opacity={BLUSH[mood] ?? 0} />
        <path d={brows} stroke="#7e22ce" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <g className="blink">
          <ellipse cx="82" cy="122" rx="6.5" ry={eyeRy} fill="#2e1065" />
          <ellipse cx="118" cy="122" rx="6.5" ry={eyeRy} fill="#2e1065" />
          <circle cx="84" cy="119" r="2" fill="#fff" />
          <circle cx="120" cy="119" r="2" fill="#fff" />
        </g>
        <path d="M100 130Q103 136 99 138" stroke="#d09a7a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {talking
          ? <ellipse cx="100" cy="167" rx="8" ry="5" fill="#9d174d" className="talk" />
          : <path d={MOUTH[mood] ?? MOUTH.neutral} stroke="#be185d" strokeWidth="3" fill="none" strokeLinecap="round" />}
      </svg>
    </div>
  );
}
