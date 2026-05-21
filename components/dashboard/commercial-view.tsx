'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  MessageSquare, 
  Send, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  PlusCircle,
  FileText,
  UserPlus,
  Search
} from 'lucide-react'
import type { Patient, WhatsAppMessage, City } from '@/lib/types'
import { cityLabels, personaLabels } from '@/lib/mock-data'

interface CommercialViewProps {
  patientsList: Patient[]
  onUpdatePatient: (updatedPatient: Patient) => void
}

export function CommercialView({ patientsList, onUpdatePatient }: CommercialViewProps) {
  const [selectedLeadId, setSelectedLeadId] = useState<string>(patientsList[0]?.id || '')
  const [typedMessage, setTypedMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const selectedLead = patientsList.find(p => p.id === selectedLeadId)

  // Filter leads by search query
  const filteredLeads = patientsList.filter(lead => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      lead.name.toLowerCase().includes(query) ||
      lead.phone.includes(query) ||
      cityLabels[lead.city].toLowerCase().includes(query) ||
      (lead.persona && personaLabels[lead.persona].toLowerCase().includes(query))
    )
  })

  // Message template shortcuts
  const templates = [
    { label: "Cartographie", text: "Bonjour, seriez-vous disponible pour planifier votre séance de cartographie cérébrale initiale dans l'un de nos centres de Casablanca, Marrakech, Kenitra ou Tanger ?" },
    { label: "Programmes", text: "Nous proposons deux parcours personnalisés : Programme Régulation (10 séances) à 6000 DH ou Programme Excellence (20 séances) à 12000 DH avec cartographie initiale incluse dans le parcours d'accompagnement." },
    { label: "Rappel Fiche", text: "Bonjour, nous vous rappelons de remplir votre Fiche de Renseignement sur votre téléphone via WhatsApp afin de valider votre consultation." }
  ]

  const handleSendMessage = (textToSend: string) => {
    if (!selectedLead || !textToSend.trim()) return

    const newMessage: WhatsAppMessage = {
      id: `w-new-${Date.now()}`,
      content: textToSend,
      sender: 'ai', // Treated as clinic sender
      timestamp: new Date().toISOString(),
      language: 'fr'
    }

    const updated: Patient = {
      ...selectedLead,
      whatsappHistory: [...selectedLead.whatsappHistory, newMessage],
      lastContact: new Date().toISOString()
    }

    onUpdatePatient(updated)
    setTypedMessage('')
  }

  // Trigger WhatsApp Mobile Intake Form link
  const handleTriggerIntakeLink = () => {
    if (!selectedLead) return
    const intakeLinkMessage = `Bonjour ${selectedLead.name}, afin de préparer votre bilan initial de neurofeedback, merci de bien vouloir remplir votre Fiche de Renseignement sur votre téléphone en cliquant sur ce lien sécurisé : https://neurofeedback.ma/intake/${selectedLead.id}`
    handleSendMessage(intakeLinkMessage)
  }

  // Funnel calculations
  const totalLeadsCount = patientsList.length
  const newLeads = patientsList.filter(p => p.treatmentPhase === 'new-lead').length
  const consults = patientsList.filter(p => p.treatmentPhase === 'discovery-consult' || p.treatmentPhase === 'session-1').length
  const activePrograms = patientsList.filter(p => p.treatmentPhase === 'active-program').length

  return (
    <div className="space-y-6">
      
      {/* 1. Performance Funnel Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Total Prospects</p>
              <p className="text-2xl font-bold">{totalLeadsCount}</p>
            </div>
            <div className="p-2 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-lg">
              <Users className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Nouveaux Leads (Triés)</p>
              <p className="text-2xl font-bold text-blue-500">{newLeads}</p>
            </div>
            <div className="p-2 bg-indigo-100 dark:bg-indigo-950/30 text-indigo-500 rounded-lg">
              <MessageSquare className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Bilans / Consults</p>
              <p className="text-2xl font-bold text-amber-500">{consults}</p>
            </div>
            <div className="p-2 bg-amber-100 dark:bg-amber-950/30 text-amber-500 rounded-lg">
              <UserPlus className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Taux Conversion Programme</p>
              <p className="text-2xl font-bold text-emerald-500">
                {totalLeadsCount > 0 ? Math.round((activePrograms / totalLeadsCount) * 100) : 0}%
              </p>
            </div>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-500 rounded-lg">
              <TrendingUp className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2. AI Triage Pipeline & WhatsApp CRM (2 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Triage Pipeline Panel (5 cols) */}
        <div className="lg:col-span-5">
          <Card className="border-border/50 h-[480px] flex flex-col">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Pipeline AI de Triage WhatsApp
              </CardTitle>
              <CardDescription>Analyse automatique de détresse psychologique & priorisation.</CardDescription>
              <div className="relative mt-2">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom, téléphone, centre..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-8 h-8 text-xs bg-background border-border/60"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
              <ScrollArea className="h-full px-4 pb-4">
                <div className="space-y-3 pt-2">
                  {filteredLeads.length > 0 ? (
                    filteredLeads.map(lead => {
                      const isActive = lead.id === selectedLeadId
                      return (
                        <div 
                          key={lead.id}
                          onClick={() => setSelectedLeadId(lead.id)}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            isActive 
                              ? 'bg-gold/10 border-gold/40' 
                              : 'bg-muted/30 border-border/50 hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-xs text-foreground flex items-center gap-1.5">
                              {lead.name}
                              {lead.urgentFlag && (
                                <Badge className="bg-red-500 text-white border-0 text-[8px] py-0.5 px-1.5">URGENT</Badge>
                              )}
                            </span>
                            <span className="text-[9px] text-muted-foreground capitalize">{cityLabels[lead.city]}</span>
                          </div>
                          {lead.persona && (
                            <div className="mt-1 flex gap-1">
                              <Badge variant="outline" className="text-[8px] font-semibold text-gold border-gold/30 bg-gold/5 px-1 py-0">
                                {personaLabels[lead.persona]}
                              </Badge>
                              {lead.treatmentPhase === 'brain-boost' && (
                                <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400 border-none text-[8px] px-1 py-0">
                                  Brain Boost™
                                </Badge>
                              )}
                            </div>
                          )}
                          <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{lead.aiSummary}</p>
                          
                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="text-[9px] font-medium text-slate-400">Score lead : {lead.leadScore}</span>
                            
                            {lead.intakeData ? (
                              <span className="text-[9px] text-emerald-600 font-semibold flex items-center gap-0.5">
                                <CheckCircle className="h-3 w-3" /> Fiche Remplie
                              </span>
                            ) : (
                              <span className="text-[9px] text-amber-600 font-semibold">Fiche à envoyer</span>
                            )}
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8 text-xs text-muted-foreground">
                      Aucun prospect trouvé.
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* WhatsApp CRM Thread View (7 cols) */}
        <div className="lg:col-span-7">
          {selectedLead ? (
            <Card className="border-border/50 h-[480px] flex flex-col">
              {/* Card Header */}
              <CardHeader className="pb-3 border-b border-border flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-emerald-500" />
                    Discussion WhatsApp : {selectedLead.name}
                  </CardTitle>
                  <CardDescription className="text-xs flex items-center gap-2 flex-wrap mt-0.5">
                    <span>Numéro: {selectedLead.phone}</span>
                    <span>|</span>
                    <span className="flex items-center gap-1">
                      Centre:
                      <Select 
                        value={selectedLead.city} 
                        onValueChange={(newCity: City) => onUpdatePatient({ ...selectedLead, city: newCity })}
                      >
                        <SelectTrigger className="h-6 w-28 text-[11px] py-0 px-2 bg-transparent border-border/50 text-slate-700 dark:text-slate-300">
                          <SelectValue placeholder="Choisir le centre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="casablanca" className="text-[11px]">Casablanca</SelectItem>
                          <SelectItem value="marrakech" className="text-[11px]">Marrakech</SelectItem>
                          <SelectItem value="kenitra" className="text-[11px]">Kénitra</SelectItem>
                          <SelectItem value="tanger" className="text-[11px]">Tanger</SelectItem>
                        </SelectContent>
                      </Select>
                    </span>
                  </CardDescription>
                </div>
                
                {/* Trigger intake link */}
                <Button 
                  onClick={handleTriggerIntakeLink}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] h-8 px-3 flex items-center gap-1.5"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Envoyer Fiche d&apos;Intake WhatsApp
                </Button>
              </CardHeader>

              {/* Chat Thread */}
              <CardContent className="flex-1 overflow-hidden p-0 bg-slate-50 dark:bg-slate-900/50">
                <ScrollArea className="h-[280px] p-4">
                  <div className="space-y-3">
                    {selectedLead.whatsappHistory.length > 0 ? (
                      selectedLead.whatsappHistory.map(msg => {
                        const isClinic = msg.sender === 'ai'
                        return (
                          <div 
                            key={msg.id} 
                            className={`flex flex-col max-w-[80%] rounded-lg p-2.5 shadow-sm text-xs ${
                              isClinic 
                                ? 'bg-emerald-600 text-white ml-auto rounded-tr-none' 
                                : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
                            }`}
                          >
                            <p>{msg.content}</p>
                            <span className={`text-[8px] mt-1 text-right block ${isClinic ? 'text-emerald-100' : 'text-slate-400'}`}>
                              {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </span>
                          </div>
                        )
                      })
                    ) : (
                      <div className="py-12 text-center text-muted-foreground">Aucun message échangé pour le moment.</div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Chat Input & Templates Footer */}
              <div className="p-3 border-t border-border bg-card space-y-3 shrink-0">
                {/* Template Shortcuts */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                  <span className="text-[10px] text-muted-foreground font-semibold py-1">Modèles:</span>
                  {templates.map((t, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSendMessage(t.text)}
                      className="px-2 py-0.5 bg-muted hover:bg-gold/20 text-slate-600 dark:text-slate-300 rounded text-[9px] font-medium border border-border whitespace-nowrap"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Form submit input */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSendMessage(typedMessage)
                  }}
                  className="flex items-center gap-2"
                >
                  <Input 
                    value={typedMessage}
                    onChange={(e) => setTypedMessage(e.target.value)}
                    placeholder="Saisissez votre message WhatsApp..."
                    className="flex-1 text-xs h-9 bg-background"
                  />
                  <Button type="submit" className="bg-gold hover:bg-gold-dark text-navy font-semibold h-9 px-4 text-xs">
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </form>
              </div>
            </Card>
          ) : (
            <div className="py-12 text-center text-muted-foreground">Veuillez sélectionner un prospect dans le pipeline AI.</div>
          )}
        </div>

      </div>

    </div>
  )
}
