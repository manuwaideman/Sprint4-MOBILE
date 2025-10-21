import React from "react";
import { View, ViewProps } from "react-native";
import { theme } from "../theme";

export default function Card({ style, ...rest }: ViewProps) {
  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.radii.lg,
          padding: theme.space(2),
          borderWidth: 1,
          borderColor: theme.colors.border,
          ...theme.shadows.medium,
        },
        style,
      ]}
      {...rest}
    />
  );
}