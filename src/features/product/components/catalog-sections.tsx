import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card, SectionHeading } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Radius } from '@/shared/theme/brand';
import { productImages } from '../model';
import type { FitmentGroup, OemCode } from '../model/types';
import { tapLight } from '@/shared/lib/haptics';

export function FitmentSection({ groups }: { groups: FitmentGroup[] }) {
  return (
    <Card>
      <SectionHeading
        title="Pasuje do pojazdów"
        subtitle="Zastosowanie tej części"
        icon="car"
      />
      <View style={styles.groups}>
        {groups.map((group) => (
          <View key={group.brand} style={styles.group}>
            <View style={styles.groupHead}>
              <AppText variant="smallBold">{group.brand}</AppText>
              <AppText variant="tiny">
                {group.models.length > 0
                  ? `${group.models.length} ${group.models.length === 1 ? 'model' : 'modele'}`
                  : '1 pojazd'}
              </AppText>
            </View>
            {group.models.length > 0 ? (
              <View style={styles.chips}>
                {group.models.map((model) => (
                  <View key={model} style={styles.chip}>
                    <AppText variant="small">{model}</AppText>
                  </View>
                ))}
              </View>
            ) : (
              <AppText variant="small">Dokładny model potwierdzisz numerem VIN poniżej.</AppText>
            )}
          </View>
        ))}
      </View>
    </Card>
  );
}

export function OemSection({ codes, articleNumber }: { codes: OemCode[]; articleNumber: string }) {
  return (
    <Card>
      <SectionHeading
        title="Numery OEM"
        subtitle={`Numer katalogowy oryginału: ${articleNumber}`}
        icon="tag"
      />
      <View style={styles.chips}>
        {codes.map((code) => (
          <View key={code.code} style={styles.oemChip}>
            <AppText variant="tiny" color={Brand.inkFaint}>
              {code.brand}
            </AppText>
            <AppText variant="smallBold">{code.code}</AppText>
          </View>
        ))}
      </View>
    </Card>
  );
}

export function BrandSection({ name, about }: { name: string; about: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <View style={styles.brandHead}>
        <Image source={productImages.brand} style={styles.logo} contentFit="contain" />
        <View style={{ flex: 1 }}>
          <AppText variant="tiny">O MARCE</AppText>
          <AppText variant="h2">{name}</AppText>
        </View>
      </View>
      <AppText variant="small" numberOfLines={open ? undefined : 4} style={styles.about}>
        {about}
      </AppText>
      <Pressable
        onPress={() => {
          tapLight();
          setOpen((v) => !v);
        }}
        style={styles.more}>
        <AppText variant="smallBold" color={Brand.orange}>
          {open ? 'Zwiń' : 'Więcej o marce'}
        </AppText>
        <View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
          <Icon name="chevron-down" size={16} color={Brand.orange} />
        </View>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  groups: { gap: 14 },
  group: { gap: 8 },
  groupHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: Brand.lineSoft,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  oemChip: {
    backgroundColor: Brand.bg,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Brand.line,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 2,
  },
  brandHead: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  logo: { width: 72, height: 48 },
  about: { color: Brand.inkSoft },
  more: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Brand.lineSoft,
  },
});
