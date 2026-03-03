import { db } from "./db";
import { Ticket, TicketStatus } from "../types";

export function listTickets(): Ticket[] {
  return db.getAllSync<Ticket>(`SELECT * FROM tickets ORDER BY openedAt DESC`);
}

export function getTicket(id: number): Ticket | null {
  const row = db.getFirstSync<Ticket>(`SELECT * FROM tickets WHERE id = ?`, [id]);
  return row ?? null;
}

export function createTicket(title: string, details: string, deadlineISO: string) {
  const openedAt = new Date().toISOString();
  db.runSync(
    `INSERT INTO tickets (title, details, openedAt, deadline, status) VALUES (?, ?, ?, ?, 'ABERTO')`,
    [title, details, openedAt, deadlineISO]
  );
}

export function closeTicket(id: number, status: Exclude<TicketStatus, "ABERTO">, closeDescription: string) {
  const closedAt = new Date().toISOString();
  db.runSync(
    `UPDATE tickets SET status = ?, closedAt = ?, closeDescription = ? WHERE id = ?`,
    [status, closedAt, closeDescription, id]
  );
}