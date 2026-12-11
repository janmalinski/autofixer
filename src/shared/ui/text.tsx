import { StyleSheet, Text, type TextProps } from 'react-native';

import { Brand, Font } from '@/shared/theme/brand';

type Variant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodyBold'
  | 'small'
  | 'smallBold'
  | 'tiny'
  | 'label'
  | 'price';

export type AppTextProps = TextProps & {
  variant?: Variant;
  color?: string;
};

export function AppText({ style, variant = 'body', color, ...rest }: AppTextProps) {
  return <Text style={[styles[variant], color ? { color } : null, style]} {...rest} />;
}

const styles = StyleSheet.create({
  h1: { fontFamily: Font.extrabold, fontSize: 19, lineHeight: 25, color: Brand.ink },
  h2: { fontFamily: Font.bold, fontSize: 16, lineHeight: 22, color: Brand.ink },
  h3: { fontFamily: Font.bold, fontSize: 14, lineHeight: 19, color: Brand.ink },
  body: { fontFamily: Font.medium, fontSize: 14, lineHeight: 21, color: Brand.inkSoft },
  bodyBold: { fontFamily: Font.semibold, fontSize: 14, lineHeight: 21, color: Brand.ink },
  small: { fontFamily: Font.medium, fontSize: 12.5, lineHeight: 18, color: Brand.inkSoft },
  smallBold: { fontFamily: Font.bold, fontSize: 12.5, lineHeight: 18, color: Brand.ink },
  tiny: { fontFamily: Font.semibold, fontSize: 11, lineHeight: 15, color: Brand.inkFaint },
  label: { fontFamily: Font.bold, fontSize: 12, lineHeight: 16, color: Brand.ink, letterSpacing: 0.3 },
  price: { fontFamily: Font.extrabold, fontSize: 22, lineHeight: 26, color: Brand.ink },
});
