import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { theme } from "../theme";
import Card from "../components/Card";
import { InvestmentWithId, listenInvestments, deleteInvestment } from "../services/investments";

export default function InvestmentsScreen({ navigation }: any) {
  const [items, setItems] = useState<InvestmentWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = listenInvestments(
      (list) => {
        setItems(list);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, []);

  function confirmDelete(id: string) {
    Alert.alert("Excluir", "Deseja excluir este investimento?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteInvestment(id);
          } catch {
            Alert.alert("Erro", "Não foi possível excluir.");
          }
        },
      },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg, padding: theme.space(2) }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.space(2) }}>
        <Text style={{ color: theme.colors.text, fontSize: 20, fontWeight: "700" }}>Investimentos</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("AddInvestment")}
          style={{
            backgroundColor: theme.colors.primary,
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: theme.radii.pill,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Ionicons name="add" size={18} color="#000" />
          <Text style={{ color: "#000", fontWeight: "800" }}>Novo</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <Card>
          <Text style={{ color: theme.colors.subtext }}>Carregando...</Text>
        </Card>
      ) : items.length === 0 ? (
        <Card>
          <Text style={{ color: theme.colors.subtext }}>
            Nenhum investimento ainda. Toque em <Text style={{ fontWeight: "700", color: theme.colors.text }}>Novo</Text> para adicionar.
          </Text>
        </Card>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(it) => it.id}
          contentContainerStyle={{ paddingBottom: theme.space(8) }}
          ItemSeparatorComponent={() => <View style={{ height: theme.space(1) }} />}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate("EditInvestment", {
                  id: item.id,
                  titulo: item.titulo,
                  valor: item.valor,
                  categoria: item.categoria,
                  data: item.data,
                })
              }
            >
              <Card>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={{ color: theme.colors.text, fontWeight: "700" }}>{item.titulo}</Text>
                    <Text style={{ color: theme.colors.subtext }}>
                      {item.categoria} · {item.data || "sem data"}
                    </Text>
                    <Text style={{ color: theme.colors.text, marginTop: 4 }}>
                      R$ {item.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </Text>
                  </View>

                  <TouchableOpacity onPress={() => confirmDelete(item.id)} hitSlop={10}>
                    <Ionicons name="trash-outline" size={20} color={theme.colors.danger} />
                  </TouchableOpacity>
                </View>
              </Card>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}