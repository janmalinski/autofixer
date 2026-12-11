import Svg, { Circle, Path } from 'react-native-svg';

import { Brand } from '@/shared/theme/brand';

export function FeatureIcon({ id, size = 22, color = Brand.navy }: { id: string; size?: number; color?: string }) {
  const stroke = {
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      {id === '1000062' && (
        <>
          <Path d="M10 4h20M10 36h20" {...stroke} />
          <Path d="M13 4v6c0 5.5 7 6.5 7 10s-7 4.5-7 10v6M27 4v6c0 5.5-7 6.5-7 10s7 4.5 7 10v6" {...stroke} />
        </>
      )}
      {id === '1000074' && (
        <>
          <Circle cx={20} cy={15} r={9} {...stroke} />
          <Circle cx={20} cy={15} r={3} {...stroke} />
          <Path d="m4 32 6-4 5 4 5-4 5 4 6-4" {...stroke} />
        </>
      )}
      {id === '1000021' && (
        <>
          <Path d="M20 4l13 4.5v10c0 8.5-6.5 14-13 17-6.5-3-13-8.5-13-17v-10z" {...stroke} />
          <Path d="m13.5 19.5 4.5 4.5 8-9" {...stroke} />
        </>
      )}
      {id === '1000026' && <Path d="M4 20h3l3-11 4 22 4-16 3 11 3-7 3 5 3-3h3" {...stroke} />}
      {id === '1000023' && (
        <>
          <Circle cx={20} cy={20} r={14} {...stroke} />
          <Circle cx={20} cy={20} r={4} {...stroke} />
          <Path d="M20 24v10M16.6 21.4 7 26.5M23.4 21.4 33 26.5" {...stroke} />
        </>
      )}
      {id === '1000005' && (
        <>
          <Circle cx={20} cy={15} r={8} {...stroke} />
          <Path d="M15 22 13 34l7-4 7 4-2-12" {...stroke} />
        </>
      )}
    </Svg>
  );
}
