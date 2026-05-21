"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MapPin, 
  User, 
  Brain, 
  Stethoscope,
  TrendingUp,
  AlertCircle
} from "lucide-react"
import type { Practitioner, TimeSlot, City } from "@/lib/types"
import { practitioners as mockPractitioners, cityLabels } from "@/lib/mock-data"

const appointmentTypeColors: Record<string, string> = {
  "qeeg-mapping": "bg-gold text-navy-dark border-gold",
  "therapy-session": "bg-navy text-white border-navy",
  "consultation": "bg-info text-white border-info",
  "new-assessment": "bg-success text-white border-success",
}

const appointmentTypeLabels: Record<string, string> = {
  "qeeg-mapping": "Cartographie qEEG",
  "therapy-session": "Seance Therapie",
  "consultation": "Consultation",
  "new-assessment": "Nouveau Bilan",
}

export function SchedulingMatrix() {
  const [practitioners] = useState<Practitioner[]>(mockPractitioners)
  const [selectedDate, setSelectedDate] = useState("2026-04-18")
  const [cityFilter, setCityFilter] = useState<string>("all")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [draggedSlot, setDraggedSlot] = useState<{practitionerId: string, slot: TimeSlot} | null>(null)

  const filteredPractitioners = practitioners.filter(p => {
    const matchesCity = cityFilter === "all" || p.city === cityFilter
    const matchesRole = roleFilter === "all" || p.role === roleFilter
    return matchesCity && matchesRole
  })

  const getCapacityColor = (utilization: number) => {
    if (utilization >= 85) return "text-success"
    if (utilization >= 70) return "text-gold-dark"
    return "text-destructive"
  }

  const getCapacityBgColor = (utilization: number) => {
    if (utilization >= 85) return "bg-success"
    if (utilization >= 70) return "bg-gold"
    return "bg-destructive"
  }

  const handleSlotDragStart = (e: React.DragEvent, practitionerId: string, slot: TimeSlot) => {
    if (slot.isBooked) {
      setDraggedSlot({ practitionerId, slot })
      e.dataTransfer.effectAllowed = "move"
    }
  }

  const handleSlotDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleSlotDrop = (e: React.DragEvent, targetPractitionerId: string, targetSlot: TimeSlot) => {
    e.preventDefault()
    if (draggedSlot && !targetSlot.isBooked) {
      // In a real app, this would update the backend
      console.log(`Moving ${draggedSlot.slot.patientName} from ${draggedSlot.practitionerId} to ${targetPractitionerId}`)
    }
    setDraggedSlot(null)
  }

  const navigateDate = (direction: "prev" | "next") => {
    const current = new Date(selectedDate)
    current.setDate(current.getDate() + (direction === "next" ? 1 : -1))
    setSelectedDate(current.toISOString().split("T")[0])
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    })
  }

  // Stats
  const avgUtilization = Math.round(
    filteredPractitioners.reduce((sum, p) => sum + p.capacityUtilization, 0) / filteredPractitioners.length
  )
  const psychologists = filteredPractitioners.filter(p => p.role === "clinical-psychologist")
  const technicians = filteredPractitioners.filter(p => p.role === "neurofeedback-technician")
  const avgPsychUtilization = psychologists.length 
    ? Math.round(psychologists.reduce((sum, p) => sum + p.capacityUtilization, 0) / psychologists.length)
    : 0
  const avgTechUtilization = technicians.length
    ? Math.round(technicians.reduce((sum, p) => sum + p.capacityUtilization, 0) / technicians.length)
    : 0

  return (
    <div className="space-y-4">
      {/* Capacity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Utilisation Globale</p>
                <p className={`text-2xl font-bold ${getCapacityColor(avgUtilization)}`}>
                  {avgUtilization}%
                </p>
              </div>
              <div className="h-16 w-16 relative">
                <svg className="h-16 w-16 transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-muted/30"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeDasharray={`${avgUtilization * 1.76} 176`}
                    className={getCapacityColor(avgUtilization)}
                  />
                </svg>
                <TrendingUp className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 ${getCapacityColor(avgUtilization)}`} />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Objectif: 80%+ pour rentabilite optimale
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-navy/10">
                <Stethoscope className="h-5 w-5 text-navy" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Psychologues Cliniciens</p>
                <p className={`text-xl font-bold ${getCapacityColor(avgPsychUtilization)}`}>
                  {avgPsychUtilization}% utilise
                </p>
              </div>
            </div>
            <Progress value={avgPsychUtilization} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {psychologists.length} praticien{psychologists.length !== 1 ? "s" : ""} actif{psychologists.length !== 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-gold/20">
                <Brain className="h-5 w-5 text-gold-dark" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Techniciens Neurofeedback</p>
                <p className={`text-xl font-bold ${getCapacityColor(avgTechUtilization)}`}>
                  {avgTechUtilization}% utilise
                </p>
              </div>
            </div>
            <Progress value={avgTechUtilization} className="h-2" />
            <div className="flex items-center gap-1 mt-2">
              <AlertCircle className="h-3 w-3 text-warning" />
              <p className="text-xs text-warning">
                Capacite disponible - diriger les nouveaux leads ici
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Date Navigation */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => navigateDate("prev")}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
                <Calendar className="h-4 w-4 text-gold" />
                <span className="font-medium capitalize">{formatDate(selectedDate)}</span>
              </div>
              <Button variant="outline" size="icon" onClick={() => navigateDate("next")}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2">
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
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[200px] bg-background">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les roles</SelectItem>
                  <SelectItem value="clinical-psychologist">Psychologues</SelectItem>
                  <SelectItem value="neurofeedback-technician">Techniciens</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scheduling Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredPractitioners.map(practitioner => {
          const daySlots = practitioner.weeklySlots[selectedDate] || []
          const initials = practitioner.name.split(" ").map(n => n[0]).join("")
          
          return (
            <Card key={practitioner.id} className="border-border/50">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 border-2 border-gold/30">
                      <AvatarFallback className="bg-navy text-white font-medium">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">{practitioner.name}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="outline" className="text-xs">
                          {practitioner.role === "clinical-psychologist" ? "Psychologue" : "Technicien"}
                        </Badge>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {cityLabels[practitioner.city]}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${getCapacityColor(practitioner.capacityUtilization)}`}>
                      {practitioner.capacityUtilization}%
                    </p>
                    <p className="text-xs text-muted-foreground">Utilisation</p>
                  </div>
                </div>
                <Progress 
                  value={practitioner.capacityUtilization} 
                  className={`h-1.5 mt-3`}
                />
              </CardHeader>
              <Separator />
              <CardContent className="p-4">
                <ScrollArea className="h-[300px] pr-2">
                  <div className="space-y-2">
                    {daySlots.length > 0 ? (
                      daySlots.map(slot => (
                        <div
                          key={slot.id}
                          className={`p-3 rounded-lg border transition-all cursor-pointer ${
                            slot.isBooked 
                              ? `${appointmentTypeColors[slot.appointmentType || "therapy-session"]} cursor-grab active:cursor-grabbing`
                              : "bg-muted/30 border-dashed border-border hover:border-gold/50 hover:bg-gold/5"
                          }`}
                          draggable={slot.isBooked}
                          onDragStart={(e) => handleSlotDragStart(e, practitioner.id, slot)}
                          onDragOver={handleSlotDragOver}
                          onDrop={(e) => handleSlotDrop(e, practitioner.id, slot)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 opacity-70" />
                              <span className="font-medium text-sm">
                                {slot.startTime} - {slot.endTime}
                              </span>
                            </div>
                            {slot.isBooked && slot.appointmentType && (
                              <Badge variant="secondary" className="text-xs bg-white/20 border-0">
                                {appointmentTypeLabels[slot.appointmentType]}
                              </Badge>
                            )}
                          </div>
                          {slot.isBooked ? (
                            <div className="flex items-center gap-2 mt-2">
                              <User className="h-4 w-4 opacity-70" />
                              <span className="text-sm font-medium">{slot.patientName}</span>
                            </div>
                          ) : (
                            <p className="text-xs text-muted-foreground mt-1">
                              Creneau disponible - glisser un patient ici
                            </p>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Pas de creneaux pour cette date</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Legend */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Legende:</span>
            {Object.entries(appointmentTypeLabels).map(([key, label]) => (
              <div key={key} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${appointmentTypeColors[key].split(" ")[0]}`} />
                <span className="text-sm">{label}</span>
              </div>
            ))}
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded border-2 border-dashed border-border bg-muted/30" />
              <span className="text-sm">Disponible</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
