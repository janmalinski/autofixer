import { useEffect, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { AppText } from '@/shared/ui/text';
import { Brand, Font } from '@/shared/theme/brand';
import { selection } from '@/shared/lib/haptics';

export const PRODUCT_SECTIONS = [
  { id: 'spec', label: 'Specyfikacja' },
  { id: 'features', label: 'Kluczowe cechy' },
  { id: 'fitment', label: 'Zastosowanie' },
  { id: 'oem', label: 'Kody OE' },
  { id: 'alternatives', label: 'Zamienniki' },
  { id: 'brand', label: 'O marce' },
  { id: 'reviews', label: 'Opinie' },
] as const;

export type SectionId = (typeof PRODUCT_SECTIONS)[number]['id'];

type Props = {
  active: SectionId | null;
  onSelect: (id: SectionId) => void;
};

export function SectionNav({ active, onSelect }: Props) {
  const scroller = useRef<ScrollViewInstance>(null);
  const tabX = useRef<Partial<Record<SectionId, number>>>({});

  useEffect(() => {
    if (!active) return;
    const x = tabX.current[active];
    if (x == null) return;
    scroller.current?.scrollTo({ x: Math.max(0, x - 24), animated: true });
  }, [active]);

  return (
    <View style={styles.bar}>
      <ScrollView
        ref={scroller}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {PRODUCT_SECTIONS.map((section) => {
          const selected = section.id === active;
          return (
            <Pressable
              key={section.id}
              onLayout={(e) => {
                tabX.current[section.id] = e.nativeEvent.layout.x;
              }}
              onPress={() => {
                selection();
                onSelect(section.id);
              }}
              style={[styles.tab, selected && styles.tabActive]}
              accessibilityRole="tab"
              accessibilityState={{ selected }}>
              <AppText style={[styles.label, selected && styles.labelActive]}>{section.label}</AppText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: Brand.card,
    borderBottomWidth: 1,
    borderBottomColor: Brand.line,
  },
  row: {
    paddingHorizontal: 8,
    gap: 2,
  },
  tab: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: Brand.orange },
  label: {
    fontFamily: Font.semibold,
    fontSize: 14,
    lineHeight: 18,
    color: Brand.inkFaint,
  },
  labelActive: { color: Brand.orange, fontFamily: Font.bold },
});
