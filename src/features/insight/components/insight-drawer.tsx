import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Extrapolation,
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { productImages } from '@/features/product/model';
import type { KeyFeature } from '@/features/product/model/types';
import { tapLight, tapMedium } from '@/shared/lib/haptics';
import { Brand, Font, Radius, Shadow, Space } from '@/shared/theme/brand';
import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';

import { pickRandomTip } from '../model/tips';
import { FeatureBars } from './feature-bars';
import { RatingRing } from './rating-ring';

const SPRING = { damping: 20, stiffness: 180 } as const;

type Props = {
  visible: boolean;
  onClose: () => void;
  brand: string;
  rating: number;
  reviews: number;
  features: KeyFeature[];
  bearing: string;
};

export function InsightDrawer({
  visible,
  onClose,
  brand,
  rating,
  reviews,
  features,
  bearing,
}: Props) {
  const [session, setSession] = useState(() => ({
    open: false,
    tip: pickRandomTip(),
    key: 0,
  }));

  if (visible !== session.open) {
    setSession((current) => ({
      open: visible,
      tip: visible ? pickRandomTip(current.tip) : current.tip,
      key: visible ? current.key + 1 : current.key,
    }));
  }

  const tip = session.tip;
  const sessionKey = session.key;
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetHeight = Math.min(height * 0.84, height - insets.top - Space.l, 680);
  const closeThreshold = sheetHeight * 0.26;

  const translateY = useSharedValue(sheetHeight);
  const scrollY = useSharedValue(0);
  const [viewportH, setViewportH] = useState(0);
  const [contentH, setContentH] = useState(0);
  const trackInset = 6;
  const trackH = Math.max(0, viewportH - trackInset * 2 - insets.bottom);
  const scrollable = contentH > viewportH + 8;
  const thumbH = scrollable ? Math.min(trackH, Math.max(36, (trackH / contentH) * trackH)) : 0;
  const maxOffset = Math.max(1, contentH - viewportH);
  const startY = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      tapMedium();
      translateY.set(withSpring(0, SPRING));
    } else {
      translateY.set(withTiming(sheetHeight, { duration: 260 }));
    }
  }, [visible, sheetHeight, translateY]);

  const requestClose = () => {
    tapLight();
    onClose();
  };

  const pan = Gesture.Pan()
    .onBegin(() => {
      startY.set(translateY.get());
    })
    .onUpdate((e) => {
      translateY.set(Math.max(0, startY.get() + e.translationY));
    })
    .onEnd((e) => {
      if (translateY.get() > closeThreshold || e.velocityY > 900) {
        scheduleOnRN(requestClose);
      } else {
        translateY.set(withSpring(0, SPRING));
      }
    });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.get() }] }));
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateY.get(), [0, sheetHeight], [0.55, 0], Extrapolation.CLAMP),
  }));
  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (scrollY.get() / maxOffset) * Math.max(0, trackH - thumbH) }],
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents={visible ? 'auto' : 'none'}>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={requestClose} />
      </Animated.View>

      <Animated.View style={[styles.sheet, { height: sheetHeight }, sheetStyle]}>
        <GestureDetector gesture={pan}>
          <View style={styles.grabArea}>
            <View style={styles.grabber} />
            <View style={styles.header}>
              <View style={styles.headerIcon}>
                <Icon name="sparkle" size={18} color={Brand.orange} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="h2">Analiza części</AppText>
                <AppText variant="small">Wskazówka eksperta Autofixer</AppText>
              </View>
              <Pressable style={styles.close} hitSlop={8} onPress={requestClose}>
                <Icon name="close" size={18} color={Brand.inkSoft} />
              </Pressable>
            </View>
          </View>
        </GestureDetector>

        <View style={styles.scrollWrap}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + Space.l }]}
          bounces={false}
          scrollEventThrottle={16}
          onLayout={(event) => setViewportH(event.nativeEvent.layout.height)}
          onContentSizeChange={(_, contentHeight) => setContentH(contentHeight)}
          onScroll={(event) => scrollY.set(event.nativeEvent.contentOffset.y)}>
          <Animated.View key={`tip-${sessionKey}`} entering={FadeInDown.delay(80).springify().damping(16)}>
            <View style={styles.tipCard}>
              <View style={styles.tipDot}>
                <Icon name="bolt" size={14} color="#FFFFFF" />
              </View>
              <AppText variant="bodyBold" style={styles.tipText}>
                {tip}
              </AppText>
            </View>
          </Animated.View>

          <Animated.View
            key={`stats-${sessionKey}`}
            entering={FadeInDown.delay(160).springify().damping(16)}
            style={styles.statsRow}>
            <RatingRing rating={rating} reviews={reviews} active={visible} />
            <View style={styles.statsText}>
              <AppText variant="tiny">OCENA MARKI</AppText>
              <AppText variant="h2">{brand}</AppText>
              <View style={styles.statChip}>
                <Icon name="activity" size={13} color={Brand.green} />
                <AppText variant="smallBold" color={Brand.green}>
                  {bearing}
                </AppText>
              </View>
            </View>
            <Image source={productImages.photo} style={styles.thumb} contentFit="contain" />
          </Animated.View>

          <Animated.View key={`bars-${sessionKey}`} entering={FadeInDown.delay(240).springify().damping(16)}>
            <View style={styles.barsHead}>
              <AppText variant="h3">Profil parametrów</AppText>
              <AppText variant="tiny">ocena 0–100</AppText>
            </View>
            <FeatureBars data={features} active={visible} />
          </Animated.View>

          <Animated.View key={`note-${sessionKey}`} entering={FadeInDown.delay(320).duration(300)}>
            <AppText variant="small" style={styles.note}>
              Parametry opracowane przez ekspertów Autofixer na podstawie testów i danych
              technicznych producenta.
            </AppText>
          </Animated.View>
        </ScrollView>
        {scrollable && (
          <View style={[styles.indicator, { bottom: insets.bottom + trackInset }]} pointerEvents="none">
            <Animated.View style={[styles.indicatorThumb, { height: thumbH }, thumbStyle]} />
          </View>
        )}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#0A0F16' },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Brand.bg,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    overflow: 'hidden',
    ...Shadow.bar,
  },
  scrollWrap: { flex: 1 },
  indicator: {
    position: 'absolute',
    top: 6,
    right: 5,
    width: 4,
    borderRadius: 2,
    backgroundColor: Brand.line,
  },
  indicatorThumb: {
    width: 4,
    borderRadius: 2,
    backgroundColor: Brand.inkSoft,
  },
  grabArea: {
    paddingTop: 10,
    paddingHorizontal: Space.l,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
  },
  grabber: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: Brand.line,
    marginBottom: 14,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 14 },
  headerIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Brand.orangeSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  close: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Brand.card,
    borderWidth: 1,
    borderColor: Brand.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { paddingLeft: Space.l, paddingRight: 28, gap: 16 },
  tipCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: Brand.navy,
    borderRadius: Radius.lg,
    padding: 16,
  },
  tipDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Brand.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipText: { flex: 1, color: '#F2F4F7', lineHeight: 22 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Brand.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Brand.line,
    padding: 16,
    ...Shadow.card,
  },
  statsText: { flex: 1, gap: 2 },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
    alignSelf: 'flex-start',
    backgroundColor: Brand.greenBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  thumb: { width: 58, height: 58 },
  barsHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 },
  note: { fontFamily: Font.medium, fontStyle: 'italic' },
});
