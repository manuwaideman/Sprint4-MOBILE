import React from "react";
import { View } from "react-native";
import { theme } from "../theme";

export default function ProgressBar({ pct = 0 }: { pct?: number }) {
  const safe = Math.max(0, Math.min(100, pct));
  return (
    <View
      style={{
        height: 10,
        backgroundColor: "#e9e9e9",
        borderRadius: theme.radii.pill,
        overflow: "hidden",
      }}
    >
      <View
        style={{
          width: `${safe}%`,
          height: "100%",
          backgroundColor: theme.colors.primary,
        }}
      />
    </View>
  );
}