import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { Card } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Font, Radius } from '@/shared/theme/brand';
import { tapLight } from '@/shared/lib/haptics';
import type { SpecGroup } from '../model/types';

const COLLAPSED_ROWS = 4;

export function SpecSection({ group }: { group: SpecGroup }) {
  const [open, setOpen] = useState(false);
  const canExpand = group.rows.length > COLLAPSED_ROWS;
  const rows = open ? group.rows : group.rows.slice(0, COLLAPSED_ROWS);
  const isAuthor = group.source === 'autofixer';

  return (
    <Card>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <AppText variant="h2">{group.title}</AppText>
          <AppText variant="small" style={{ marginTop: 2 }}>
            {group.subtitle}
          </AppText>
        </View>
        <View style={[styles.sourceChip, isAuthor ? styles.chipAuthor : styles.chipTecdoc]}>
          <Icon name={isAuthor ? 'sparkle' : 'box'} size={12} color={isAuthor ? Brand.orange : Brand.inkSoft} />
          <AppText style={[styles.chipText, { color: isAuthor ? Brand.orange : Brand.inkSoft }]}>
            {isAuthor ? 'Autofixer' : 'TecDoc'}
          </AppText>
        </View>
      </View>

      <Animated.View layout={LinearTransition.springify().damping(18)} style={styles.rows}>
        {rows.map((row, i) => (
          <Animated.View
            key={row.label}
            entering={open && i >= COLLAPSED_ROWS ? FadeIn.duration(220) : undefined}
            style={[styles.row, i === rows.length - 1 && styles.rowLast]}>
            <AppText variant="small" style={styles.rowLabel}>
              {row.label}
            </AppText>
            <AppText variant="smallBold" style={styles.rowValue}>
              {row.value}
            </AppText>
          </Animated.View>
        ))}
      </Animated.View>

      {canExpand && (
        <Pressable
          style={styles.more}
          onPress={() => {
            tapLight();
            setOpen((v) => !v);
          }}>
          <AppText variant="smallBold" color={Brand.orange}>
            {open ? 'Pokaż mniej' : `Pokaż więcej (${group.rows.length - COLLAPSED_ROWS})`}
          </AppText>
          <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
            <Icon name="chevron-down" size={16} color={Brand.orange} />
          </View>
        </Pressable>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 6 },
  sourceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  chipAuthor: { backgroundColor: Brand.orangeSoft },
  chipTecdoc: { backgroundColor: Brand.lineSoft },
  chipText: { fontFamily: Font.bold, fontSize: 10.5 },
  rows: { marginTop: 6 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Brand.lineSoft,
  },
  rowLast: { borderBottomWidth: 0 },
  rowLabel: { flex: 1 },
  rowValue: { flexShrink: 1, textAlign: 'right' },
  more: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Brand.lineSoft,
  },
});
