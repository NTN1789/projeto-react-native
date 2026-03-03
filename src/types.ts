export type TicketStatus = "ABERTO" | "ENCERRADO" | "IMPROCEDENTE" | "CANCELADO";

export type Ticket = {
  id: number;
  title: string;
  details: string;
  openedAt: string;  
  deadline: string;   
  status: TicketStatus;
  closedAt: string | null;
  closeDescription: string | null;
};