import { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Font, Radius, Shadow } from '@/shared/theme/brand';

export function AssistantButton({ onPress, bottom }: { onPress: () => void; bottom: number }) {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  useEffect(() => {
    glow.set(withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.ease) }), -1, true));
  }, [glow]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
    shadowOpacity: 0.3 + glow.get() * 0.2,
  }));

  return (
    <Animated.View style={[styles.wrap, { bottom }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.set(withTiming(0.94, { duration: 90 }));
        }}
        onPressOut={() => {
          scale.set(withSequence(withSpring(1.04, { damping: 8 }), withSpring(1)));
        }}
        style={styles.btn}>
        <Icon name="sparkle" size={18} color="#FFFFFF" />
        <AppText style={styles.label}>Analiza części</AppText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: 16,
    borderRadius: Radius.pill,
    ...Shadow.float,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: Radius.pill,
    backgroundColor: Brand.orange,
  },
  label: { fontFamily: Font.bold, fontSize: 14, color: '#FFFFFF' },
});
