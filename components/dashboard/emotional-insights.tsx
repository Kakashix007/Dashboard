'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Heart, Lightbulb } from "lucide-react"
import { Patient, PersonaMetrics } from "@/lib/types"

interface EmotionalInsightsProps {
  patient?: Patient
  personaMetrics?: PersonaMetrics
}

export function EmotionalInsights({ patient, personaMetrics }: EmotionalInsightsProps) {
  const getDistressColor = (level?: string) => {
    switch (level) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-amber-100 text-amber-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const getMotivationColor = (level?: string) => {
    switch (level) {
      case "high":
        return "bg-emerald-100 text-emerald-800"
      case "medium":
        return "bg-blue-100 text-blue-800"
      case "low":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getFamilySupportColor = (level?: string) => {
    switch (level) {
      case "high":
        return "bg-emerald-100 text-emerald-800"
      case "medium":
        return "bg-blue-100 text-blue-800"
      case "low":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      {/* Patient-Specific Emotions */}
      {patient && (
        <>
          <Card className="border-gold/20 bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Heart className="h-4 w-4 text-accent" />
                Etat Emotionnel
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Motivation */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Niveau de Motivation</p>
                <div className={`px-3 py-1.5 rounded text-sm font-medium inline-block ${getMotivationColor(patient.motivationLevel)}`}>
                  {patient.motivationLevel === "high" && "Tres Motive"}
                  {patient.motivationLevel === "medium" && "Moderement Motive"}
                  {patient.motivationLevel === "low" && "Peu Motive"}
                </div>
              </div>

              {/* Family Support */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">Soutien Familial</p>
                <div className={`px-3 py-1.5 rounded text-sm font-medium inline-block ${getFamilySupportColor(patient.familySupport)}`}>
                  {patient.familySupport === "high" && "Soutien Fort"}
                  {patient.familySupport === "medium" && "Soutien Modere"}
                  {patient.familySupport === "low" && "Soutien Faible"}
                </div>
              </div>

              {/* Patient Goal */}
              {patient.patientGoal && (
                <div className="border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground mb-2">Objectif Principal</p>
                  <p className="text-sm text-foreground">{patient.patientGoal}</p>
                </div>
              )}

              {/* Fears */}
              {patient.fears && patient.fears.length > 0 && (
                <div className="border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Peurs/Preoccupations
                  </p>
                  <div className="space-y-1">
                    {patient.fears.map((fear, idx) => (
                      <div key={idx} className="text-xs text-foreground bg-destructive/5 px-2 py-1 rounded border border-destructive/20">
                        • {fear}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emotional Timeline */}
          {patient.emotionalTimeline && patient.emotionalTimeline.length > 0 && (
            <Card className="border-gold/20 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-accent" />
                  Timeline Emotionnelle
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {patient.emotionalTimeline.map((event, idx) => (
                    <div key={idx} className="border-l-2 border-accent pl-3 py-1.5">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className="text-xs font-medium text-foreground">{event.event}</span>
                        <span className="text-xs text-muted-foreground">{event.date}</span>
                      </div>
                      <div className="mb-1">
                        <span
                          className={`text-xs px-2 py-0.5 rounded inline-block font-medium ${
                            event.emotionalState === "crisis"
                              ? "bg-red-100 text-red-800"
                              : event.emotionalState === "negative"
                                ? "bg-orange-100 text-orange-800"
                                : event.emotionalState === "neutral"
                                  ? "bg-gray-100 text-gray-800"
                                  : "bg-green-100 text-green-800"
                          }`}
                        >
                          {event.emotionalState === "crisis" && "CRISE"}
                          {event.emotionalState === "negative" && "Negatif"}
                          {event.emotionalState === "neutral" && "Neutre"}
                          {event.emotionalState === "positive" && "Positif"}
                        </span>
                      </div>
                      {event.notes && <p className="text-xs text-muted-foreground">{event.notes}</p>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}

      {/* Persona-Level Insights */}
      {personaMetrics && (
        <Card className="border-gold/20 bg-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-accent" />
              Insights Persona
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Top Motivations */}
            {personaMetrics.topMotivations && personaMetrics.topMotivations.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground mb-2">Motivations Principales</p>
                <div className="space-y-1">
                  {personaMetrics.topMotivations.map((motivation, idx) => (
                    <div key={idx} className="text-xs text-foreground bg-green-50 px-2 py-1 rounded border border-green-200">
                      ✓ {motivation}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Common Fears */}
            {personaMetrics.commonFears && personaMetrics.commonFears.length > 0 && (
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Peurs Frequentes
                </p>
                <div className="space-y-1">
                  {personaMetrics.commonFears.map((fear, idx) => (
                    <div key={idx} className="text-xs text-foreground bg-red-50 px-2 py-1 rounded border border-red-200">
                      ! {fear}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Satisfaction Level */}
            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground mb-2">Niveau de Satisfaction</p>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-foreground">{personaMetrics.satisfactionLevel}%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${personaMetrics.satisfactionLevel}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
