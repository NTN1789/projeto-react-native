import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { createTicket } from "../db/ticketsRepo";

export default function NewTicketScreen({ navigation }: any) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [deadline, setDeadline] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  const handleSave = () => {
    if (!title || !details || !deadline) return;

    createTicket(
      title,
      details,
      deadline.toISOString()
    );

    navigation.navigate("Lista");
  };

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: "#F9FAFB" }}>
      <Text style={{ fontSize: 22, fontWeight: "800", marginBottom: 20 }}>
        Novo Ticket
      </Text>

    
      <Text style={{ fontWeight: "600", marginBottom: 6 }}>Título</Text>
      <TextInput
        placeholder="Digite o título"
        value={title}
        onChangeText={setTitle}
        style={{
          backgroundColor: "#fff",
          borderRadius: 10,
          padding: 12,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          marginBottom: 16,
        }}
      />

  
      <Text style={{ fontWeight: "600", marginBottom: 6 }}>Detalhes</Text>
      <TextInput
        placeholder="Descreva o problema"
        value={details}
        onChangeText={setDetails}
        multiline
        style={{
          backgroundColor: "#fff",
          borderRadius: 10,
          padding: 12,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          height: 100,
          marginBottom: 16,
          textAlignVertical: "top",
        }}
      />

    
      <Text style={{ fontWeight: "600", marginBottom: 6 }}>Prazo</Text>

      <Pressable
        onPress={() => setShowPicker(true)}
        style={{
          backgroundColor: "#fff",
          borderRadius: 10,
          padding: 12,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text>
          {deadline
            ? deadline.toLocaleDateString()
            : "Selecionar data"}
        </Text>
        <Ionicons name="calendar-outline" size={20} color="#6B7280" />
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={deadline || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          minimumDate={new Date()}
          onChange={(event, selectedDate) => {
            setShowPicker(false);
            if (selectedDate) setDeadline(selectedDate);
          }}
        />
      )}

    
      <Pressable
        onPress={handleSave}
        style={{
          marginTop: 24,
          backgroundColor: "#2563EB",
          padding: 14,
          borderRadius: 12,
          alignItems: "center",
          flexDirection: "row",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <Ionicons name="save-outline" size={18} color="#fff" />
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          SALVAR
        </Text>
      </Pressable>
    </View>
  );
}