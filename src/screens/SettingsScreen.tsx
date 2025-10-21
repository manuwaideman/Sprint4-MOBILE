import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { theme } from "../theme";

type Props = { onSignOut: () => Promise<void> | void };

export default function SettingsScreen({ onSignOut }: Props) {
  const handleLogout = () => {
    Alert.alert("Sair", "Deseja sair da sua conta?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", style: "destructive", onPress: () => onSignOut() },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg, padding: 20, justifyContent: "space-between" }}>
      <View>
        <Text style={{ fontSize: 22, fontWeight: "700", color: theme.colors.text, marginBottom: 20 }}>
          Configurações
        </Text>
        <Text style={{ fontSize: 16, color: theme.colors.subtext, lineHeight: 22 }}>
          Gerencie preferências da sua conta.
        </Text>
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        style={{ backgroundColor: theme.colors.danger, paddingVertical: 14, borderRadius: theme.radii.lg, alignItems: "center" }}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Sair da conta</Text>
      </TouchableOpacity>
    </View>
  );
}