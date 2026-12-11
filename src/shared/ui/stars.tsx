import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { Brand } from '@/shared/theme/brand';

const STAR_PATH =
  'M12 2.3l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.2l-5.8 3.05 1.1-6.47L2.6 9.15l6.5-.95L12 2.3Z';

function Star({ size, fill, id }: { size: number; fill: number; id: string }) {
  const clamped = Math.max(0, Math.min(1, fill));
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <Stop offset={clamped} stopColor={Brand.star} />
          <Stop offset={clamped} stopColor={Brand.line} />
        </LinearGradient>
      </Defs>
      <Path d={STAR_PATH} fill={`url(#${id})`} />
    </Svg>
  );
}

export function Stars({ rating, size = 16, gap = 1 }: { rating: number; size?: number; gap?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} id={`star-${size}-${i}`} size={size} fill={rating - i} />
      ))}
    </View>
  );
}
