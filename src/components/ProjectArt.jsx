const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const { cos, sin } = Math;
function Signal() {
  return (
    <>
      <defs>
        <radialGradient id="violet">
          <stop stopColor="#8e64fa" />
          <stop offset=".58" stopColor="#472498" />
          <stop offset="1" stopColor="#201143" />
        </radialGradient>
        <linearGradient id="wave" x2="1" y2=".2">
          <stop stopColor="#49308b" />
          <stop offset=".23" stopColor="#dbc6ff" />
          <stop offset=".5" stopColor="#8e55ea" />
          <stop offset=".77" stopColor="#ffe0ff" />
          <stop offset="1" stopColor="#8044da" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#violet)" />
      <g stroke="url(#wave)" fill="none">
        {series(86, (i) => {
          const f = i / 85;
          return (
            <path
              key={i}
              opacity={0.25 + f * 0.54}
              strokeWidth={1.2}
              d={`M-20 ${200 - 100 * f} C95 ${-90 + 520 * f} 145 ${460 - f * 500} 320 184 S535 ${-100 + 570 * f} 660 ${200 - 110 * f}`}
            />
          );
        })}
      </g>
      <g fill="#fff">
        {[35, 73, 114, 55, 90, 43].map((h, i) => (
          <rect
            key={i}
            x={259 + i * 21}
            y={180 - h / 2}
            width="13"
            height={h}
            rx="7"
          />
        ))}
      </g>
    </>
  );
}
function Terrain() {
  const pins = [
    [32, 229],
    [153, 258],
    [194, 118],
    [293, 155],
    [361, 91],
    [417, 218],
    [535, 133],
    [592, 253],
    [325, 271],
  ];
  return (
    <>
      <defs>
        <radialGradient id="land" cx=".55" cy=".49" r=".66">
          <stop stopColor="#147970" />
          <stop offset="1" stopColor="#052220" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="url(#land)" />
      <g fill="none" stroke="#62e0ba" strokeWidth=".9" opacity=".54">
        {series(102, (i) => (
          <polyline
            key={i}
            points={series(112, (j) => {
              const x = j * 6,
                y = i * 5 - 60;
              const height = (x0, y0, w) =>
                Math.exp(-(((x - x0) ** 2 + (y - y0) ** 2) / w));
              return (
                x +
                "," +
                Math.round(
                  y -
                    88 * height(175, 174, 9000) -
                    117 * height(415, 292, 14000) -
                    81 * height(595, 115, 8200) +
                    25 * sin(y * 0.03 + x * 0.018) +
                    11 * cos(x * 0.026 - y * 0.025),
                )
              );
            }).join(" ")}
          />
        ))}
      </g>
      <path
        d="M32 229 153 258 194 118 293 155 361 91 535 133 417 218 325 271 153 258 M293 155 417 218 592 253"
        fill="none"
        stroke="#d1ffbe"
        strokeWidth="1.6"
        strokeDasharray="4 6"
      />
      {pins.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={i === 3 ? 27 : 13} fill="#64ffc459" stroke="#96ffd3" />
          <circle r={i === 3 ? 10 : 5} fill="#e6ffcb" />
        </g>
      ))}
    </>
  );
}
function Access() {
  return (
    <>
      <defs>
        <linearGradient id="ocean" x2=".75" y2="1">
          <stop stopColor="#041c57" />
          <stop offset="1" stopColor="#3864fd" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#ocean)" />
      {series(32, (i) => (
        <ellipse
          key={i}
          cx={320}
          cy="180"
          rx={115 + i * 8}
          ry={115 + i * 6}
          transform={`rotate(${-i * 3} 320 180)`}
          stroke="#a0daff"
          strokeWidth="1.5"
          opacity={1 - i / 36}
          fill="none"
        />
      ))}
      <circle cx="320" cy="180" r="103" fill="#e2f0ff" />
      <g
        stroke="#1641d9"
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M261 153 Q320 169 379 153 M320 165V196 L288 246 M320 196 352 246" />
        <circle cx="320" cy="126" r="8" fill="#1641d9" />
      </g>
    </>
  );
}
function Policy() {
  return (
    <>
      <defs>
        <radialGradient id="ember">
          <stop stopColor="#fd7539" />
          <stop offset="1" stopColor="#631b10" />
        </radialGradient>
        <linearGradient id="glass" x2=".95" y2=".4">
          <stop stopColor="#ffdec2" />
          <stop offset=".25" stopColor="#ff7033" />
          <stop offset=".58" stopColor="#ffb45b" />
          <stop offset="1" stopColor="#ff4e23" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#ember)" />
      <g transform="translate(320 180) scale(1 .55) rotate(45)">
        {series(24, (i) => (
          <rect
            key={i}
            x={-i * 24}
            y={-i * 24}
            width={i * 48}
            height={i * 48}
            fill="none"
            stroke="#ffba8936"
          />
        ))}
      </g>
      {[245, 181, 117].map((y, i) => (
        <g key={y} transform={`translate(320 ${y}) scale(1 .54) rotate(45)`}>
          <rect
            x="-93"
            y="-93"
            width="220"
            height="220"
            rx="27"
            fill="#510d0c"
            opacity=".66"
          />
          <rect
            x="-100"
            y="-100"
            width="220"
            height="220"
            rx="27"
            stroke="#ffd1a2"
            fill="url(#glass)"
          />
          <rect
            x="-110"
            y="-110"
            width="220"
            height="220"
            rx="27"
            strokeWidth="3"
            stroke="#ffe4bc"
            fill={i === 2 ? "#ffbd8b" : "#ff500f"}
            opacity=".85"
          />
          {i === 2 && (
            <path
              d="M-44 20 0 20 0-58"
              stroke="#93260e"
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}
        </g>
      ))}
    </>
  );
}
export default function ProjectArt({ number }) {
  const Art = [Signal, Terrain, Access, Policy][Number(number) - 1];
  return (
    <svg className="cover" viewBox="0 0 640 360" aria-hidden="true">
      <Art />
    </svg>
  );
}
