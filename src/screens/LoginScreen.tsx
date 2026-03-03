import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { useAuth } from "../auth/AuthContext";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("123");

  return (
    <View style={{ flex: 1, padding: 16, gap: 10, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Helpdesk</Text>

      <TextInput value={user} onChangeText={setUser} placeholder="Usuário"
        style={{ borderWidth: 1, borderRadius: 10, padding: 12 }} />

      <TextInput value={pass} onChangeText={setPass} placeholder="Senha" secureTextEntry
        style={{ borderWidth: 1, borderRadius: 10, padding: 12 }} />

      <Button
        title="Entrar"
        onPress={async () => {
          const ok = await signIn(user.trim(), pass);
          if (!ok) Alert.alert("Erro", "Usuário/senha inválidos (admin/123).");
        }}
      />
    </View>
  );
}