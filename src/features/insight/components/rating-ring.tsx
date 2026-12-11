import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { AppText } from '@/shared/ui/text';
import { Brand } from '@/shared/theme/brand';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function RatingRing({
  rating,
  reviews,
  max = 5,
  size = 92,
  active = true,
}: {
  rating: number;
  reviews: number;
  max?: number;
  size?: number;
  active?: boolean;
}) {
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const fraction = Math.max(0, Math.min(1, rating / max));

  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(
      active ? withDelay(120, withTiming(1, { duration: 900 })) : withTiming(0, { duration: 150 }),
    );
  }, [active, progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: c * (1 - progress.get() * fraction),
  }));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={Brand.lineSoft} strokeWidth={stroke} fill="none" />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={Brand.orange}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          animatedProps={animatedProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center}>
        <AppText variant="h1" style={{ fontSize: 22 }}>
          {rating.toFixed(1)}
        </AppText>
        <AppText variant="tiny">{reviews} opinii</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
