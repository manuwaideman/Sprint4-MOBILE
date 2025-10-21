// src/screens/HomeScreen.tsx
import React from "react";
import { View, Text, Image, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { useNavigation } from "@react-navigation/native";

import Card from "../components/Card";
import IconButton from "../components/IconButton";
import { theme } from "../theme";

const width = Dimensions.get("window").width - 32;

export default function HomeScreen() {
  const navigation = useNavigation<any>(); // 👈 necessário para navegar

  const nome = "Manoella";
  const saldo = 12850.35; // simulado
  const variacao = +2.14; // simulado
  const linhaMercado = [100, 110, 105, 120, 118, 130];

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg, padding: theme.space(2) }}>
      {/* Header com LOGO */}
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: theme.space(2), columnGap: 5 }}>
        <Image
          source={require("../../assets/inova.png")}
          style={{ width: 140, height: 64, borderRadius: 12 }}
          resizeMode="contain"
        />
        <View>
          <Text style={{ color: theme.colors.subtext }}>Bem-vindo(a) à</Text>
          <Text style={{ color: theme.colors.text, fontSize: 22, fontWeight: "700" }}>Inova Invest</Text>
        </View>
      </View>

      {/* Cartão com SAUDAÇÃO e SALDO */}
      <Card>
        <View style={{ flexDirection: "row", alignItems: "baseline", columnGap: 6 }}>
          <Text style={{ color: theme.colors.subtext }}>Olá,</Text>
          <Text style={{ color: theme.colors.text, fontSize: 21, fontWeight: "700" }}>{nome}</Text>
        </View>

        <View style={{ height: theme.space(1) }} />

        <Text style={{ color: theme.colors.subtext, fontSize: 12 }}>Valor total investido</Text>
        <Text style={{ color: theme.colors.text, fontSize: 28, fontWeight: "800" }}>
          R$ {saldo.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
        </Text>
        <Text
          style={{
            color: variacao >= 0 ? theme.colors.success : theme.colors.danger,
            fontWeight: "700",
            marginTop: 4,
          }}
        >
          {variacao >= 0 ? "▲" : "▼"} {variacao}%
        </Text>
      </Card>

      {/* Mini gráfico do “mercado” */}
      <View style={{ height: theme.space(2) }} />
      <Card>
        <Text style={{ color: theme.colors.text, fontWeight: "700", marginBottom: 8 }}>Mercado (simulado)</Text>
        <LineChart
          data={{ labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"], datasets: [{ data: linhaMercado }] }}
          width={width}
          height={180}
          withDots={false}
          withInnerLines={false}
          withOuterLines={false}
          chartConfig={{
            backgroundGradientFrom: theme.colors.card,
            backgroundGradientTo: theme.colors.card,
            decimalPlaces: 0,
            color: () => theme.colors.primary,
            labelColor: () => theme.colors.subtext,
          }}
          style={{ borderRadius: theme.radii.lg }}
        />
      </Card>

      {/* Ações rápidas */}
      <View style={{ flexDirection: "row", columnGap: 12, marginTop: theme.space(2) }}>
        <IconButton
          icon="add-circle-outline"
          label="Novo aporte"
          onPress={() => navigation.navigate("AddInvestment")}
        />
        <IconButton
          icon="school-outline"
          label="Descubra seu perfil"
          onPress={() => navigation.navigate("Education")}
        />
      </View>

      {/* Dica da IA */}
      <View style={{ marginTop: theme.space(2) }}>
        <Card>
          <Text style={{ color: theme.colors.text, fontWeight: "700", marginBottom: 6 }}>Dica da IA (demo)</Text>
          <Text style={{ color: theme.colors.subtext }}>
            A Inova AI sugere rebalancear +5% em renda fixa diante do cenário atual. Quer simular?
          </Text>
        </Card>
      </View>
    </View>
  );
}
