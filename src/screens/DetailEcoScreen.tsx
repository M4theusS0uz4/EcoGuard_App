import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from "react-native";

interface SensorData {
  temperatura: number;
  ph: number;
  oxigenio: number;
  status: string;
  ultimaAtualizacao: string;
}

export default function DetailScoScreen () {
  const [dados, setDados] = useState<SensorData | null>(null);
  const [loading, setLoading] = useState(true);
  const EXEMPLO_JSON = {
  "temperatura": 27.4,
  "ph": 7.2,
  "oxigenio": 8.6,
  "status": "Ativa",
  "ultimaAtualizacao": "2025-10-05T20:42:00Z"
}

  // Simula requisição à API
  useEffect(() => {
    async function carregarDados() {
      try {
        // Exemplo fictício
        // const response = await fetch("https://suaapi.com/boia");
        // const data = await response.json();
        setDados(EXEMPLO_JSON);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    }

    carregarDados();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0a3c72" />
        <Text>Carregando dados da boia...</Text>
      </View>
    );
  }

  if (!dados) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Não foi possível carregar os dados.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Informações da Boia</Text>

      <View style={styles.card}>
        <Text style={styles.label}>🌡 Temperatura:</Text>
        <Text style={styles.value}>{dados.temperatura} °C</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>💧 pH:</Text>
        <Text style={styles.value}>{dados.ph}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>🫧 Oxigênio Dissolvido:</Text>
        <Text style={styles.value}>{dados.oxigenio} mg/L</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>⚙️ Status:</Text>
        <Text style={[styles.value, { color: dados.status === "Ativa" ? "green" : "red" }]}>
          {dados.status}
        </Text>
      </View>

      <Text style={styles.footer}>Última atualização: {dados.ultimaAtualizacao}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f9f9f9",
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0a3c72",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    color: "#333",
  },
  value: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0a3c72",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
    color: "#555",
  },
});
