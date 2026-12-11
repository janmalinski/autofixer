import { StyleSheet, View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Font, Radius } from '@/shared/theme/brand';
import { formatPrice } from '../model';
import type { Alternative } from '../model/types';

export function AlternativeCard({ item, basePrice }: { item: Alternative; basePrice: number }) {
  const diff = item.price - basePrice;
  const pricier = diff > 0;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          {item.recommended && (
            <View style={styles.recoChip}>
              <Icon name="bolt" size={11} color={Brand.orange} />
              <AppText style={styles.recoText}>mechanicy polecają</AppText>
            </View>
          )}
          <AppText variant="h3">{item.brand}</AppText>
          <AppText variant="small">{item.number}</AppText>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <AppText variant="h2">{formatPrice(item.price)}</AppText>
          <AppText variant="tiny" color={pricier ? Brand.fire : Brand.green}>
            {pricier ? '+' : ''}
            {formatPrice(Math.abs(diff))} vs ta część
          </AppText>
        </View>
      </View>
      <View style={styles.rows}>
        {item.highlights.map((h) => (
          <View key={h.label} style={styles.row}>
            <AppText variant="small" style={{ flex: 1 }}>
              {h.label}
            </AppText>
            <AppText variant="smallBold">{h.value}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: Brand.line,
    borderRadius: Radius.md,
    padding: 14,
    backgroundColor: Brand.card,
    gap: 10,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  recoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: Brand.orangeSoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.pill,
    marginBottom: 6,
  },
  recoText: { fontFamily: Font.bold, fontSize: 10.5, color: Brand.orange },
  rows: { gap: 6, borderTopWidth: 1, borderTopColor: Brand.lineSoft, paddingTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
});
