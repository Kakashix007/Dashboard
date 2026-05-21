"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  MessageCircle, 
  Brain, 
  Shield, 
  AlertTriangle,
  Clock,
  Star,
  Heart
} from "lucide-react"
import type { Patient } from "@/lib/types"
import { cityLabels, personaLabels, phaseLabels } from "@/lib/mock-data"

interface PatientCardProps {
  patient: Patient
  onDragStart?: (e: React.DragEvent, patient: Patient) => void
  draggable?: boolean
}

export function PatientCard({ patient, onDragStart, draggable = false }: PatientCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getPersonaBadgeColor = (persona: string) => {
    switch (persona) {
      case "stress-sleep":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "adhd-learning":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "executive-performance":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getPhaseBadgeColor = (phase: string) => {
    switch (phase) {
      case "new-lead":
        return "bg-gold/20 text-gold-dark border-gold/30"
      case "discovery-consult":
        return "bg-info/20 text-info border-info/30"
      case "session-1":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "active-program":
        return "bg-success/20 text-success border-success/30"
      case "completed":
        return "bg-muted text-muted-foreground border-muted"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const initials = patient.name.split(" ").map(n => n[0]).join("")

  return (
    <>
      <Card 
        className={`cursor-pointer transition-all hover:shadow-md hover:border-gold/50 ${
          patient.urgentFlag ? "border-l-4 border-l-destructive" : ""
        } ${draggable ? "cursor-grab active:cursor-grabbing" : ""}`}
        onClick={() => setIsOpen(true)}
        draggable={draggable}
        onDragStart={(e) => onDragStart?.(e, patient)}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-10 w-10 border-2 border-gold/30">
              <AvatarFallback className="bg-navy text-white text-sm font-medium">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-semibold text-foreground truncate">{patient.name}</h4>
                {patient.urgentFlag && (
                  <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0" />
                )}
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>{cityLabels[patient.city]}</span>
                <span className="text-border">|</span>
                <span>{patient.age === "adult" ? "Adulte" : "Enfant"}</span>
              </div>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge variant="outline" className={`text-xs ${getPersonaBadgeColor(patient.persona)}`}>
                  {personaLabels[patient.persona]}
                </Badge>
                <Badge variant="outline" className="text-xs bg-navy/10 text-navy border-navy/20">
                  Score: {patient.leadScore}
                </Badge>
              </div>
            </div>
          </div>
          
          {patient.aiSummary && (
            <div className="mt-3 p-2 bg-muted/50 rounded-md border border-border/50">
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                <Brain className="h-3 w-3 text-gold" />
                <span className="font-medium">Resume IA</span>
              </div>
              <p className="text-xs text-foreground line-clamp-2">{patient.aiSummary}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-gold">
                <AvatarFallback className="bg-navy text-white font-medium">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <span>{patient.name}</span>
                  {patient.urgentFlag && (
                    <Badge variant="destructive" className="text-xs">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Urgent
                    </Badge>
                  )}
                </div>
                <div className="text-sm font-normal text-muted-foreground">
                  {cityLabels[patient.city]} | {patient.age === "adult" ? "Adulte" : "Enfant"}
                </div>
              </div>
            </DialogTitle>
            <DialogDescription className="sr-only">
              Fiche patient detaillee avec historique WhatsApp et consentement CNDP
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="space-y-4">
              {/* Patient Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{patient.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{patient.email}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getPhaseBadgeColor(patient.treatmentPhase)}>
                      {phaseLabels[patient.treatmentPhase]}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getPersonaBadgeColor(patient.persona)}>
                      {personaLabels[patient.persona]}
                    </Badge>
                  </div>
                </div>
              </div>

              {patient.nextAppointment && (
                <div className="flex items-center gap-2 p-3 bg-gold/10 rounded-lg border border-gold/30">
                  <Calendar className="h-4 w-4 text-gold-dark" />
                  <span className="text-sm font-medium">Prochain RDV:</span>
                  <span className="text-sm">
                    {new Date(patient.nextAppointment).toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </span>
                </div>
              )}

              <Separator />

              {/* AI Summary */}
              <div>
                <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                  <Brain className="h-4 w-4 text-gold" />
                  Resume IA de la Conversation
                </h4>
                <p className="text-sm bg-muted/50 p-3 rounded-lg border border-border">
                  {patient.aiSummary}
                </p>
              </div>

              {/* WhatsApp History */}
              {patient.whatsappHistory.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                    <MessageCircle className="h-4 w-4 text-success" />
                    Historique WhatsApp
                  </h4>
                  <div className="space-y-2 bg-muted/30 p-3 rounded-lg border border-border">
                    {patient.whatsappHistory.map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`flex ${msg.sender === "patient" ? "justify-start" : "justify-end"}`}
                      >
                        <div 
                          className={`max-w-[80%] p-2 rounded-lg text-sm ${
                            msg.sender === "patient" 
                              ? "bg-card border border-border" 
                              : msg.sender === "ai"
                              ? "bg-navy text-white"
                              : "bg-gold text-navy-dark"
                          }`}
                        >
                          <p>{msg.content}</p>
                          <div className={`text-xs mt-1 flex items-center gap-1 ${
                            msg.sender === "patient" ? "text-muted-foreground" : "opacity-70"
                          }`}>
                            <Clock className="h-3 w-3" />
                            {new Date(msg.timestamp).toLocaleTimeString("fr-FR", {
                              hour: "2-digit",
                              minute: "2-digit"
                            })}
                            {msg.sender === "ai" && (
                              <Badge variant="secondary" className="text-[10px] ml-1 bg-white/20">
                                IA
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Separator />

              {/* Strategic & Emotional Insights */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 text-gold" />
                    Valeur Strategique
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-2 bg-muted/50 rounded border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Potentiel</div>
                      <div className="font-semibold text-foreground capitalize">{patient.potentialValue}</div>
                    </div>
                    <div className="p-2 bg-muted/50 rounded border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Valeur Realisee</div>
                      <div className="font-semibold text-foreground">{patient.realizedValue}%</div>
                    </div>
                    {patient.potentialAmbassador && (
                      <div className="col-span-2 p-2 bg-emerald-50 rounded border border-emerald-200">
                        <div className="text-xs text-emerald-700 font-medium">✓ Ambassadeur Potentiel</div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                    <Heart className="h-4 w-4 text-amber-500" />
                    Etat Emotionnel
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="p-2 bg-muted/50 rounded border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Motivation</div>
                      <div className="font-semibold text-foreground capitalize">{patient.motivationLevel}</div>
                    </div>
                    <div className="p-2 bg-muted/50 rounded border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Soutien Familial</div>
                      <div className="font-semibold text-foreground capitalize">{patient.familySupport}</div>
                    </div>
                  </div>
                  {patient.patientGoal && (
                    <div className="mt-2 p-2 bg-muted/50 rounded border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Objectif Principal</div>
                      <div className="text-sm text-foreground">{patient.patientGoal}</div>
                    </div>
                  )}
                </div>

                {patient.fears && patient.fears.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      Peurs/Preoccupations
                    </h4>
                    <ul className="space-y-1">
                      {patient.fears.map((fear, idx) => (
                        <li key={idx} className="text-sm text-foreground bg-destructive/5 px-2 py-1 rounded border border-destructive/20">
                          • {fear}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Separator />

              {/* CNDP Compliance */}
              <div>
                <h4 className="font-semibold text-sm flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-success" />
                  Conformite CNDP (Loi 09-08)
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 text-sm">
                    <div className={`w-2 h-2 rounded-full ${patient.cndpConsent.dataProcessing ? "bg-success" : "bg-destructive"}`} />
                    <span>Traitement des donnees</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className={`w-2 h-2 rounded-full ${patient.cndpConsent.healthDataCollection ? "bg-success" : "bg-destructive"}`} />
                    <span>Collecte donnees de sante</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className={`w-2 h-2 rounded-full ${patient.cndpConsent.automatedCommunication ? "bg-success" : "bg-destructive"}`} />
                    <span>Communications automatisees</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Consent le {new Date(patient.cndpConsent.consentDate).toLocaleDateString("fr-FR")}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button className="flex-1 bg-navy hover:bg-navy-light text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  Appeler
                </Button>
                <Button className="flex-1 bg-success hover:bg-success/90 text-white">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="flex-1 border-gold text-gold-dark hover:bg-gold/10">
                  <Calendar className="h-4 w-4 mr-2" />
                  Planifier RDV
                </Button>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  )
}
