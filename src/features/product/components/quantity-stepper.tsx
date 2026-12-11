import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Radius } from '@/shared/theme/brand';
import { selection } from '@/shared/lib/haptics';

export function QuantityStepper({
  value,
  min = 1,
  max = 9,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}) {
  const step = (delta: number) => {
    const next = Math.max(min, Math.min(max, value + delta));
    if (next !== value) {
      selection();
      onChange(next);
    }
  };

  return (
    <View style={styles.wrap}>
      <Pressable
        style={({ pressed }) => [styles.btn, pressed && styles.pressed, value <= min && styles.disabled]}
        onPress={() => step(-1)}
        disabled={value <= min}>
        <Icon name="minus" size={18} color={Brand.ink} />
      </Pressable>
      <AppText variant="h2" style={styles.value}>
        {value}
      </AppText>
      <Pressable
        style={({ pressed }) => [styles.btn, pressed && styles.pressed, value >= max && styles.disabled]}
        onPress={() => step(1)}
        disabled={value >= max}>
        <Icon name="plus" size={18} color={Brand.ink} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: Radius.md,
    backgroundColor: Brand.card,
  },
  btn: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: Brand.lineSoft },
  disabled: { opacity: 0.35 },
  value: { minWidth: 26, textAlign: 'center' },
});
