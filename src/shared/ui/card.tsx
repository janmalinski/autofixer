import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Radius, Shadow, Space } from '@/shared/theme/brand';

export function Card({
  children,
  style,
  padded = true,
}: PropsWithChildren<{ style?: ViewStyle; padded?: boolean }>) {
  return <View style={[styles.card, padded && styles.padded, style]}>{children}</View>;
}

export function SectionHeading({
  title,
  subtitle,
  icon,
}: {
  title: string;
  subtitle?: string;
  icon?: IconName;
}) {
  return (
    <View style={styles.heading}>
      {icon && (
        <View style={styles.headingIcon}>
          <Icon name={icon} color={Brand.orange} size={18} />
        </View>
      )}
      <View style={{ flex: 1 }}>
        <AppText variant="h2">{title}</AppText>
        {subtitle ? (
          <AppText variant="small" style={{ marginTop: 2 }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Brand.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Brand.line,
    ...Shadow.card,
  },
  padded: { padding: Space.l },
  heading: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Space.m },
  headingIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Brand.orangeSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
