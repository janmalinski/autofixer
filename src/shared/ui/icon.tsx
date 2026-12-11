import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';

export type IconName =
  | 'menu'
  | 'search'
  | 'heart'
  | 'heart-filled'
  | 'user'
  | 'cart'
  | 'car'
  | 'tag'
  | 'layers'
  | 'flame'
  | 'check-circle'
  | 'alert'
  | 'shield'
  | 'truck'
  | 'refresh'
  | 'chevron-down'
  | 'chevron-right'
  | 'bolt'
  | 'close'
  | 'sparkle'
  | 'minus'
  | 'plus'
  | 'phone'
  | 'activity'
  | 'box';

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export function Icon({ name, size = 22, color = '#101828', strokeWidth = 2 }: Props) {
  const common = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {renderPaths(name, color, common)}
    </Svg>
  );
}

function renderPaths(
  name: IconName,
  color: string,
  c: {
    stroke: string;
    strokeWidth: number;
    strokeLinecap: 'round';
    strokeLinejoin: 'round';
    fill: string;
  },
) {
  switch (name) {
    case 'menu':
      return (
        <>
          <Line x1={3} y1={6} x2={21} y2={6} {...c} />
          <Line x1={3} y1={12} x2={21} y2={12} {...c} />
          <Line x1={3} y1={18} x2={21} y2={18} {...c} />
        </>
      );
    case 'search':
      return (
        <>
          <Circle cx={11} cy={11} r={7} {...c} />
          <Line x1={16.5} y1={16.5} x2={21} y2={21} {...c} />
        </>
      );
    case 'heart':
      return (
        <Path
          d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 3.2c0 5.4-7.5 10-7.5 10Z"
          {...c}
        />
      );
    case 'heart-filled':
      return (
        <Path
          d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 3.2c0 5.4-7.5 10-7.5 10Z"
          fill={color}
          stroke={color}
          strokeWidth={c.strokeWidth}
          strokeLinejoin="round"
        />
      );
    case 'user':
      return (
        <>
          <Circle cx={12} cy={8} r={3.5} {...c} />
          <Path d="M5.5 20a6.5 6.5 0 0 1 13 0" {...c} />
        </>
      );
    case 'cart':
      return (
        <>
          <Circle cx={9} cy={20} r={1.4} fill={color} stroke="none" />
          <Circle cx={18} cy={20} r={1.4} fill={color} stroke="none" />
          <Path d="M2.5 3.5h2.2l2.1 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L21 7H6" {...c} />
        </>
      );
    case 'car':
      return (
        <>
          <Path d="M3 12.5 4.7 8a2.5 2.5 0 0 1 2.3-1.5h10a2.5 2.5 0 0 1 2.3 1.5L21 12.5" {...c} />
          <Path d="M2.5 12.5h19V17a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1Z" {...c} />
          <Line x1={6.5} y1={15} x2={8} y2={15} {...c} />
          <Line x1={16} y1={15} x2={17.5} y2={15} {...c} />
        </>
      );
    case 'tag':
      return (
        <>
          <Path d="M3.5 11.8V4.5a1 1 0 0 1 1-1h7.3a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-6.8 6.8a1 1 0 0 1-1.4 0l-7.9-7.9a1 1 0 0 1-.3-.7Z" {...c} />
          <Circle cx={8} cy={8} r={1.3} fill={color} stroke="none" />
        </>
      );
    case 'layers':
      return (
        <>
          <Path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" {...c} />
          <Path d="M3 12.5 12 17l9-4.5" {...c} />
          <Path d="M3 17 12 21.5 21 17" {...c} />
        </>
      );
    case 'flame':
      return (
        <Path
          d="M256.5 37.6C265.8 29.8 279.5 30.1 288.4 38.5C300.7 50.1 311.7 62.9 322.3 75.9C335.8 92.4 352 114.2 367.6 140.1C372.8 133.3 377.6 127.3 381.8 122.2C382.9 120.9 384 119.5 385.1 118.1C393 108.3 402.8 96 415.9 96C429.3 96 438.7 107.9 446.7 118.1C448 119.8 449.3 121.4 450.6 122.9C460.9 135.3 474.6 153.2 488.3 175.3C515.5 219.2 543.9 281.7 543.9 351.9C543.9 475.6 443.6 575.9 319.9 575.9C196.2 575.9 96 475.7 96 352C96 260.9 137.1 182 176.5 127C196.4 99.3 216.2 77.1 231.1 61.9C239.3 53.5 247.6 45.2 256.6 37.7zM321.7 480C347 480 369.4 473 390.5 459C432.6 429.6 443.9 370.8 418.6 324.6C414.1 315.6 402.6 315 396.1 322.6L370.9 351.9C364.3 359.5 352.4 359.3 346.2 351.4C328.9 329.3 297.1 289 280.9 268.4C275.5 261.5 265.7 260.4 259.4 266.5C241.1 284.3 207.9 323.3 207.9 370.8C207.9 439.4 258.5 480 321.6 480z"
          fill={color}
          stroke="none"
          transform="scale(0.0375)"
        />
      );
    case 'check-circle':
      return (
        <>
          <Circle cx={12} cy={12} r={9} {...c} />
          <Polyline points="8,12.5 11,15.5 16.5,9" {...c} />
        </>
      );
    case 'alert':
      return (
        <>
          <Circle cx={12} cy={12} r={9} {...c} />
          <Line x1={12} y1={7.5} x2={12} y2={13} {...c} />
          <Circle cx={12} cy={16.5} r={0.6} fill={color} stroke={color} />
        </>
      );
    case 'shield':
      return (
        <>
          <Path d="M12 3 5 5.5v5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9v-5L12 3Z" {...c} />
          <Polyline points="9,12 11.2,14 15,9.5" {...c} />
        </>
      );
    case 'truck':
      return (
        <>
          <Rect x={2.5} y={6.5} width={12} height={9} rx={1} {...c} />
          <Path d="M14.5 9.5h3.2l3 3V15.5h-6.2" {...c} />
          <Circle cx={7} cy={17.5} r={1.6} {...c} />
          <Circle cx={17.5} cy={17.5} r={1.6} {...c} />
        </>
      );
    case 'refresh':
      return (
        <>
          <Path d="M20 11.5A8 8 0 0 0 6 6.5L3.5 9" {...c} />
          <Polyline points="3.5,4 3.5,9 8.5,9" {...c} />
          <Path d="M4 12.5A8 8 0 0 0 18 17.5L20.5 15" {...c} />
          <Polyline points="20.5,20 20.5,15 15.5,15" {...c} />
        </>
      );
    case 'chevron-down':
      return <Polyline points="6,9.5 12,15.5 18,9.5" {...c} />;
    case 'chevron-right':
      return <Polyline points="9.5,6 15.5,12 9.5,18" {...c} />;
    case 'bolt':
      return <Path d="M12.5 3 5 13.5h5.5L10 21l8-11h-5.5L13 3Z" fill={color} stroke="none" />;
    case 'close':
      return (
        <>
          <Line x1={6} y1={6} x2={18} y2={18} {...c} />
          <Line x1={18} y1={6} x2={6} y2={18} {...c} />
        </>
      );
    case 'sparkle':
      return (
        <>
          <Path d="M12 3c.5 3.7 1.8 5 5.5 5.5-3.7.5-5 1.8-5.5 5.5-.5-3.7-1.8-5-5.5-5.5C10.2 8 11.5 6.7 12 3Z" fill={color} stroke="none" />
          <Path d="M18.5 14c.3 1.8.9 2.4 2.7 2.7-1.8.3-2.4.9-2.7 2.7-.3-1.8-.9-2.4-2.7-2.7 1.8-.3 2.4-.9 2.7-2.7Z" fill={color} stroke="none" />
        </>
      );
    case 'minus':
      return <Line x1={5} y1={12} x2={19} y2={12} {...c} />;
    case 'plus':
      return (
        <>
          <Line x1={12} y1={5} x2={12} y2={19} {...c} />
          <Line x1={5} y1={12} x2={19} y2={12} {...c} />
        </>
      );
    case 'phone':
      return (
        <Path
          d="M6.5 4h3l1.2 3.3-1.7 1.2a11 11 0 0 0 4.5 4.5l1.2-1.7L18.5 16v3a1.5 1.5 0 0 1-1.6 1.5A14 14 0 0 1 5 7.6 1.5 1.5 0 0 1 6.5 4Z"
          {...c}
        />
      );
    case 'activity':
      return <Polyline points="3,13 8,13 10.5,5 14,19 16.5,13 21,13" {...c} />;
    case 'box':
      return (
        <>
          <Path d="M21 7.5 12 3 3 7.5v9L12 21l9-4.5v-9Z" {...c} />
          <Path d="M3 7.5 12 12l9-4.5" {...c} />
          <Line x1={12} y1={12} x2={12} y2={21} {...c} />
        </>
      );
    default:
      return null;
  }
}
