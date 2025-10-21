import React from "react";
import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { theme } from "../theme";

type Props = TouchableOpacityProps & {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
};

export default function IconButton({ icon, label, style, ...rest }: Props) {
  return (
    <TouchableOpacity
      {...rest}
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.radii.xl,
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderWidth: 1,
          borderColor: theme.colors.border,
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        },
        style,
      ]}
    >
      <Ionicons name={icon} size={18} color={theme.colors.primary} />
      <Text style={{ color: theme.colors.text, fontWeight: "600" }}>{label}</Text>
    </TouchableOpacity>
  );
}