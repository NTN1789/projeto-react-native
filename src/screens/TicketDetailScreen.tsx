import React, { useMemo, useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { closeTicket, getTicket } from "../db/ticketsRepo";
import { TicketStatus } from "../types";

const CLOSE_STATUSES: Exclude<TicketStatus, "ABERTO">[] = ["ENCERRADO", "IMPROCEDENTE", "CANCELADO"];

function getPlaceholder(status: Exclude<TicketStatus, "ABERTO">) {
  switch (status) {
    case "ENCERRADO":
      return "Descrição do encerramento";
    case "IMPROCEDENTE":
      return "Descrição da improcedência";
    case "CANCELADO":
      return "Motivo do cancelamento";
    default:
      return "Descrição";
  }
}

export default function TicketDetailScreen({ route, navigation }: any) {
  const id = Number(route.params.id);
  const ticket = useMemo(() => getTicket(id), [id]);

  const [status, setStatus] = useState<Exclude<TicketStatus, "ABERTO">>("ENCERRADO");
  const [desc, setDesc] = useState("");

  if (!ticket) return <View style={{ padding: 16 }}><Text>Ticket não encontrado.</Text></View>;

  const isClosed = ticket.status !== "ABERTO";

  return (
    <View style={{ flex: 1, padding: 16, gap: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>#{ticket.id} • {ticket.title}</Text>
      <Text>Detalhes: {ticket.details}</Text>
      <Text>Status: {ticket.status}</Text>

      {isClosed ? (
        <>
          <Text>Encerrado em: {ticket.closedAt ? new Date(ticket.closedAt).toLocaleString() : "-"}</Text>
          <Text>Motivo/Descrição: {ticket.closeDescription ?? "-"}</Text>
        </>
      ) : (
        <>
          <Text style={{ marginTop: 10, fontWeight: "700" }}>Encerrar Ticket</Text>

          <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
            {CLOSE_STATUSES.map((s) => (
              <Button key={s} title={s} onPress={() => setStatus(s)} />
            ))}
          </View>

          <Text>Selecionado: {status}</Text>

          <TextInput
            placeholder={getPlaceholder(status)}
            value={desc}
            onChangeText={setDesc}
            multiline
            style={{ borderWidth: 1, borderRadius: 10, padding: 12, minHeight: 90 }}
          />

          <Button
            title="Salvar encerramento"
            onPress={() => {
              if (!desc.trim()) {
                Alert.alert("Atenção", `Informe: ${getPlaceholder(status)}.`);
                return;
              }
              closeTicket(ticket.id, status, desc.trim());
              navigation.goBack();
            }}
          />
        </>
      )}
    </View>
  );
}