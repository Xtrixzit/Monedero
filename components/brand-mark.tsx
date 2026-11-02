import Svg, { Circle, Path, Polygon, Rect } from "react-native-svg";

export function BrandMark({ size = 42, color = "#7CFFCB", ink = "#111827" }: { size?: number; color?: string; ink?: string }) {
  const stroke = Math.max(1.8, size * 0.055);
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityLabel="Logo Alcancía Móvil">
      <Polygon points="8,10 14,5 18,11 26,6 29,14 22,18 12,17" fill={color} opacity={0.9} />
      <Polygon points="44,7 49,12 57,10 55,18 60,23 51,24 46,31 42,23 34,20 43,16" fill="#FF6B8A" opacity={0.92} />
      <Path d="M14 31c0-8 7-14 17-14h8c8 0 13 4 15 10l5 2-4 7h-6c-2 7-9 11-18 11-10 0-17-6-17-16Z" fill={color} stroke={ink} strokeWidth={stroke} strokeLinejoin="round" />
      <Path d="M24 20c1-7 6-10 12-10 3 0 6 1 8 3l-4 6" fill="none" stroke={ink} strokeWidth={stroke} strokeLinecap="round" />
      <Circle cx="43" cy="30" r="2.3" fill={ink} />
      <Path d="M17 33h-7l-3-5M27 48v7M45 47v7" fill="none" stroke={ink} strokeWidth={stroke} strokeLinecap="round" />
      <Rect x="28" y="31" width="7" height="3" rx="1.5" fill="#FFB347" transform="rotate(-12 31 32.5)" />
      <Circle cx="53" cy="46" r="2" fill="#C084FC" />
      <Circle cx="58" cy="40" r="1.4" fill="#FF6B8A" />
    </Svg>
  );
}
