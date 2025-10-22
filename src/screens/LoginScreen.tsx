import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { api } from '../services/api';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin() {
    try {
      const response = await api.post('/auth/login', { email, password });
      const token = response.data.access_token;

      Alert.alert('Login realizado com sucesso!');
      navigation.navigate('Home', { token });
    } catch (error) {
      Alert.alert('Erro', 'Credenciais inválidas');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EcoGuard</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  input: { width: '80%', backgroundColor: '#fff', padding: 10, marginVertical: 10, borderRadius: 8 },
  button: { backgroundColor: '#2e8b57', padding: 12, borderRadius: 8, marginTop: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
