import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';

import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Font, Radius, Shadow } from '@/shared/theme/brand';
import { formatPrice } from '../model';
import { notifySuccess, tapMedium, tapRigid } from '@/shared/lib/haptics';

const BAR_PAD_TOP = 12;
const BAR_PAD_BOTTOM = 10;
const BAR_BUTTON = 56;

export const buyBarBodyHeight = BAR_PAD_TOP + BAR_BUTTON + BAR_PAD_BOTTOM;

export function BuyBar({
  total,
  onAddToCart,
  bottomInset,
}: {
  total: number;
  onAddToCart: () => void;
  bottomInset: number;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const add = () => {
    tapRigid();
    scale.set(
      withTiming(0.96, { duration: 90 }, () => {
        scale.set(withSpring(1, { damping: 10, stiffness: 220 }));
      }),
    );
    onAddToCart();
    notifySuccess();
  };

  return (
    <View style={[styles.wrap, { paddingBottom: bottomInset + BAR_PAD_BOTTOM }]}>
      <Pressable
        onPress={tapMedium}
        style={({ pressed }) => [styles.vehicle, pressed && styles.vehiclePressed]}>
        <Icon name="car" size={20} color={Brand.ink} />
        <AppText variant="smallBold">Wybierz pojazd</AppText>
      </Pressable>

      <Animated.View style={[styles.cartWrap, animStyle]}>
        <Pressable onPress={add} style={styles.cart}>
          <View>
            <AppText style={styles.cartPrice}>{formatPrice(total)}</AppText>
            <View style={styles.cartSub}>
              <Icon name="cart" size={15} color="#FFFFFF" />
              <AppText style={styles.cartLabel}>DO KOSZYKA</AppText>
            </View>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: BAR_PAD_TOP,
    backgroundColor: Brand.card,
    borderTopWidth: 1,
    borderTopColor: Brand.line,
    ...Shadow.bar,
  },
  vehicle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: BAR_BUTTON,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Brand.orange,
    backgroundColor: Brand.card,
  },
  vehiclePressed: { backgroundColor: Brand.orangeSoft },
  cartWrap: { flex: 1.25 },
  cart: {
    flex: 1,
    height: BAR_BUTTON,
    borderRadius: Radius.md,
    backgroundColor: Brand.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartPrice: { fontFamily: Font.extrabold, fontSize: 17, color: '#FFFFFF', textAlign: 'center' },
  cartSub: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginTop: 1 },
  cartLabel: { fontFamily: Font.bold, fontSize: 11, color: '#FFFFFF', letterSpacing: 0.5 },
});
