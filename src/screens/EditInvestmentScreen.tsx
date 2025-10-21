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
import { updateInvestment, deleteInvestment } from "../services/investments";

export default function EditInvestmentScreen({ route, navigation }: any) {
  const { id, titulo: t, valor: v, categoria: c, data: d } = route.params;

  const [titulo, setTitulo] = useState<string>(t ?? "");
  const [valor, setValor] = useState<string>(String(v ?? ""));
  const [categoria, setCategoria] = useState<string>(c ?? "");
  const [data, setData] = useState<string>(d ?? "");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!titulo || !valor || !categoria) {
      Alert.alert("Campos obrigatórios", "Preencha título, valor e categoria.");
      return;
    }
    const valorNum = Number(String(valor).replace(",", "."));
    if (Number.isNaN(valorNum)) {
      Alert.alert("Valor inválido", "Informe um número válido (ex.: 1500.50).");
      return;
    }

    try {
      setSaving(true);
      await updateInvestment(id, { titulo, valor: valorNum, categoria, data });
      Alert.alert("Sucesso", "Investimento atualizado!");
      navigation.goBack();
    } catch (e) {
      console.log(e);
      Alert.alert("Erro", "Não foi possível atualizar. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  function confirmDelete() {
    Alert.alert("Excluir", "Deseja excluir este investimento?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteInvestment(id);
            navigation.goBack();
          } catch {
            Alert.alert("Erro", "Não foi possível excluir.");
          }
        },
      },
    ]);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: theme.colors.bg }}
    >
      <View style={{ flex: 1, padding: theme.space(2) }}>
        <Card>
          <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: "700", marginBottom: 12 }}>
            Editar investimento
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
              {saving ? "Salvando..." : "Salvar alterações"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={confirmDelete}
            style={{
              marginTop: theme.space(2),
              padding: 14,
              borderRadius: theme.radii.pill,
              alignItems: "center",
              backgroundColor: "#FFF2F2",
              borderWidth: 1,
              borderColor: theme.colors.danger,
            }}
          >
            <Text style={{ color: theme.colors.danger, fontWeight: "700" }}>Excluir</Text>
          </TouchableOpacity>
        </Card>
      </View>
    </KeyboardAvoidingView>
  );
}