import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "../services/api";

const PRIMARY_COLOR = "#007BA7";
const SECONDARY_COLOR = "#00C3C0";
const BACKGROUND_COLOR = "#E8F5FF";
const TEXT_COLOR = "#333333";

interface SensorData {
  temperatura: number;
  ph: number;
  profundidade: number;
  turbidez: number;
  status: string;
  ultimaAtualizacao: string;
}

export default function DetailEcoScreen({ route }: any) {
  const [dados, setDados] = useState<SensorData | null>(null);
  const [historico, setHistorico] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const EXEMPLO_JSON: SensorData = {
    temperatura: 27.4,
    ph: 7.2,
    profundidade: 8.6,
    turbidez: 4.5,
    status: "Limpa",
    ultimaAtualizacao: "Há 5 minutos",
  };

  function definirStatus(medicao: any) {
    if (medicao.turbidity < 20 && medicao.ph >= 6.5 && medicao.ph <= 8.5) {
      return "Limpa";
    } else if (medicao.turbidity < 50) {
      return "Em alerta";
    } else {
      return "Poluída";
    }
  }

  useEffect(() => {
    async function carregarDados() {
      setLoading(true);
      try {
        const ecoId = route?.params?.id ?? 1; // fallback para 1 se não vier id
        const response = await api.get(`/measurements/${ecoId}`);

        if (response?.data && response.data.length > 0) {
          const ultima = response.data[0];

          setDados({
            temperatura: ultima.temperature,
            ph: ultima.ph,
            profundidade: ultima.quantity,
            turbidez: ultima.turbidity,
            status: definirStatus(ultima),
            ultimaAtualizacao: new Date(ultima.createdAt).toLocaleString("pt-BR"),
          });

          // Histórico sem a mais recente
          setHistorico(response.data.slice(1));
        } else {
          setDados(EXEMPLO_JSON);
          setHistorico([]);
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        setDados(EXEMPLO_JSON);
        setHistorico([]);
      } finally {
        setLoading(false);
      }
    }

    carregarDados();
    // Re-executa se o id mudar
  }, [route?.params?.id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={PRIMARY_COLOR} />
        <Text style={{ color: PRIMARY_COLOR, marginTop: 10 }}>
          Carregando dados da boia...
        </Text>
      </View>
    );
  }

  if (!dados) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={{ color: PRIMARY_COLOR }}>
          Não foi possível carregar os dados.
        </Text>
      </View>
    );
  }

  // Card de dados principais
  const DataCard = ({
    label,
    value,
    unit,
    icon,
  }: {
    label: string;
    value: string | number;
    unit: string;
    icon: string;
  }) => (
    <View style={styles.card}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <View style={styles.cardContent}>
        <Text style={styles.cardLabel}>{label}</Text>
        <Text style={styles.cardValue}>
          {value} <Text style={styles.cardUnit}>{unit}</Text>
        </Text>
      </View>
    </View>
  );

  const getStatusColor = (status: string) => {
    if (status.toLowerCase().includes("limpa")) return "#28a745";
    if (status.toLowerCase().includes("alerta")) return "#ffc107";
    return "#dc3545";
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BACKGROUND_COLOR }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/img_boia.png")}
            resizeMode="contain"
            style={styles.imageBoia}
          />
          <Text style={styles.title}>Monitoramento</Text>
          <Text style={styles.subtitle}>Detalhes em Tempo Real</Text>
        </View>

        {/* MEDIÇÃO MAIS RECENTE */}
        <View style={styles.dataContainer}>
          <DataCard label="Temperatura" value={dados.temperatura} unit="°C" icon="🌡" />
          <DataCard label="pH da Água" value={dados.ph} unit="" icon="💧" />
          <DataCard label="Turbidez" value={dados.turbidez} unit="NTU" icon="🫧" />
          <DataCard label="Profundidade" value={dados.profundidade} unit="m" icon="🌊" />

          {/* STATUS */}
          <View style={[styles.card, styles.statusCard]}>
            <Text style={styles.cardIcon}>⚙️</Text>
            <View style={styles.cardContent}>
              <Text style={styles.cardLabel}>Status Operacional:</Text>
              <Text style={[styles.statusValue, { color: getStatusColor(dados.status) }]}>
                {dados.status}
              </Text>
            </View>
          </View>
        </View>

        {/* HISTÓRICO */}
        {historico.length > 0 && (
          <View style={{ marginTop: 30 }}>
            <Text style={styles.historicoTitle}>Histórico de medições</Text>

            {historico.map((item, index) => (
              <View key={index} style={styles.historicoCard}>
                <Text style={styles.historicoText}>
                  Temperatura: {item.temperature}°C
                </Text>
                <Text style={styles.historicoText}>pH: {item.ph}</Text>
                <Text style={styles.historicoText}>
                  Turbidez: {item.turbidity} NTU
                </Text>
                <Text style={styles.historicoText}>
                  Profundidade: {item.quantity} m
                </Text>

                <Text style={styles.historicoData}>
                  {new Date(item.createdAt).toLocaleString("pt-BR")}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* FOOTER */}
        <Text style={styles.footer}>
          Última atualização:{" "}
          <Text style={styles.footerTime}>{dados.ultimaAtualizacao}</Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: BACKGROUND_COLOR,
    flexGrow: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
    paddingTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: PRIMARY_COLOR,
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: TEXT_COLOR,
    fontWeight: "400",
  },
  imageBoia: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "white",
    borderWidth: 4,
    borderColor: SECONDARY_COLOR,
  },
  dataContainer: {
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 15,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
    borderLeftWidth: 5,
    borderLeftColor: SECONDARY_COLOR,
  },
  statusCard: {
    borderLeftColor: PRIMARY_COLOR,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 14,
    color: TEXT_COLOR,
    fontWeight: "500",
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "700",
    color: PRIMARY_COLOR,
  },
  cardUnit: {
    fontSize: 14,
    color: TEXT_COLOR,
  },
  statusValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: BACKGROUND_COLOR,
  },
  /* Histórico */
  historicoTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: PRIMARY_COLOR,
    marginBottom: 10,
  },
  historicoCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: PRIMARY_COLOR,
    shadowColor: PRIMARY_COLOR,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  historicoText: {
    fontSize: 14,
    color: TEXT_COLOR,
    marginBottom: 2,
  },
  historicoData: {
    marginTop: 8,
    fontSize: 12,
    color: "#777",
  },
  footer: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 14,
    color: TEXT_COLOR,
  },
  footerTime: {
    fontWeight: "bold",
    color: PRIMARY_COLOR,
  },
});
