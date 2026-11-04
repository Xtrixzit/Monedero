import Svg, { Circle, Line, Path, Polygon, Rect } from "react-native-svg";

export function BrandMark({ size = 42, color = "#00F0FF", ink = "#070711" }: { size?: number; color?: string; ink?: string }) {
  const stroke = Math.max(1.8, size * 0.055);
  const pink = "#FF3BBE";
  const violet = "#B46CFF";
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityLabel="Logo cyberpunk Alcancía Móvil">
      {/* Glitch shards / antennae */}
      <Polygon points="5,13 15,7 14,17 23,12 20,23 10,22" fill={color} opacity={0.95} />
      <Polygon points="43,6 51,10 48,17 59,15 54,24 44,22 39,15" fill={pink} opacity={0.96} />
      <Line x1="12" y1="5" x2="9" y2="1" stroke={violet} strokeWidth={2} />
      <Line x1="53" y1="5" x2="57" y2="1" stroke={color} strokeWidth={2} />
      {/* Pig silhouette with armored contour */}
      <Path d="M13 32c0-9 8-15 19-15h8c8 0 13 4 15 10l5 2-4 8h-7c-3 7-10 10-19 10-10 0-17-6-17-15Z" fill={color} stroke={ink} strokeWidth={stroke} strokeLinejoin="round" />
      {/* Cyber visor */}
      <Path d="M19 27c6-5 20-7 31-1v8c-10 4-22 4-31-1Z" fill={ink} opacity={0.96} />
      <Line x1="24" y1="29" x2="42" y2="29" stroke={pink} strokeWidth={1.8} />
      <Circle cx="46" cy="29" r="2.2" fill={violet} />
      {/* Ears, legs, nose port and coin slot */}
      <Path d="M24 19c1-7 6-10 12-10 3 0 6 1 8 3l-4 7M16 34h-7l-3-5M27 48v7M45 47v7" fill="none" stroke={ink} strokeWidth={stroke} strokeLinecap="round" />
      <Rect x="28" y="37" width="8" height="3" rx="1.5" fill={pink} transform="rotate(-12 32 38.5)" />
      <Circle cx="54" cy="46" r="2" fill={violet} />
      <Circle cx="59" cy="39" r="1.4" fill={pink} />
      <Path d="M57 33h5M59.5 30.5v5" stroke={violet} strokeWidth={1.2} />
    </Svg>
  );
}
