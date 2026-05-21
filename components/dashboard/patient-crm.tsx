"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Search, 
  Filter, 
  Users, 
  UserPlus, 
  ClipboardList, 
  Zap, 
  CheckCircle2,
  GripVertical
} from "lucide-react"
import { PatientCard } from "./patient-card"
import type { Patient, TreatmentPhase, City, Persona } from "@/lib/types"
import { patients as mockPatients, cityLabels, personaLabels, phaseLabels } from "@/lib/mock-data"

const phases: TreatmentPhase[] = ["new-lead", "discovery-consult", "session-1", "active-program", "brain-boost", "completed"]

const phaseIcons: Record<TreatmentPhase, React.ReactNode> = {
  "new-lead": <UserPlus className="h-4 w-4" />,
  "discovery-consult": <ClipboardList className="h-4 w-4" />,
  "session-1": <Zap className="h-4 w-4" />,
  "active-program": <Users className="h-4 w-4" />,
  "brain-boost": <Zap className="h-4 w-4 text-gold" />,
  "completed": <CheckCircle2 className="h-4 w-4" />,
}

const phaseColors: Record<TreatmentPhase, string> = {
  "new-lead": "bg-gold/20 border-gold/40 text-gold-dark",
  "discovery-consult": "bg-info/20 border-info/40 text-info",
  "session-1": "bg-purple-100 border-purple-300 text-purple-800",
  "active-program": "bg-success/20 border-success/40 text-success",
  "brain-boost": "bg-amber-100 border-amber-300 text-amber-900 dark:bg-amber-950/20 dark:border-amber-900/40 dark:text-amber-300",
  "completed": "bg-muted border-border text-muted-foreground",
}

export function PatientCRM() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [searchQuery, setSearchQuery] = useState("")
  const [cityFilter, setCityFilter] = useState<string>("all")
  const [personaFilter, setPersonaFilter] = useState<string>("all")
  const [draggedPatient, setDraggedPatient] = useState<Patient | null>(null)

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCity = cityFilter === "all" || patient.city === cityFilter
    const matchesPersona = personaFilter === "all" || patient.persona === personaFilter
    return matchesSearch && matchesCity && matchesPersona
  })

  const getPatientsByPhase = (phase: TreatmentPhase) => {
    return filteredPatients.filter(p => p.treatmentPhase === phase)
  }

  const handleDragStart = (e: React.DragEvent, patient: Patient) => {
    setDraggedPatient(patient)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent, targetPhase: TreatmentPhase) => {
    e.preventDefault()
    if (draggedPatient && draggedPatient.treatmentPhase !== targetPhase) {
      setPatients(prev => prev.map(p => 
        p.id === draggedPatient.id 
          ? { ...p, treatmentPhase: targetPhase }
          : p
      ))
    }
    setDraggedPatient(null)
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un patient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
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
            </div>
            <Badge variant="secondary" className="bg-navy/10 text-navy">
              {filteredPatients.length} patient{filteredPatients.length !== 1 ? "s" : ""}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {phases.map(phase => (
          <div 
            key={phase}
            className="flex flex-col"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, phase)}
          >
            <Card className={`border-2 ${draggedPatient ? "border-dashed" : ""} ${phaseColors[phase]}`}>
              <CardHeader className="p-3 pb-2">
                <CardTitle className="text-sm font-semibold flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {phaseIcons[phase]}
                    <span>{phaseLabels[phase]}</span>
                  </div>
                  <Badge variant="secondary" className="bg-card text-foreground border border-border">
                    {getPatientsByPhase(phase).length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2">
                <ScrollArea className="h-[calc(100vh-320px)] pr-2">
                  <div className="space-y-2">
                    {getPatientsByPhase(phase).map(patient => (
                      <div key={patient.id} className="relative group">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <GripVertical className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <PatientCard 
                          patient={patient} 
                          draggable 
                          onDragStart={handleDragStart}
                        />
                      </div>
                    ))}
                    {getPatientsByPhase(phase).length === 0 && (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        Aucun patient
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
