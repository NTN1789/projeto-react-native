import React, { useCallback, useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import PieChart from "../components/PieChart";
import TopCarousel from "../components/TopCarousel";
import { listTickets } from "../db/ticketsRepo";
import { Ticket, TicketStatus } from "../types";

const STATUS_COLORS: Record<TicketStatus, string> = {
  ABERTO: "#3B82F6",
  ENCERRADO: "#10B981",
  IMPROCEDENTE: "#F59E0B",
  CANCELADO: "#EF4444",
};

const STATUS_LABEL: Record<TicketStatus, string> = {
  ABERTO: "Abertos",
  ENCERRADO: "Encerrados",
  IMPROCEDENTE: "Improcedentes",
  CANCELADO: "Cancelados",
};

function minutesBetween(aISO: string, bISO: string) {
  const a = new Date(aISO).getTime();
  const b = new Date(bISO).getTime();
  return Math.max(0, Math.round((b - a) / 60000));
}

type ClosedTicket = Ticket & { closedAt: string };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        padding: 14,
        gap: 10,
      }}
    >
      <Text style={{ fontWeight: "900" }}>{title}</Text>
      {children}
    </View>
  );
}

export default function DashboardScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const reload = useCallback(() => setTickets(listTickets()), []);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const total = tickets.length;

  const counts = useMemo(() => {
    const base: Record<TicketStatus, number> = {
      ABERTO: 0,
      ENCERRADO: 0,
      IMPROCEDENTE: 0,
      CANCELADO: 0,
    };
    for (const t of tickets) base[t.status] += 1;
    return base;
  }, [tickets]);

  const closedTickets = useMemo(
    () => tickets.filter((t) => t.status !== "ABERTO" && !!t.closedAt) as ClosedTicket[],
    [tickets]
  );

  const avgCloseMinutes = useMemo(() => {
    if (closedTickets.length === 0) return 0;
    const sum = closedTickets.reduce((acc, t) => acc + minutesBetween(t.openedAt, t.closedAt), 0);
    return Math.round(sum / closedTickets.length);
  }, [closedTickets]);

  const topFastestClosed = useMemo(() => {
    return [...closedTickets]
      .map((t) => ({ ...t, _mins: minutesBetween(t.openedAt, t.closedAt) }))
      .sort((a, b) => a._mins - b._mins)
      .slice(0, 5)
      .map(({ _mins, ...rest }) => rest);
  }, [closedTickets]);

  const pieData = useMemo(() => {
    const keys: TicketStatus[] = ["ABERTO", "ENCERRADO", "IMPROCEDENTE", "CANCELADO"];
    return keys.map((status) => ({
      value: counts[status],
      color: STATUS_COLORS[status],
    }));
  }, [counts]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 14, backgroundColor: "#F9FAFB" }}>
      <Text style={{ fontSize: 22, fontWeight: "900" }}>Dashboard</Text>

 
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Card title="Total">
            <Text style={{ fontSize: 26, fontWeight: "900" }}>{total}</Text>
            <Text style={{ color: "#6B7280" }}>tickets no sistema</Text>
          </Card>
        </View>

        <View style={{ flex: 1 }}>
          <Card title="Média de encerramento">
            <Text style={{ fontSize: 26, fontWeight: "900" }}>{avgCloseMinutes} min</Text>
            <Text style={{ color: "#6B7280" }}>considerando fechados</Text>
          </Card>
        </View>
      </View>

      <Card title="Distribuição por status">
        <View style={{ alignItems: "center", marginTop: 6 }}>
          <PieChart data={pieData} size={220} strokeWidth={28} centerLabel="Total" />
        </View>

        <View style={{ gap: 10, marginTop: 10 }}>
          {(["ABERTO", "ENCERRADO", "IMPROCEDENTE", "CANCELADO"] as TicketStatus[]).map((status) => (
            <View
              key={status}
              style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: STATUS_COLORS[status],
                  }}
                />
                <Text style={{ fontWeight: "700" }}>{STATUS_LABEL[status]}</Text>
              </View>

              <Text style={{ fontWeight: "900" }}>{counts[status]}</Text>
            </View>
          ))}
        </View>
      </Card>

  
      <Card title="Top 5 encerrados mais rápidos">
        {topFastestClosed.length === 0 ? (
          <Text style={{ color: "#6B7280" }}>Nenhum ticket encerrado ainda.</Text>
        ) : (
          <TopCarousel
            tickets={topFastestClosed}
            getMinutes={(t) => (t.closedAt ? minutesBetween(t.openedAt, t.closedAt) : 0)}
          />
        )}
      </Card>
    </ScrollView>
  );
}