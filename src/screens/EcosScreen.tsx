import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import  api  from "../services/api"; // seu arquivo de axios
import { useAuth } from "../contexts/AuthContext";

interface Eco {
  id: number;
  name: string;
  city: string;
  location: string;
  createdAt: string;
}

export default function EcoScreen({ navigation }: any) {
  const { user } = useAuth();
  const [ecos, setEcos] = useState<Eco[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchEcos() {
    try {
      const response = await api.get("/ecos"); 
      setEcos(response.data);
    } catch (error) {
      console.error("Erro ao buscar boias");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEcos();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0a3c72" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Boias registradas</Text>
      <FlatList
        data={ecos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("DetalhesBoia", { id: item.id })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.info}>Cidade: {item.city}</Text>
            <Text style={styles.info}>
              Criada em: {new Date(item.createdAt).toLocaleDateString("pt-BR")}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0a3c72",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0a3c72",
  },
  info: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
