export const mockUsers = [
  {
    id: 1,
    name: "Jean Dupont",
    email: "jean@example.com",
    role: "user",
    status: "active",
    balance: 25000,
    registeredDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Marie Koné",
    email: "marie@example.com",
    role: "user",
    status: "active",
    balance: 12500,
    registeredDate: "2023-02-22",
  },
  {
    id: 3,
    name: "Ibrahim Sanogo",
    email: "ibrahim@example.com",
    role: "user",
    status: "suspended",
    balance: 5000,
    registeredDate: "2023-03-10",
  },
  {
    id: 4,
    name: "Admin Principal",
    email: "admin@centralbet.com",
    role: "admin",
    status: "active",
    balance: 50000,
    registeredDate: "2022-12-01",
  },
  {
    id: 5,
    name: "Sophie Mbala",
    email: "sophie@example.com",
    role: "user",
    status: "inactive",
    balance: 0,
    registeredDate: "2023-04-05",
  },
];

export const mockTickets = [
  {
    id: "TCK-001",
    user: "Jean Dupont",
    email: "jean@example.com",
    subject: "Problème de retrait",
    category: "payment",
    status: "open",
    priority: "high",
    createdAt: "2025-04-03T14:23:15",
    lastUpdated: "2025-04-04T09:15:22",
  },
  {
    id: "TCK-002",
    user: "Marie Koné",
    email: "marie@example.com",
    subject: "Question sur les cotes",
    category: "betting",
    status: "pending",
    priority: "medium",
    createdAt: "2025-04-02T18:45:30",
    lastUpdated: "2025-04-03T11:20:45",
  },
  {
    id: "TCK-003",
    user: "Ibrahim Sanogo",
    email: "ibrahim@example.com",
    subject: "Compte bloqué",
    category: "account",
    status: "open",
    priority: "high",
    createdAt: "2025-04-04T10:12:08",
    lastUpdated: "2025-04-04T10:12:08",
  },
  {
    id: "TCK-004",
    user: "Sophie Mbala",
    email: "sophie@example.com",
    subject: "Erreur lors du dépôt",
    category: "payment",
    status: "closed",
    priority: "low",
    createdAt: "2025-04-01T09:34:22",
    lastUpdated: "2025-04-02T14:55:10",
  },
];

export const mockConversation = [
  {
    id: 1,
    user: "Jean Dupont",
    isClient: true,
    message:
      "Bonjour, j'ai un problème avec mon retrait. J'ai fait une demande hier mais je n'ai toujours rien reçu sur mon compte Mobile Money.",
    timestamp: "2025-04-03T14:23:15",
  },
  {
    id: 2,
    user: "Support Central Bet",
    isClient: false,
    message:
      "Bonjour Jean, merci de nous contacter. Pouvez-vous me fournir le numéro de référence de votre demande de retrait ?",
    timestamp: "2025-04-03T14:45:30",
  },
  {
    id: 3,
    user: "Jean Dupont",
    isClient: true,
    message: "Oui, c'est le WD-78542369.",
    timestamp: "2025-04-03T15:02:45",
  },
  {
    id: 4,
    user: "Support Central Bet",
    isClient: false,
    message:
      "Merci pour cette information. Je vois que votre demande est en cours de traitement. Les retraits peuvent prendre jusqu'à 24h ouvrables pour être traités. Je vais contacter notre équipe financière pour accélérer le processus.",
    timestamp: "2025-04-03T15:15:10",
  },
  {
    id: 5,
    user: "Jean Dupont",
    isClient: true,
    message: "D'accord, merci. J'attends votre retour.",
    timestamp: "2025-04-03T15:20:22",
  },
  {
    id: 6,
    user: "Support Central Bet",
    isClient: false,
    message:
      "Bonne nouvelle ! Le problème a été résolu et votre retrait a été traité. Vous devriez recevoir l'argent sur votre compte dans les prochaines minutes. N'hésitez pas à nous contacter si vous avez d'autres questions.",
    timestamp: "2025-04-04T09:15:22",
  },
];

// Build a simple mockEvents array by flattening sampleEvents
import { sampleEvents } from "./events";

const safeFlag = (obj: unknown, key: string) => {
  try {
    const rec = obj as Record<string, unknown> | undefined;
    const v = rec ? rec[key] : undefined;
    return typeof v === "boolean" ? v : false;
  } catch {
    return false;
  }
};

export const mockEvents = [
  ...(sampleEvents.football || []).map((e) => ({
    id: e.id,
    homeTeam: e.homeTeam.name,
    awayTeam: e.awayTeam.name,
    league: e.league || "",
    date: e.date,
    time: e.time,
    isLive: safeFlag(e, "isLive"),
    isSimulation: safeFlag(e, "isSimulation"),
    status: safeFlag(e, "isLive") ? "live" : "scheduled",
  })),
  ...(sampleEvents.basketball || []).map((e) => ({
    id: e.id,
    homeTeam: e.homeTeam.name,
    awayTeam: e.awayTeam.name,
    league: e.league || "",
    date: e.date,
    time: e.time,
    isLive: safeFlag(e, "isLive"),
    isSimulation: safeFlag(e, "isSimulation"),
    status: safeFlag(e, "isLive") ? "live" : "scheduled",
  })),
  ...(sampleEvents.other || []).map((e) => ({
    id: e.id,
    homeTeam: e.homeTeam.name,
    awayTeam: e.awayTeam.name,
    league: e.league || "",
    date: e.date,
    time: e.time,
    isLive: safeFlag(e, "isLive"),
    isSimulation: safeFlag(e, "isSimulation"),
    status: safeFlag(e, "isLive") ? "live" : "scheduled",
  })),
];
