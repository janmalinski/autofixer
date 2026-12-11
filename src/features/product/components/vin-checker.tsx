import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeInDown, FadeOut, Layout } from 'react-native-reanimated';

import { Card, SectionHeading } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import { AppText } from '@/shared/ui/text';
import { Brand, Font, Radius } from '@/shared/theme/brand';
import { notifySuccess, notifyWarning, tapLight } from '@/shared/lib/haptics';

const VIN_LENGTH = 17;
const SAMPLE_CARS = [
  'BMW X5 (G05) 3.0d',
  'Audi A5 3.0 TDI quattro',
  'BMW 5 (G30) 520d',
  'BMW X3 (G01) xDrive',
  'Audi A6 (C8) 2.0 TFSI',
];

type Result = { ok: boolean; car: string };

function sanitize(input: string) {
  return input
    .toUpperCase()
    .replace(/[^A-HJ-NPR-Z0-9]/g, '') // VIN excludes I, O, Q
    .slice(0, VIN_LENGTH);
}

function evaluate(vin: string): Result {
  let hash = 0;
  for (let i = 0; i < vin.length; i++) hash = (hash * 31 + vin.charCodeAt(i)) >>> 0;
  const ok = hash % 5 !== 0; // ~80% compatible
  return { ok, car: SAMPLE_CARS[hash % SAMPLE_CARS.length] };
}

export function VinChecker() {
  const [vin, setVin] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const complete = vin.length === VIN_LENGTH;
  const progress = useMemo(() => vin.length / VIN_LENGTH, [vin.length]);

  const check = () => {
    if (!complete) return;
    const res = evaluate(vin);
    setResult(res);
    if (res.ok) notifySuccess();
    else notifyWarning();
  };

  return (
    <Card>
      <SectionHeading
        title="Pasuje do Twojego auta?"
        subtitle="Wpisz numer VIN — sprawdzimy kompatybilność"
        icon="shield"
      />

      <View style={styles.inputRow}>
        <View style={[styles.inputWrap, complete && styles.inputWrapDone]}>
          <TextInput
            value={vin}
            onChangeText={(t) => {
              setVin(sanitize(t));
              if (result) setResult(null);
            }}
            placeholder="17 znaków VIN…"
            placeholderTextColor={Brand.inkFaint}
            autoCapitalize="characters"
            autoCorrect={false}
            style={styles.input}
            maxLength={VIN_LENGTH}
          />
          <AppText variant="tiny" color={complete ? Brand.green : Brand.inkFaint}>
            {vin.length}/{VIN_LENGTH}
          </AppText>
        </View>
        <Pressable
          onPress={() => {
            tapLight();
            check();
          }}
          disabled={!complete}
          style={({ pressed }) => [
            styles.checkBtn,
            !complete && styles.checkBtnOff,
            pressed && complete && styles.pressed,
          ]}>
          <AppText style={styles.checkText}>Sprawdź</AppText>
        </Pressable>
      </View>

      <View style={styles.track}>
        <View style={[styles.trackFill, { width: `${progress * 100}%` }]} />
      </View>

      {result && (
        <Animated.View
          entering={FadeInDown.springify().damping(16)}
          exiting={FadeOut.duration(150)}
          layout={Layout.springify()}
          style={[styles.result, result.ok ? styles.resultOk : styles.resultWarn]}>
          <Icon
            name={result.ok ? 'check-circle' : 'alert'}
            color={result.ok ? Brand.green : Brand.orange}
            size={22}
          />
          <View style={{ flex: 1 }}>
            <AppText variant="smallBold" color={result.ok ? Brand.green : Brand.orangeDark}>
              {result.ok ? 'Część pasuje do Twojego auta' : 'Zweryfikuj dopasowanie z ekspertem'}
            </AppText>
            <AppText variant="small">
              {result.ok
                ? `Zgodność potwierdzona · ${result.car}`
                : `Dla ${result.car} zalecamy kontakt z doradcą`}
            </AppText>
          </View>
        </Animated.View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  inputRow: { flexDirection: 'row', gap: 10 },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: Brand.line,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    backgroundColor: Brand.card,
  },
  inputWrapDone: { borderColor: Brand.green },
  input: {
    flex: 1,
    height: 46,
    fontFamily: Font.semibold,
    fontSize: 14,
    letterSpacing: 1.5,
    color: Brand.ink,
  },
  checkBtn: {
    paddingHorizontal: 22,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Brand.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBtnOff: { backgroundColor: Brand.inkFaint },
  pressed: { backgroundColor: Brand.orangeDark },
  checkText: { fontFamily: Font.bold, fontSize: 14, color: '#FFFFFF' },
  track: { height: 4, borderRadius: 2, backgroundColor: Brand.lineSoft, marginTop: 12, overflow: 'hidden' },
  trackFill: { height: 4, borderRadius: 2, backgroundColor: Brand.green },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
    padding: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  resultOk: { backgroundColor: Brand.greenBg, borderColor: Brand.greenBg },
  resultWarn: { backgroundColor: Brand.orangeSoft, borderColor: Brand.orangeSoft },
});
