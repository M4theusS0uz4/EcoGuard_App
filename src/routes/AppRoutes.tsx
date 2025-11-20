import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import PerfilScreen from "../screens/PerfilScreen";
import EcoScreen from "../screens/EcosScreen";
import DetailEcoScreen from "../screens/DetailEcoScreen";
// Aqui você pode importar outras telas privadas (EcoScreen, PerfilScreen etc.)
const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Perfil" component={PerfilScreen} />
      <Stack.Screen name="Ecos" component={EcoScreen}/>
      <Stack.Screen name="DetailEco" component={DetailEcoScreen}/>
    </Stack.Navigator>
  );
}
