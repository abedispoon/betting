import React, { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Search, Send, Filter, MessageSquare } from "lucide-react";

import dataService from "@/services/dataService";
import { useEffect } from "react";

const AdminSupport = () => {
  interface Ticket {
    id: string;
    user: string;
    email: string;
    subject: string;
    category: string;
    status: string;
    priority: string;
    createdAt: string;
    lastUpdated: string;
  }

  interface Message {
    id: number;
    user: string;
    isClient: boolean;
    message: string;
    timestamp: string;
  }

  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [replyText, setReplyText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([]);
  const [conversation, setConversation] = useState<Message[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const tickets = await dataService.getAdminTickets();
        const conv = await dataService.getAdminConversation();
        if (!mounted) return;
        setTickets(tickets);
        setFilteredTickets(tickets);
        setSelectedTicket(tickets[0] || null);
        setConversation(conv);
      } catch (err) {
        console.error("Failed to load admin support data", err);
        if (mounted) {
          setFilteredTickets([]);
          setSelectedTicket(null);
          setConversation([]);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (!term) {
      setFilteredTickets(tickets);
      return;
    }

    const filtered = tickets.filter(
      (ticket) =>
        ticket.user.toLowerCase().includes(term) ||
        ticket.subject.toLowerCase().includes(term) ||
        ticket.id.toLowerCase().includes(term)
    );

    setFilteredTickets(filtered);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge className="bg-green-100 text-green-800">Ouvert</Badge>;
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">En attente</Badge>
        );
      case "closed":
        return <Badge className="bg-gray-100 text-gray-800">Fermé</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">Élevée</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Moyenne</Badge>;
      case "low":
        return <Badge className="bg-blue-100 text-blue-800">Basse</Badge>;
      default:
        return <Badge>{priority}</Badge>;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "payment":
        return "Paiement";
      case "betting":
        return "Paris";
      case "account":
        return "Compte";
      default:
        return category;
    }
  };

  const handleSendReply = () => {
    if (!replyText.trim()) return;

    // Here you would typically send the reply to an API
    console.log(`Sending reply to ticket ${selectedTicket.id}: ${replyText}`);

    // Clear the reply text
    setReplyText("");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Support Client</h1>

        <Tabs defaultValue="tickets" className="mb-8">
          <TabsList className="mb-4">
            <TabsTrigger value="tickets">Tickets</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="tickets">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle>Liste des tickets</CardTitle>
                  <CardDescription>
                    Gérez les demandes d'assistance des utilisateurs
                  </CardDescription>
                  <div className="mt-2">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                      <Input
                        placeholder="Rechercher un ticket..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={handleSearch}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {filteredTickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className={`p-3 rounded-md cursor-pointer transition-colors ${
                          selectedTicket.id === ticket.id
                            ? "bg-primary/10 border border-primary/20"
                            : "hover:bg-gray-100 border border-transparent"
                        }`}
                        onClick={() => setSelectedTicket(ticket)}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{ticket.user}</p>
                            <p className="text-sm text-gray-600 truncate">
                              {ticket.subject}
                            </p>
                          </div>
                          <div>{getStatusBadge(ticket.status)}</div>
                        </div>
                        <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                          <span>{ticket.id}</span>
                          <span>{formatDate(ticket.lastUpdated)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{selectedTicket.subject}</CardTitle>
                      <CardDescription>
                        Ticket #{selectedTicket.id} •{" "}
                        {getCategoryLabel(selectedTicket.category)} • Créé le{" "}
                        {formatDate(selectedTicket.createdAt)}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      {getPriorityBadge(selectedTicket.priority)}
                      {getStatusBadge(selectedTicket.status)}
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm">
                      <span className="font-medium">Client:</span>{" "}
                      {selectedTicket.user} ({selectedTicket.email})
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="max-h-[400px] overflow-y-auto">
                  <div className="space-y-4">
                    {conversation.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${
                          message.isClient ? "" : "flex-row-reverse"
                        }`}
                      >
                        <Avatar
                          className={`h-8 w-8 ${
                            message.isClient ? "" : "ml-auto"
                          }`}
                        >
                          <AvatarFallback
                            className={
                              message.isClient ? "bg-blue-100" : "bg-green-100"
                            }
                          >
                            {message.isClient ? message.user.charAt(0) : "S"}
                          </AvatarFallback>
                        </Avatar>
                        <div
                          className={`rounded-lg p-3 max-w-[80%] ${
                            message.isClient
                              ? "bg-gray-100 text-gray-800"
                              : "bg-primary text-white ml-auto"
                          }`}
                        >
                          <p className="text-xs font-medium mb-1">
                            {message.user}
                            <span className="text-xs opacity-75 ml-2">
                              {formatDate(message.timestamp)}
                            </span>
                          </p>
                          <p>{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="border-t p-4">
                  <div className="flex w-full gap-2">
                    <Textarea
                      placeholder="Tapez votre réponse ici..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="flex-grow"
                    />
                    <Button
                      onClick={handleSendReply}
                      disabled={!replyText.trim()}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Envoyer
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="faq">
            <Card>
              <CardHeader>
                <CardTitle>Gestion de la FAQ</CardTitle>
                <CardDescription>
                  Créez et modifiez les questions fréquemment posées
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">
                  Contenu de la FAQ à implémenter
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages">
            <Card>
              <CardHeader>
                <CardTitle>Messages automatiques</CardTitle>
                <CardDescription>
                  Configurez les messages envoyés automatiquement aux
                  utilisateurs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">
                  Gestion des messages automatiques à implémenter
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSupport;
