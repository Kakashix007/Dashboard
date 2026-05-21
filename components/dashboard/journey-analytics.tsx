'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users2, Clock, Target, TrendingUp } from "lucide-react"
import { JourneyMetrics } from "@/lib/types"

interface JourneyAnalyticsProps {
  metrics?: JourneyMetrics
}

export function JourneyAnalytics({ metrics }: JourneyAnalyticsProps) {
  const defaultMetrics: JourneyMetrics = {
    averageTimeToConsult: 3.2,
    averageSessionCount: 18.5,
    completionRate: 78,
    timeInActiveProgram: 42,
    relationshipDepth: "trusted-advisor",
  }

  const data = metrics || defaultMetrics

  const relationshipLabels = {
    "first-contact": { label: "Contact Initial", color: "bg-blue-100 text-blue-800" },
    "trusted-advisor": { label: "Conseiller de Confiance", color: "bg-amber-100 text-amber-800" },
    "long-term-partner": { label: "Partenaire Long Terme", color: "bg-emerald-100 text-emerald-800" },
  }

  return (
    <div className="space-y-4">
      <Card className="border-gold/20 bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent" />
            Metriques de Parcours
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Time to Consult */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Temps jusqu&apos;a Consultation</span>
              <span className="text-sm font-semibold text-foreground">{data.averageTimeToConsult} j</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full"
                style={{ width: `${Math.min((data.averageTimeToConsult / 14) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Session Count */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Nb Seances Moyen</span>
              <span className="text-sm font-semibold text-foreground">{data.averageSessionCount}</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-gold/60 rounded-full"
                style={{ width: `${Math.min((data.averageSessionCount / 30) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Completion Rate */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Taux Completion</span>
              <span className="text-sm font-semibold text-foreground">{data.completionRate}%</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500/70 rounded-full"
                style={{ width: `${data.completionRate}%` }}
              />
            </div>
          </div>

          {/* Time in Program */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Temps en Programme</span>
              <span className="text-sm font-semibold text-foreground">{data.timeInActiveProgram} j</span>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <Clock className="h-3 w-3" />
              ~{Math.round(data.timeInActiveProgram / 7)} semaines
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Relationship Depth */}
      <Card className="border-gold/20 bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Users2 className="h-4 w-4 text-accent" />
            Profondeur Relationnelle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`px-3 py-2 rounded-md text-center text-sm font-medium ${relationshipLabels[data.relationshipDepth].color}`}>
            {relationshipLabels[data.relationshipDepth].label}
          </div>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            {data.relationshipDepth === "first-contact" && "Debut de la relation, opportunite de conversion"}
            {data.relationshipDepth === "trusted-advisor" && "Relation etablie, patient de confiance"}
            {data.relationshipDepth === "long-term-partner" && "Client ambassadeur potentiel"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
