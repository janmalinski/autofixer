import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/shared/ui/text';
import { Brand, Radius } from '@/shared/theme/brand';
import type { KeyFeature } from '@/features/product/model/types';

function Bar({ feature, index, active }: { feature: KeyFeature; index: number; active: boolean }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (active) {
      progress.set(withDelay(index * 90, withSpring(1, { damping: 15, stiffness: 120 })));
    } else {
      progress.set(withTiming(0, { duration: 160 }));
    }
  }, [active, index, progress]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.get() * feature.score}%`,
  }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: progress.get() }));

  const strong = feature.score >= 85;

  return (
    <View style={styles.barRow}>
      <View style={styles.barHead}>
        <AppText variant="smallBold" style={styles.barLabel} numberOfLines={2}>
          {feature.label}
        </AppText>
        <Animated.View style={labelStyle}>
          <AppText variant="tiny" color={Brand.ink}>
            {feature.value}
          </AppText>
        </Animated.View>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: strong ? Brand.orange : Brand.navy },
            fillStyle,
          ]}
        />
      </View>
    </View>
  );
}

export function FeatureBars({ data, active = true }: { data: KeyFeature[]; active?: boolean }) {
  return (
    <View style={styles.wrap}>
      {data.map((f, i) => (
        <Bar key={f.label} feature={f} index={i} active={active} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  barRow: { gap: 6 },
  barHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 },
  barLabel: { flex: 1 },
  track: {
    height: 9,
    borderRadius: Radius.pill,
    backgroundColor: Brand.lineSoft,
    overflow: 'hidden',
  },
  fill: { height: 9, borderRadius: Radius.pill },
});
