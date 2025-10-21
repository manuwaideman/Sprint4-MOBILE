import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from "react-native";
import { theme } from "../theme";

type Props = {
  onLoginSuccess: (email: string) => Promise<void> | void;
};

export default function LoginScreen({ onLoginSuccess }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const validEmail = (v: string) => /\S+@\S+\.\S+/.test(v);

  const handleLogin = async () => {
    if (!validEmail(email)) {
      Alert.alert("E-mail inválido", "Digite um e-mail válido (ex.: manu@inova.com).");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Senha inválida", "A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    setLoading(true);
    // simulação de delay
    setTimeout(async () => {
      setLoading(false);
      await onLoginSuccess(email);
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.colors.bg }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 }}>
        <Image
          source={require("../../assets/inova.png")}
          style={{ width: 240, height: 90, resizeMode: "contain", marginBottom: 36 }}
        />

        <Text style={{ color: theme.colors.text, fontSize: 22, fontWeight: "700", marginBottom: 8 }}>
          Entrar
        </Text>
        <Text style={{ color: theme.colors.subtext, textAlign: "center", marginBottom: 20 }}>
          Acesse sua carteira com e-mail e senha (simulado).
        </Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={theme.colors.placeholder}
          style={{
            width: "100%",
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: theme.radii.lg,
            paddingVertical: 12,
            paddingHorizontal: 16,
            color: theme.colors.text,
            backgroundColor: theme.colors.card,
            marginBottom: 12,
          }}
        />

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Senha"
          secureTextEntry
          placeholderTextColor={theme.colors.placeholder}
          style={{
            width: "100%",
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: theme.radii.lg,
            paddingVertical: 12,
            paddingHorizontal: 16,
            color: theme.colors.text,
            backgroundColor: theme.colors.card,
            marginBottom: 20,
          }}
        />

        <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          style={{
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radii.lg,
            paddingVertical: 14,
            width: "100%",
            alignItems: "center",
            opacity: loading ? 0.7 : 1,
          }}
        >
          <Text style={{ color: "#000", fontWeight: "800", fontSize: 16 }}>
            {loading ? "Entrando..." : "Entrar"}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}