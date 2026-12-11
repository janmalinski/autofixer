import { Image } from 'expo-image';
import { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { tapLight } from '@/shared/lib/haptics';
import { Brand, Font, Shadow } from '@/shared/theme/brand';
import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';

import { featureAssets } from '../model';
import type { KeyFeature } from '../model/types';
import { FeatureIcon } from './feature-icon';

function FeatureCard({ feature, width }: { feature: KeyFeature; width: number }) {
  const [open, setOpen] = useState(false);
  const teaser = featureAssets[feature.id]?.teaser;

  return (
    <View style={[styles.card, { width }]}>
      <View style={styles.teaser}>
        {teaser ? (
          <Image source={teaser} style={StyleSheet.absoluteFill} contentFit="cover" />
        ) : (
          <View style={[StyleSheet.absoluteFill, styles.teaserFallback]} />
        )}
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <FeatureIcon id={feature.id} size={20} color={Brand.navy} />
          <AppText style={styles.label}>{feature.label}</AppText>
          <Pressable
            hitSlop={8}
            onPress={() => {
              tapLight();
              setOpen((v) => !v);
            }}
            style={styles.infoBtn}
            accessibilityLabel="Więcej informacji o parametrze">
            <Icon name="alert" size={14} color={Brand.inkFaint} />
          </Pressable>
        </View>

        {open ? (
          <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(120)}>
            <AppText variant="tiny" style={styles.description}>
              {feature.description}
            </AppText>
          </Animated.View>
        ) : null}

        <AppText style={styles.value} numberOfLines={3}>
          {feature.value}
        </AppText>
      </View>
    </View>
  );
}

export function KeyFeatures({ data }: { data: KeyFeature[] }) {
  const [rowWidth, setRowWidth] = useState(0);
  const gap = 8;
  const cardWidth = rowWidth > 0 ? (rowWidth - gap) / 2 : 0;

  const onLayout = (e: LayoutChangeEvent) => {
    setRowWidth(e.nativeEvent.layout.width);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.heading}>
        <AppText variant="h2">Kluczowe cechy produktu</AppText>
        <AppText variant="small" style={styles.subtitle}>
          Najważniejsze cechy produktu
        </AppText>
      </View>

      <View style={styles.grid} onLayout={onLayout}>
        {cardWidth > 0 &&
          data.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} width={cardWidth} />
          ))}
      </View>

      <AppText variant="tiny" style={styles.footnote}>
        Podane wartości mają charakter orientacyjny i mogą się różnić w zależności od pojazdu oraz
        warunków eksploatacji.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  heading: { gap: 2 },
  subtitle: { marginTop: 2 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  card: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Brand.line,
    backgroundColor: Brand.card,
    overflow: 'hidden',
    ...Shadow.card,
  },
  teaser: {
    width: '100%',
    aspectRatio: 3 / 1,
    backgroundColor: Brand.lineSoft,
  },
  teaserFallback: { backgroundColor: Brand.lineSoft },
  body: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  label: {
    flex: 1,
    minWidth: 0,
    fontFamily: Font.medium,
    fontSize: 10.5,
    lineHeight: 14,
    color: Brand.inkSoft,
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  infoBtn: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    color: Brand.inkSoft,
    lineHeight: 15,
  },
  value: {
    marginTop: 'auto',
    fontFamily: Font.bold,
    fontSize: 13,
    lineHeight: 17,
    color: Brand.navy,
  },
  footnote: {
    fontStyle: 'italic',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});
