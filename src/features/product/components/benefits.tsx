import { StyleSheet, View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Radius } from '@/shared/theme/brand';
import type { Benefit } from '../model/types';

export function Benefits({ items }: { items: Benefit[] }) {
  return (
    <View style={styles.grid}>
      {items.map((b) => (
        <View key={b.title} style={styles.item}>
          <View style={styles.iconWrap}>
            <Icon name={b.icon} size={18} color={Brand.orange} />
          </View>
          <AppText variant="smallBold">{b.title}</AppText>
          <AppText variant="small" style={{ marginTop: 2 }}>
            {b.text}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  item: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: Brand.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Brand.line,
    padding: 14,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Brand.orangeSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
});
