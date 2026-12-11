import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { AppText } from '@/shared/ui/text';
import { Brand, Font } from '@/shared/theme/brand';
import type { Product } from '../model/types';

function TagIcon({ color }: { color: string }) {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
      <Path
        d="M4.08268 4.08332L4.08852 4.08332M12.0102 7.82249L7.82768 12.005C7.71933 12.1135 7.59066 12.1995 7.44903 12.2582C7.3074 12.3169 7.15558 12.3472 7.00227 12.3472C6.84895 12.3472 6.69713 12.3169 6.5555 12.2582C6.41387 12.1995 6.2852 12.1135 6.17685 12.005L1.16602 6.99999L1.16602 1.16666L6.99935 1.16666L12.0102 6.17749C12.2275 6.39608 12.3494 6.69177 12.3494 6.99999C12.3494 7.30821 12.2275 7.6039 12.0102 7.82249Z"
        stroke={color}
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function StackIcon({ color }: { color: string }) {
  return (
    <Svg width={14} height={15} viewBox="0 0 14 15" fill="none">
      <Path
        d="M11.9051 3.0435C11.9044 4.0492 9.62115 4.86285 6.8054 4.86084C3.98965 4.85882 1.70762 4.04191 1.70834 3.0362M11.9051 3.0435C11.9058 2.03779 9.62376 1.22087 6.80801 1.21886C3.99226 1.21684 1.70906 2.0305 1.70834 3.0362M11.9051 3.0435L11.899 11.5415C11.8983 12.5491 9.63175 13.3608 6.79932 13.3588C3.9669 13.3568 1.70154 12.5418 1.70226 11.5342L1.70834 3.0362M11.902 7.29247C11.9013 8.30009 9.63479 9.11184 6.80236 9.10982C3.96994 9.10779 1.70458 8.29279 1.7053 7.28518"
        stroke={color}
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function Badges({ badges }: { badges: Product['badges'] }) {
  return (
    <View style={styles.wrap}>
      {badges.map((b) => {
        const bestseller = b.type === 'bestseller';
        const fg = bestseller ? '#FFFFFF' : Brand.navy;
        return (
          <View
            key={b.type}
            style={[styles.badge, { backgroundColor: bestseller ? Brand.orange : Brand.greenBg }]}>
            {bestseller ? <TagIcon color={fg} /> : <StackIcon color={fg} />}
            <AppText style={[styles.label, { color: fg }]}>{b.label}</AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  label: {
    fontFamily: Font.semibold,
    fontSize: 12,
    lineHeight: 16,
    textTransform: 'lowercase',
  },
});
