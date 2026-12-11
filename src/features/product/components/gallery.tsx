import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { selection } from "@/shared/lib/haptics";
import { Brand, Radius, Shadow } from "@/shared/theme/brand";
import { Icon } from "@/shared/ui/icon";
import { AppText } from "@/shared/ui/text";

import { productImages } from "../model";
import type { Product } from "../model/types";

export function Gallery({
  images,
  favorite,
  onToggleFavorite,
}: {
  images: Product["images"];
  favorite: boolean;
  onToggleFavorite: () => void;
}) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];

  const sourceFor = (kind: Product["images"][number]["kind"]) => {
    if (kind === "diagram") return productImages.diagram;
    if (kind === "brand") return productImages.brand;
    return productImages.photo;
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.thumbs}>
        {images.map((img, i) => (
          <Pressable
            key={img.id}
            onPress={() => {
              selection();
              setSelected(i);
            }}
            style={[styles.thumb, selected === i && styles.thumbActive]}
          >
            <Image
              source={sourceFor(img.kind)}
              style={styles.thumbImg}
              contentFit="contain"
            />
          </Pressable>
        ))}
      </View>

      <View style={styles.stage}>
        <Image
          source={productImages.brand}
          style={styles.brandLogo}
          contentFit="contain"
        />
        <Pressable style={styles.heart} hitSlop={8} onPress={onToggleFavorite}>
          <Icon
            name={favorite ? "heart-filled" : "heart"}
            color={favorite ? Brand.orange : Brand.inkSoft}
            size={20}
          />
        </Pressable>

        <Animated.View
          key={current.id}
          entering={FadeIn.duration(220)}
          style={styles.stageInner}
        >
          <Image
            source={sourceFor(current.kind)}
            style={styles.mainImg}
            contentFit="contain"
          />
          {current.kind === "diagram" && (
            <AppText variant="smallBold" style={styles.diagramCaption}>
              Oś przednia · z obu stron
            </AppText>
          )}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: "row", gap: 12 },
  thumbs: { gap: 10 },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderColor: Brand.line,
    backgroundColor: Brand.card,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  thumbActive: { borderColor: Brand.orange },
  thumbImg: { width: "86%", height: "86%" },
  stage: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: Radius.lg,
    backgroundColor: Brand.card,
    borderWidth: 1,
    borderColor: Brand.line,
    ...Shadow.card,
  },
  brandLogo: {
    position: "absolute",
    top: 10,
    left: 8,
    width: 75,
    height: 50,
    zIndex: 2,
  },
  stageInner: { flex: 1, alignItems: "center", justifyContent: "center" },
  mainImg: { width: "82%", height: "78%" },
  diagramCaption: { marginTop: 4 },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Brand.card,
    borderWidth: 1,
    borderColor: Brand.line,
    alignItems: "center",
    justifyContent: "center",
  },
});
