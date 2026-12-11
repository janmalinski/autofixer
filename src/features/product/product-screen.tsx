import { Fragment, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AssistantButton, InsightDrawer } from '@/features/insight';
import { tapLight } from '@/shared/lib/haptics';
import { BrandHeader } from '@/shared/navigation/brand-header';
import { Brand, Font, Radius, Space } from '@/shared/theme/brand';
import { Card, SectionHeading } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import { Stars } from '@/shared/ui/stars';
import { AppText } from '@/shared/ui/text';

import { AlternativeCard } from './components/alternative-card';
import { Badges } from './components/badges';
import { Benefits } from './components/benefits';
import { BrandSection, FitmentSection, OemSection } from './components/catalog-sections';
import { BuyBar, buyBarBodyHeight } from './components/buy-bar';
import { Gallery } from './components/gallery';
import { KeyFeatures } from './components/key-features';
import { QuantityStepper } from './components/quantity-stepper';
import { SectionNav, PRODUCT_SECTIONS, type SectionId } from './components/section-nav';
import { SpecSection } from './components/spec-section';
import { VinChecker } from './components/vin-checker';
import { formatPrice, product } from './model';

export function ProductScreen() {
  const insets = useSafeAreaInsets();

  const [favorite, setFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  const scrollRef = useRef<ScrollViewInstance>(null);
  const [sectionOffset, setSectionOffset] = useState<Partial<Record<SectionId, number>>>({});
  const [sectionsOrigin, setSectionsOrigin] = useState(0);
  const scrollTarget = useRef<number | null>(null);

  const total = product.price * quantity;
  const bearing = product.specGroups
    .flatMap((g) => g.rows)
    .find((r) => r.label === 'Rodzaj łożyskowania')?.value ?? 'Hydrołożysko';

  const toggleFavorite = () => {
    tapLight();
    setFavorite((v) => !v);
  };

  const placeSection = (id: SectionId) => (event: LayoutChangeEvent) => {
    const y = event.nativeEvent.layout.y;
    setSectionOffset((prev) => (prev[id] === y ? prev : { ...prev, [id]: y }));
  };

  const scrollToSection = (id: SectionId) => {
    const offset = sectionOffset[id];
    if (offset == null) return;
    const y = Math.max(0, sectionsOrigin + offset);
    setActiveSection(id);
    scrollTarget.current = y;
    scrollRef.current?.scrollTo({ y, animated: true });
  };

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const atEnd = contentOffset.y + layoutMeasurement.height >= contentSize.height - 2;
    if (scrollTarget.current != null) {
      const arrived = Math.abs(contentOffset.y - scrollTarget.current) < 12;
      if (arrived || atEnd) scrollTarget.current = null;
      return;
    }
    const marker = contentOffset.y + 28;
    let next: SectionId | null = null;
    for (const section of PRODUCT_SECTIONS) {
      const top = sectionOffset[section.id];
      if (top == null) continue;
      if (sectionsOrigin + top <= marker) next = section.id;
    }
    setActiveSection((current) => (current === next ? current : next));
  };

  const buyBarHeight = insets.bottom + buyBarBodyHeight;

  return (
    <View style={styles.root}>
      <BrandHeader
        cartCount={cartCount}
        favorite={favorite}
        onToggleFavorite={toggleFavorite}
        topInset={insets.top}
      />

      <SectionNav active={activeSection} onSelect={scrollToSection} />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={onScroll}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
        <View style={styles.breadcrumbs}>
          {product.breadcrumbs.map((crumb, i) => (
            <Fragment key={crumb}>
              {i > 0 && <Icon name="chevron-right" size={13} color={Brand.inkFaint} />}
              <AppText variant="tiny" numberOfLines={1}>
                {crumb}
              </AppText>
            </Fragment>
          ))}
        </View>

        <Gallery images={product.images} favorite={favorite} onToggleFavorite={toggleFavorite} />

        <View style={styles.ratingRow}>
          <View style={styles.ratingLeft}>
            <Stars rating={product.rating} size={16} />
            <AppText variant="small" color="#828282" style={styles.ratingLink}>
              {product.rating.toFixed(1)}/5.0 ({product.reviewsCount} opinii)
            </AppText>
          </View>
          <View style={styles.buyers}>
            <Icon name="flame" size={16} color={Brand.orange} />
            <AppText variant="smallBold" color="#5E5E5E">
              {product.buyersCount} osób kupiło
            </AppText>
          </View>
        </View>

        <AppText style={styles.title}>{product.name}</AppText>

        <Badges badges={product.badges} />

        <View style={styles.variantRow}>
          <AppText variant="small">
            Numer wariantu: <AppText variant="smallBold">{product.variantNumber}</AppText>
          </AppText>
          <View style={styles.seriesPill}>
            <AppText style={styles.seriesText}>{product.series.toLowerCase()}</AppText>
          </View>
        </View>

        <Card>
          <View style={styles.priceTop}>
            <View style={styles.priceBlock}>
              <AppText variant="price">{formatPrice(product.price)}</AppText>
              <AppText variant="tiny">cena za 1 szt.</AppText>
            </View>
            {product.inStock && (
              <View style={styles.stockPill}>
                <Icon name="check-circle" size={14} color={Brand.green} />
                <AppText variant="smallBold" color={Brand.green}>
                  {product.shipping}
                </AppText>
              </View>
            )}
          </View>

          <View style={styles.deliveryRow}>
            <Icon name="truck" size={16} color={Brand.inkSoft} />
            <AppText variant="small">{product.delivery}</AppText>
          </View>

          <View style={styles.qtyRow}>
            <AppText variant="bodyBold">Ilość</AppText>
            <QuantityStepper value={quantity} onChange={setQuantity} />
            <View style={styles.sumBlock}>
              <AppText variant="tiny">Razem</AppText>
              <AppText variant="h2" color={Brand.orange}>
                {formatPrice(total)}
              </AppText>
            </View>
          </View>
        </Card>
        </View>

        <View
          style={styles.sections}
          onLayout={(event) => {
            const y = event.nativeEvent.layout.y;
            setSectionsOrigin((current) => (current === y ? current : y));
          }}>
          <View onLayout={placeSection('spec')} style={styles.section}>
            {product.specGroups.map((group) => (
              <SpecSection key={group.id} group={group} />
            ))}
          </View>

          <View onLayout={placeSection('features')} style={styles.section}>
            <KeyFeatures data={product.keyFeatures} />
          </View>

          <View onLayout={placeSection('fitment')} style={styles.section}>
            <FitmentSection groups={product.fitment} />
            <VinChecker />
          </View>

          <View onLayout={placeSection('oem')} style={styles.section}>
            <OemSection codes={product.oemCodes} articleNumber={product.articleNumber} />
          </View>

          <View onLayout={placeSection('alternatives')} style={styles.section}>
            <Card>
              <SectionHeading
                title={`Zamienniki (${product.alternatives.length})`}
                subtitle="Produkty o podobnych parametrach"
                icon="layers"
              />
              <View style={styles.stack}>
                {product.alternatives.map((alt) => (
                  <AlternativeCard key={alt.id} item={alt} basePrice={product.price} />
                ))}
              </View>
            </Card>
          </View>

          <View onLayout={placeSection('brand')} style={styles.section}>
            <BrandSection name={product.brand} about={product.brandAbout} />
          </View>

          <View onLayout={placeSection('reviews')} style={styles.section}>
            <Card>
              <SectionHeading title="Opinie" subtitle="Zweryfikowane zakupy" icon="check-circle" />
              <View style={styles.reviewList}>
                {product.reviews.map((r, i) => (
                  <View
                    key={`${r.author}-${i}`}
                    style={[styles.review, i === product.reviews.length - 1 && styles.reviewLast]}>
                    <View style={styles.reviewHead}>
                      <AppText variant="smallBold">{r.author}</AppText>
                      <Stars rating={r.rating} size={13} />
                      <AppText variant="tiny" style={styles.reviewDate}>
                        {r.date}
                      </AppText>
                    </View>
                    <AppText variant="small" style={styles.reviewText}>
                      „{r.text}”
                    </AppText>
                  </View>
                ))}
              </View>
            </Card>
          </View>

          <View>
            <View style={styles.benefitsHeading}>
              <AppText variant="h1">Dlaczego AutoFixer?</AppText>
              <AppText variant="small" style={styles.benefitsSubtitle}>
                Lider innowacji w doborze części zamiennych.
              </AppText>
            </View>
            <Benefits items={product.benefits} />
          </View>
        </View>
      </ScrollView>

      <AssistantButton onPress={() => setDrawerOpen(true)} bottom={buyBarHeight + 14} />

      <BuyBar total={total} onAddToCart={() => setCartCount((c) => c + quantity)} bottomInset={insets.bottom} />

      <InsightDrawer
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        brand={product.brand}
        rating={product.rating}
        reviews={product.reviewsCount}
        features={product.keyFeatures}
        bearing={bearing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Brand.bg },
  scrollContent: { paddingBottom: 72 },
  hero: { paddingHorizontal: Space.l, paddingTop: Space.l, gap: Space.l },
  sections: { paddingHorizontal: Space.l, paddingTop: Space.xl, gap: Space.xl },
  section: { gap: Space.l },
  breadcrumbs: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  title: { fontFamily: Font.bold, fontSize: 17, lineHeight: 22, color: Brand.ink },
  ratingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ratingLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ratingLink: { textDecorationLine: 'underline' },
  buyers: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  variantRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  seriesPill: {
    backgroundColor: Brand.inkFaint,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  seriesText: { fontFamily: Font.bold, fontSize: 11, color: '#FFFFFF', letterSpacing: 0.3 },
  priceTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceBlock: { gap: 2 },
  stockPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Brand.greenBg,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Brand.lineSoft,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Brand.lineSoft,
  },
  sumBlock: { marginLeft: 'auto', alignItems: 'flex-end' },
  review: { borderBottomWidth: 1, borderBottomColor: Brand.lineSoft, paddingBottom: 14 },
  reviewLast: { borderBottomWidth: 0, paddingBottom: 0 },
  reviewHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  reviewList: { gap: 14 },
  reviewDate: { marginLeft: 'auto' },
  reviewText: { marginTop: 4 },
  stack: { gap: 10 },
  benefitsHeading: { marginBottom: Space.m },
  benefitsSubtitle: { marginTop: 2 },
});
