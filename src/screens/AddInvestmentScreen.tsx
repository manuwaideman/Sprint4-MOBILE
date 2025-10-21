import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from "react-native";
import { theme } from "../theme";
import Card from "../components/Card";
import { addInvestment } from "../services/investments";

export default function AddInvestmentScreen({ navigation }: any) {
  const [titulo, setTitulo] = useState("");
  const [valor, setValor] = useState<string>("");
  const [categoria, setCategoria] = useState("");
  const [data, setData] = useState(""); // YYYY-MM-DD
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!titulo || !valor || !categoria) {
      Alert.alert("Campos obrigatórios", "Preencha título, valor e categoria.");
      return;
    }
    const valorNum = Number(valor.replace(",", "."));
    if (Number.isNaN(valorNum)) {
      Alert.alert("Valor inválido", "Informe um número válido (ex.: 1500.50).");
      return;
    }

    try {
      setSaving(true);
      await addInvestment({
        titulo,
        valor: valorNum,
        categoria,
        data, // pode ficar vazio, é opcional
      });
      Alert.alert("Sucesso", "Investimento adicionado!");
      navigation.goBack();
    } catch (e: any) {
      console.log(e);
      Alert.alert("Erro", "Não foi possível salvar. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: theme.colors.bg }}
    >
      <View style={{ flex: 1, padding: theme.space(2) }}>
        <Card>
          <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700", marginBottom: 12 }}>
            Novo investimento
          </Text>

          <Text style={{ color: theme.colors.subtext, marginBottom: 6 }}>Título</Text>
          <TextInput
            value={titulo}
            onChangeText={setTitulo}
            placeholder="Ex.: Tesouro Selic"
            placeholderTextColor={theme.colors.placeholder}
            style={{
              backgroundColor: theme.colors.bg,
              borderColor: theme.colors.border,
              borderWidth: 1,
              borderRadius: theme.radii.md,
              padding: 12,
              color: theme.colors.text,
            }}
          />

          <View style={{ height: theme.space(2) }} />

          <Text style={{ color: theme.colors.subtext, marginBottom: 6 }}>Valor (R$)</Text>
          <TextInput
            value={valor}
            onChangeText={setValor}
            keyboardType="decimal-pad"
            placeholder="Ex.: 1500.50"
            placeholderTextColor={theme.colors.placeholder}
            style={{
              backgroundColor: theme.colors.bg,
              borderColor: theme.colors.border,
              borderWidth: 1,
              borderRadius: theme.radii.md,
              padding: 12,
              color: theme.colors.text,
            }}
          />

          <View style={{ height: theme.space(2) }} />

          <Text style={{ color: theme.colors.subtext, marginBottom: 6 }}>Categoria</Text>
          <TextInput
            value={categoria}
            onChangeText={setCategoria}
            placeholder="Ex.: Renda Fixa / Ações / FII"
            placeholderTextColor={theme.colors.placeholder}
            style={{
              backgroundColor: theme.colors.bg,
              borderColor: theme.colors.border,
              borderWidth: 1,
              borderRadius: theme.radii.md,
              padding: 12,
              color: theme.colors.text,
            }}
          />

          <View style={{ height: theme.space(2) }} />

          <Text style={{ color: theme.colors.subtext, marginBottom: 6 }}>Data (opcional)</Text>
          <TextInput
            value={data}
            onChangeText={setData}
            placeholder="AAAA-MM-DD"
            placeholderTextColor={theme.colors.placeholder}
            autoCapitalize="none"
            style={{
              backgroundColor: theme.colors.bg,
              borderColor: theme.colors.border,
              borderWidth: 1,
              borderRadius: theme.radii.md,
              padding: 12,
              color: theme.colors.text,
            }}
          />

          <View style={{ height: theme.space(3) }} />

          <TouchableOpacity
            disabled={saving}
            onPress={handleSave}
            style={{
              backgroundColor: theme.colors.primary,
              padding: 14,
              borderRadius: theme.radii.pill,
              alignItems: "center",
              opacity: saving ? 0.6 : 1,
            }}
          >
            <Text style={{ color: "#000", fontWeight: "800" }}>
              {saving ? "Salvando..." : "Salvar"}
            </Text>
          </TouchableOpacity>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}
