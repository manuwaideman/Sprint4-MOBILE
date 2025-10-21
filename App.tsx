import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StatusBar } from "expo-status-bar";

// telas
import LoginScreen from "./src/screens/LoginScreen";
import HomeScreen from "./src/screens/HomeScreen";
import PortfolioScreen from "./src/screens/PortfolioScreen";
import EducationScreen from "./src/screens/EducationScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import InvestmentsScreen from "./src/screens/InvestmentsScreen";
import AddInvestmentScreen from "./src/screens/AddInvestmentScreen";
import EditInvestmentScreen from "./src/screens/EditInvestmentScreen";

// tema / serviços
import { theme } from "./src/theme";
import { pingFirestore } from "./src/services/pingFirestore";

type User = { email: string };

export type RootStackParamList = {
  Tabs: undefined;
  Login: undefined;
  AddInvestment: undefined;
  EditInvestment: { id: string; titulo: string; valor: number; categoria: string; data: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

type TabsProps = { onSignOut: () => Promise<void> };

function AppTabs({ onSignOut }: TabsProps) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitleAlign: "center",
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.subtext,
        tabBarStyle: { borderTopColor: "#eee" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: theme.colors.bg },
        headerTitleStyle: { fontSize: 18 },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: "home-outline",
            Investments: "cash-outline",
            Portfolio: "pie-chart-outline",
            Education: "school-outline",
            Settings: "settings-outline",
          };
          const name = icons[route.name] ?? "ellipse-outline";
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Investments" component={InvestmentsScreen} options={{ title: "Investimentos" }} />
      <Tab.Screen name="Portfolio" component={PortfolioScreen} />
      <Tab.Screen name="Education" component={EducationScreen} options={{ title: "Educação" }} />
      {/* Passamos o onSignOut via render prop para evitar contextos e ciclos */}
      <Tab.Screen name="Settings">
        {() => <SettingsScreen onSignOut={onSignOut} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // ping Firestore (leitura apenas)
  useEffect(() => {
    pingFirestore();
  }, []);

  // carrega sessão local
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("@xp:user");
        if (raw) setUser(JSON.parse(raw));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signIn = async (email: string) => {
    const payload = { email };
    await AsyncStorage.setItem("@xp:user", JSON.stringify(payload));
    setUser(payload);
  };

  const signOut = async () => {
    await AsyncStorage.removeItem("@xp:user");
    setUser(null); // força re-render: volta para Login
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.bg }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="Tabs">
              {() => <AppTabs onSignOut={signOut} />}
            </Stack.Screen>
            <Stack.Screen
              name="AddInvestment"
              component={AddInvestmentScreen}
              options={{ headerShown: true, title: "Novo investimento", presentation: "modal" }}
            />
            <Stack.Screen
              name="EditInvestment"
              component={EditInvestmentScreen}
              options={{ headerShown: true, title: "Editar investimento", presentation: "modal" }}
            />
          </>
        ) : (
          <Stack.Screen name="Login">
            {() => <LoginScreen onLoginSuccess={signIn} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}