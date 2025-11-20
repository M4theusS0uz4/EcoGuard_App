import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  StatusBar,
  Image,
} from "react-native";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

// --- Configurações de Cores ---
const PRIMARY_BLUE = "#007BA7";
const LIGHT_BACKGROUND = "#E8F5FF";
const TEXT_DARK = "#333333";
const TEXT_GRAY = "#555555";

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
      // --- JSON de Exemplo (para PREFEITURA) ---
      const EXEMPLO_ECOS = [
        {
          id: 1,
          name: "Boia Rio Jundiaí",
          city: "Indaiatuba",
          location: "Rio",
          createdAt: "2025-01-20T12:00:00.000Z",
        },
        {
          id: 2,
          name: "Boia Represa do Mirim",
          city: "Indaiatuba",
          location: "Represa",
          createdAt: "2025-01-22T15:23:00.000Z",
        },
        {
          id: 3,
          name: "Boia Lago Parque Ecológico",
          city: "Indaiatuba",
          location: "Lago",
          createdAt: "2025-01-23T10:10:00.000Z",
        },
      ];

      let data;

      // 🔵 SE FOR PREFEITURA → USA APENAS os dados de Indaiatuba
      if (user?.role === "PREFEITURA") {
        data = EXEMPLO_ECOS;
      } else {
        // 🔵 USUÁRIO NORMAL OU INDÚSTRIA → Busca na API
        const response = await api.get("/ecos/1");
        data = response.data;
      }
      setEcos(data);
    } catch (error) {
      console.log("Erro ao buscar ecos:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEcos();
  }, []);

  const renderItem = ({ item }: { item: Eco }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("DetailEco", { id: item.id })}
    >
      <View style={styles.cardImageContainer}>
        <Image
          source={require("../../assets/img_boia-removebg.png")}
          style={styles.cardImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.city}>{`${item.city} (${item.location})`}</Text>
        <Text style={styles.info}>
          Registrada em:{" "}
          {new Date(item.createdAt).toLocaleDateString("pt-BR")}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={PRIMARY_BLUE} />
        <Text style={{ color: PRIMARY_BLUE, marginTop: 10 }}>
          Carregando boias...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={LIGHT_BACKGROUND} />

      <Text style={styles.title}>Monitoramento</Text>
      <Text style={styles.subtitle}>Boias registradas e ativas</Text>

      <FlatList
        data={ecos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma boia encontrada.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LIGHT_BACKGROUND,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: PRIMARY_BLUE,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: TEXT_GRAY,
    marginBottom: 20,
    fontWeight: "500",
  },
  listContent: {
    paddingBottom: 40,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 16,
    borderLeftWidth: 6,
    borderLeftColor: PRIMARY_BLUE,
    shadowColor: PRIMARY_BLUE,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  cardImageContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: LIGHT_BACKGROUND,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    borderWidth: 2,
    borderColor: PRIMARY_BLUE,
  },
  cardImage: {
    width: 40,
    height: 40,
  },
  cardContent: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: PRIMARY_BLUE,
    marginBottom: 2,
  },
  city: {
    fontSize: 14,
    fontWeight: "500",
    color: TEXT_DARK,
    marginBottom: 4,
  },
  info: {
    fontSize: 12,
    color: TEXT_GRAY,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: LIGHT_BACKGROUND,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: TEXT_GRAY,
  },
});
