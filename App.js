import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const BASE_URL = "http://2dsmoca.tech:8080/public";

export default function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCriarConta = async () => {
    if (!nome || !email || !senha) {
      setFeedback({ tipo: "erro", mensagem: "Preencha todos os campos." });
      return;
    }

    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch(`${BASE_URL}/Criar_Conta`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha }),
      });

      const data = await response.json();

      setFeedback({
        tipo: response.ok ? "sucesso" : "erro",
        mensagem:
          data.mensagem ||
          (response.ok ? "Cadastro realizado!" : "Erro ao cadastrar."),
      });

      if (response.ok) {
        setNome("");
        setEmail("");
        setSenha("");
      }
    } catch {
      setFeedback({ tipo: "erro", mensagem: "Falha na conexão." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Text style={styles.titulo}>Cadastro de Usuário</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      {feedback && (
        <View
          style={[
            styles.feedback,
            feedback.tipo === "sucesso" ? styles.sucesso : styles.erro,
          ]}
        >
          <Text style={styles.feedbackTexto}>{feedback.mensagem}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={handleCriarConta}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botaoTexto}>Cadastrar</Text>
        )}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#f4f4f4",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 32,
    color: "#1a1a1a",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 16,
  },
  botao: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  feedback: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  sucesso: {
    backgroundColor: "#d1fae5",
    borderColor: "#10b981",
    borderWidth: 1,
  },
  erro: {
    backgroundColor: "#fee2e2",
    borderColor: "#ef4444",
    borderWidth: 1,
  },
  feedbackTexto: {
    fontSize: 14,
    textAlign: "center",
    color: "#1a1a1a",
  },
});
