"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { 
  Brain, 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  XCircle,
  TrendingUp,
  Users,
  Zap,
  Activity,
  ArrowRight,
  Sparkles
} from "lucide-react"
import type { TriagedLead, City, Persona } from "@/lib/types"
import { triagedLeads as mockLeads, cityLabels, personaLabels, dashboardStats } from "@/lib/mock-data"

const distressColors: Record<string, string> = {
  low: "bg-success/20 text-success border-success/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  high: "bg-destructive/20 text-destructive border-destructive/30",
}

const statusColors: Record<string, string> = {
  pending: "bg-gold/20 text-gold-dark border-gold/30",
  contacted: "bg-info/20 text-info border-info/30",
  booked: "bg-success/20 text-success border-success/30",
  dismissed: "bg-muted text-muted-foreground border-border",
}

const statusLabels: Record<string, string> = {
  pending: "En attente",
  contacted: "Contacte",
  booked: "Reserve",
  dismissed: "Rejete",
}

export function AITriage() {
  const [leads, setLeads] = useState<TriagedLead[]>(mockLeads)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [personaFilter, setPersonaFilter] = useState<string>("all")
  const [cityFilter, setCityFilter] = useState<string>("all")

  const filteredLeads = leads.filter(lead => {
    const matchesStatus = statusFilter === "all" || lead.status === statusFilter
    const matchesPersona = personaFilter === "all" || lead.persona === personaFilter
    const matchesCity = cityFilter === "all" || lead.city === cityFilter
    return matchesStatus && matchesPersona && matchesCity
  })

  const urgentLeads = filteredLeads.filter(l => l.urgentHandoff)
  const pendingLeads = filteredLeads.filter(l => l.status === "pending")

  const updateLeadStatus = (leadId: string, newStatus: string) => {
    setLeads(prev => prev.map(l => 
      l.id === leadId ? { ...l, status: newStatus as TriagedLead["status"] } : l
    ))
  }

  return (
    <div className="space-y-4">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50 bg-gradient-to-br from-gold/10 to-gold/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold text-gold-dark">{dashboardStats.totalLeads}</p>
              </div>
              <div className="p-3 bg-gold/20 rounded-full">
                <Users className="h-6 w-6 text-gold-dark" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              <span>+12% cette semaine</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-gradient-to-br from-navy/10 to-navy/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Leads Qualifies</p>
                <p className="text-3xl font-bold text-navy">{dashboardStats.qualifiedLeads}</p>
              </div>
              <div className="p-3 bg-navy/20 rounded-full">
                <Brain className="h-6 w-6 text-navy" />
              </div>
            </div>
            <Progress value={(dashboardStats.qualifiedLeads / dashboardStats.totalLeads) * 100} className="h-1.5 mt-3" />
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((dashboardStats.qualifiedLeads / dashboardStats.totalLeads) * 100)}% du total
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-gradient-to-br from-success/10 to-success/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taux Conversion</p>
                <p className="text-3xl font-bold text-success">{dashboardStats.conversionRate}%</p>
              </div>
              <div className="p-3 bg-success/20 rounded-full">
                <Activity className="h-6 w-6 text-success" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              <span>+45% vs mois dernier</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/50 bg-gradient-to-br from-destructive/10 to-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cas Urgents</p>
                <p className="text-3xl font-bold text-destructive">{dashboardStats.urgentCases}</p>
              </div>
              <div className="p-3 bg-destructive/20 rounded-full animate-pulse">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
            </div>
            <p className="text-xs text-destructive mt-2 font-medium">
              Action immediate requise
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Urgent Cases Alert */}
      {urgentLeads.length > 0 && (
        <Card className="border-2 border-destructive bg-destructive/5">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5 animate-pulse" />
              Transfert Humain Requis - {urgentLeads.length} cas urgent{urgentLeads.length > 1 ? "s" : ""}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="space-y-3">
              {urgentLeads.map(lead => (
                <div 
                  key={lead.id}
                  className="flex items-center justify-between p-3 bg-card rounded-lg border border-destructive/30"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-destructive">
                      <AvatarFallback className="bg-destructive/20 text-destructive font-medium">
                        {lead.patientName.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{lead.patientName}</p>
                      <p className="text-sm text-muted-foreground">{lead.aiSummary}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="destructive" className="gap-1">
                      <Phone className="h-4 w-4" />
                      Appeler Maintenant
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="text-sm font-medium">Filtrer les leads IA:</span>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px] bg-background">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                {Object.entries(statusLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={personaFilter} onValueChange={setPersonaFilter}>
              <SelectTrigger className="w-[180px] bg-background">
                <SelectValue placeholder="Persona" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les profils</SelectItem>
                {(Object.keys(personaLabels) as Persona[]).map(persona => (
                  <SelectItem key={persona} value={persona}>{personaLabels[persona]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={cityFilter} onValueChange={setCityFilter}>
              <SelectTrigger className="w-[150px] bg-background">
                <SelectValue placeholder="Ville" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les villes</SelectItem>
                {(Object.keys(cityLabels) as City[]).map(city => (
                  <SelectItem key={city} value={city}>{cityLabels[city]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Badge variant="secondary" className="bg-navy/10 text-navy ml-auto">
              {filteredLeads.length} lead{filteredLeads.length !== 1 ? "s" : ""}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Leads Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredLeads.map(lead => {
          const initials = lead.patientName.split(" ").map(n => n[0]).join("")
          
          return (
            <Card 
              key={lead.id} 
              className={`border-border/50 transition-all hover:shadow-md ${
                lead.urgentHandoff ? "border-l-4 border-l-destructive" : ""
              }`}
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className={`h-12 w-12 border-2 ${lead.urgentHandoff ? "border-destructive" : "border-gold/30"}`}>
                      <AvatarFallback className={`font-medium ${lead.urgentHandoff ? "bg-destructive/20 text-destructive" : "bg-navy text-white"}`}>
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        {lead.patientName}
                        {lead.urgentHandoff && (
                          <AlertTriangle className="h-4 w-4 text-destructive" />
                        )}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{cityLabels[lead.city]}</span>
                        <span className="text-border">|</span>
                        <span>{lead.age === "adult" ? "Adulte" : "Enfant"}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge className={statusColors[lead.status]}>
                      {statusLabels[lead.status]}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(lead.triageTimestamp).toLocaleTimeString("fr-FR", {
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </span>
                  </div>
                </div>
              </CardHeader>
              
              <Separator />
              
              <CardContent className="p-4 space-y-3">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-navy/10 text-navy border-navy/20">
                    {personaLabels[lead.persona]}
                  </Badge>
                  <Badge variant="outline" className="bg-gold/10 text-gold-dark border-gold/20">
                    Score: {lead.leadScore}
                  </Badge>
                  <Badge className={distressColors[lead.emotionalDistressLevel]}>
                    Detresse: {lead.emotionalDistressLevel === "high" ? "Elevee" : lead.emotionalDistressLevel === "medium" ? "Moyenne" : "Faible"}
                  </Badge>
                </div>

                {/* AI Summary */}
                <div className="p-3 bg-muted/50 rounded-lg border border-border/50">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <Brain className="h-3 w-3 text-gold" />
                    <span className="font-medium">Resume IA</span>
                  </div>
                  <p className="text-sm">{lead.aiSummary}</p>
                </div>

                {/* WhatsApp Preview */}
                <div className="p-3 bg-success/5 rounded-lg border border-success/20">
                  <div className="flex items-center gap-2 text-xs text-success mb-1">
                    <MessageCircle className="h-3 w-3" />
                    <span className="font-medium">Apercu WhatsApp</span>
                  </div>
                  <p className="text-sm italic text-muted-foreground">{`"${lead.whatsappPreview}"`}</p>
                </div>

                {/* Recommended Action */}
                <div className="p-3 bg-info/5 rounded-lg border border-info/20">
                  <div className="flex items-center gap-2 text-xs text-info mb-1">
                    <Zap className="h-3 w-3" />
                    <span className="font-medium">Action Recommandee</span>
                  </div>
                  <p className="text-sm font-medium">{lead.recommendedAction}</p>
                </div>

                {/* Actions */}
                {lead.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <Button 
                      className="flex-1 bg-success hover:bg-success/90 text-white"
                      onClick={() => updateLeadStatus(lead.id, "contacted")}
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Contacter
                    </Button>
                    <Button 
                      className="flex-1 bg-navy hover:bg-navy-light text-white"
                      onClick={() => updateLeadStatus(lead.id, "booked")}
                    >
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Reserver
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-border"
                      onClick={() => updateLeadStatus(lead.id, "dismissed")}
                    >
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Persona Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dashboardStats.personaBreakdown.map(({ persona, count }) => (
          <Card key={persona} className="border-border/50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <Badge variant="outline" className="bg-navy/10 text-navy border-navy/20">
                  {personaLabels[persona]}
                </Badge>
                <span className="text-2xl font-bold text-foreground">{count}</span>
              </div>
              <Progress 
                value={(count / dashboardStats.totalLeads) * 100} 
                className="h-2"
              />
              <p className="text-xs text-muted-foreground mt-2">
                {Math.round((count / dashboardStats.totalLeads) * 100)}% des leads
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* City Breakdown */}
      <Card className="border-border/50">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold" />
            Performance par Ville
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dashboardStats.cityBreakdown.map(({ city, leads, bookings }) => (
              <div 
                key={city}
                className="p-4 bg-muted/30 rounded-lg border border-border/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{cityLabels[city]}</span>
                  <Badge variant="secondary" className="bg-success/20 text-success">
                    {Math.round((bookings / leads) * 100)}%
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Leads:</span>
                    <span className="ml-1 font-medium">{leads}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="text-muted-foreground">Reserves:</span>
                    <span className="ml-1 font-medium text-success">{bookings}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
