// src/screens/PortfolioScreen.tsx
import React from "react";
import { View, Text, Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import type { ChartConfig } from "react-native-chart-kit/dist/HelperTypes";

import Card from "../components/Card";
import { theme } from "../theme";

const width = Dimensions.get("window").width - 32;

const holdings = [
  { ticker: "TESOURO", pct: 45, valor: 5800 },
  { ticker: "AÇÕES", pct: 30, valor: 3900 },
  { ticker: "FII", pct: 15, valor: 1950 },
  { ticker: "INTL", pct: 10, valor: 1300 },
];

const data = {
  labels: holdings.map((h) => h.ticker),
  datasets: [{ data: holdings.map((h) => h.pct) }],
};

const chartConfig: ChartConfig = {
  backgroundGradientFrom: theme.colors.card,
  backgroundGradientTo: theme.colors.card,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(242, 183, 5, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(30, 30, 30, ${opacity})`,
};

export default function PortfolioScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg, padding: 16 }}>
      <Card>
        <Text style={{ color: theme.colors.text, fontWeight: "700", marginBottom: 8 }}>
          Alocação por classe (simulada)
        </Text>

        {/* Tipagem da lib varia por versão; usamos um type cast local para não travar a build */}
        <BarChart
          {...({
            data,
            width,
            height: 220,
            chartConfig,
            style: { borderRadius: theme.radii.lg },
          } as any)}
        />
      </Card>

      <View style={{ height: 12 }} />

      <Card>
        <Text style={{ color: theme.colors.subtext, marginBottom: 8 }}>
          Minha carteira (demo)
        </Text>
        {holdings.map((h, i) => (
          <View
            key={i}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingVertical: 10,
              borderBottomWidth: i === holdings.length - 1 ? 0 : 1,
              borderBottomColor: theme.colors.border,
            }}
          >
            <Text style={{ color: theme.colors.text, fontWeight: "600" }}>{h.ticker}</Text>
            <Text style={{ color: theme.colors.subtext }}>
              {h.pct}% — R$ {h.valor.toLocaleString("pt-BR")}
            </Text>
          </View>
        ))}
      </Card>
    </View>
  );
}