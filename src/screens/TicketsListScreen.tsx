import React, { useCallback } from "react";
import { FlatList, Pressable, Text, View, RefreshControl } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { listTickets } from "../db/ticketsRepo";
import { Ticket } from "../types";

const STATUS_META: Record<string, { label: string; color: string; icon: any }> = {
  ABERTO: { label: "Aberto", color: "#2563EB", icon: "time-outline" },
  ENCERRADO: { label: "Encerrado", color: "#16A34A", icon: "checkmark-circle-outline" },
  IMPROCEDENTE: { label: "Improcedente", color: "#F59E0B", icon: "alert-circle-outline" },
  CANCELADO: { label: "Cancelado", color: "#DC2626", icon: "close-circle-outline" },
};

function deadlineTag(deadlineISO: string) {
  const d = new Date(deadlineISO);
  const today = new Date();
  const startToday = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const startD = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round((startD - startToday) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return { text: "Atrasado", color: "#DC2626" };
  if (diffDays === 0) return { text: "Vence hoje", color: "#F59E0B" };
  return { text: `Em ${diffDays}d`, color: "#6B7280" };
}

export default function TicketsListScreen({ navigation }: any) {
  const [data, setData] = React.useState<Ticket[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);

  const load = useCallback(() => {
    setData(listTickets()); // já vem ORDER BY openedAt DESC no repo
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    try {
      load();
    } finally {
      setRefreshing(false);
    }
  }, [load]);

  return (
    <View style={{ flex: 1, padding: 12, backgroundColor: "#F9FAFB" }}>
      <FlatList
        data={data}
        keyExtractor={(t) => String(t.id)}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => {
          const meta = STATUS_META[item.status] ?? STATUS_META.ABERTO;
          const prazo = deadlineTag(item.deadline);

          return (
            <Pressable
              onPress={() => navigation.navigate("TicketDetail", { id: item.id })}
              style={{
                borderWidth: 1,
                borderColor: "#E5E7EB",
                backgroundColor: "#fff",
                borderRadius: 14,
                padding: 14,
              }}
            >
          
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
                  <Ionicons name={meta.icon} size={20} color={meta.color} />
                  <Text style={{ fontWeight: "800", fontSize: 15, flex: 1 }} numberOfLines={1}>
                    #{item.id} • {item.title}
                  </Text>
                </View>

                <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
              </View>

              <View style={{ flexDirection: "row", gap: 8, marginTop: 10 }}>
                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                    backgroundColor: meta.color + "22",
                  }}
                >
                  <Text style={{ color: meta.color, fontWeight: "700" }}>{meta.label}</Text>
                </View>

                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                    backgroundColor: prazo.color + "22",
                  }}
                >
                  <Text style={{ color: prazo.color, fontWeight: "700" }}>{prazo.text}</Text>
                </View>
              </View>

              <View style={{ marginTop: 10, gap: 2 }}>
                <Text style={{ color: "#374151" }}>
                  Abertura: {new Date(item.openedAt).toLocaleString()}
                </Text>
                <Text style={{ color: "#374151" }}>
                  Prazo: {new Date(item.deadline).toLocaleDateString()}
                </Text>
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
}