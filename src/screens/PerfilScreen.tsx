import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useAuth } from "../contexts/AuthContext";
// Importa a função de tradução
import { getPerfilDisplayName } from "../config/perfis"; // Ajuste o caminho conforme sua estrutura

export default function PerfilScreen() {
  // Assumindo que 'user' tem uma propriedade 'role' que corresponde
  // aos nomes técnicos (ex: "USER", "INDUSTRY")
  const { signOut, user } = useAuth();

  // Obtém o nome amigável do perfil usando a função de utilidade
  const perfilAmigavel = getPerfilDisplayName(user?.role);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Image
        source={require("../../assets/icon_user.png")}
        style={styles.icon}
        resizeMode="contain"
      />
      {/* Exibindo o nome de usuário (assumindo que user tem 'username') */}
      <Text style={styles.text}>Usuário: {user?.username || "N/A"}</Text>

      {/* Usando a função para exibir o nome traduzido do perfil */}
      <Text style={styles.text}>Tipo de perfil: {perfilAmigavel}</Text>

      <TouchableOpacity style={styles.button} onPress={signOut}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // ... seus estilos aqui ...
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  icon:{width: 70, height: 70},
  title: { fontSize: 24, fontWeight: "bold", color: "#0a3c72" },
  text: { fontSize: 16, marginTop: 10, color: "#333" },
  button: {
    marginTop: 20,
    backgroundColor: "#0a3c72",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
