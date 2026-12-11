import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Font } from '@/shared/theme/brand';

type Props = {
  cartCount: number;
  favorite: boolean;
  onToggleFavorite: () => void;
  topInset: number;
};

export function BrandHeader({ cartCount, favorite, onToggleFavorite, topInset }: Props) {
  const badgeScale = useSharedValue(1);

  useEffect(() => {
    if (cartCount > 0) {
      badgeScale.set(
        withSequence(withTiming(1.4, { duration: 140 }), withTiming(1, { duration: 160 })),
      );
    }
  }, [cartCount, badgeScale]);

  const badgeStyle = useAnimatedStyle(() => ({ transform: [{ scale: badgeScale.get() }] }));

  return (
    <View>
      <View style={[styles.helpBar, { paddingTop: Math.max(topInset, 8) }]}>
        <Icon name="phone" size={13} color={Brand.inkSoft} />
        <AppText variant="tiny" color={Brand.inkSoft}>
          Pomoc przy doborze części
        </AppText>
        <AppText variant="tiny" color={Brand.ink} style={styles.helpPhone}>
          +48 257 888 989
        </AppText>
      </View>

      <View style={styles.wrap}>
        <View style={styles.row}>
          <View style={styles.left}>
            <Icon name="menu" color="#FFFFFF" size={24} />
            <View style={styles.logo}>
              <AppText style={styles.logoAuto}>Auto</AppText>
              <AppText style={styles.logoFixer}>Fixer</AppText>
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable hitSlop={8} onPress={onToggleFavorite}>
              <Icon
                name={favorite ? 'heart-filled' : 'heart'}
                color={favorite ? Brand.orange : '#FFFFFF'}
                size={22}
              />
            </Pressable>
            <Icon name="search" color="#FFFFFF" size={22} />
            <Icon name="user" color="#FFFFFF" size={22} />
            <View>
              <Icon name="cart" color="#FFFFFF" size={23} />
              {cartCount > 0 && (
                <Animated.View style={[styles.badge, badgeStyle]}>
                  <AppText style={styles.badgeText}>{cartCount}</AppText>
                </Animated.View>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  helpBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Brand.bg,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  helpPhone: { fontFamily: Font.bold },
  wrap: {
    backgroundColor: Brand.navy,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { flexDirection: 'row', alignItems: 'baseline' },
  logoAuto: { fontFamily: Font.extrabold, fontSize: 22, color: Brand.orange },
  logoFixer: { fontFamily: Font.extrabold, fontSize: 22, color: '#FFFFFF' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  badge: {
    position: 'absolute',
    top: -7,
    right: -9,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: Brand.orange,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: Brand.navy,
  },
  badgeText: { fontFamily: Font.bold, fontSize: 10, color: '#FFFFFF', lineHeight: 13 },
});
