'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Building2, Users, Zap, CheckCircle2, AlertCircle } from "lucide-react"
import { cityMetrics, personaMetrics, franchiseReadinessChecklists, cityLabels, personaLabels } from "@/lib/mock-data"

export function GrowthIntelligence() {
  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-gold/20 bg-card">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Patients</p>
                <p className="text-2xl font-bold text-foreground">
                  {cityMetrics.reduce((sum, city) => sum + city.totalPatients, 0)}
                </p>
              </div>
              <Users className="h-5 w-5 text-accent" />
            </div>
            <p className="text-xs text-green-600 mt-2">+12.5% MoM</p>
          </CardContent>
        </Card>

        <Card className="border-gold/20 bg-card">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Taux Conversion Moyen</p>
                <p className="text-2xl font-bold text-foreground">
                  {(cityMetrics.reduce((sum, city) => sum + city.conversionRate, 0) / cityMetrics.length).toFixed(1)}%
                </p>
              </div>
              <TrendingUp className="h-5 w-5 text-gold" />
            </div>
            <p className="text-xs text-green-600 mt-2">Objective: 65%</p>
          </CardContent>
        </Card>

        <Card className="border-gold/20 bg-card">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Ambassadeurs</p>
                <p className="text-2xl font-bold text-foreground">
                  {cityMetrics.reduce((sum, city) => sum + city.ambassadorCount, 0)}
                </p>
              </div>
              <Building2 className="h-5 w-5 text-emerald-500" />
            </div>
            <p className="text-xs text-emerald-600 mt-2">Croissance marketing</p>
          </CardContent>
        </Card>

        <Card className="border-gold/20 bg-card">
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Potentiel Premium</p>
                <p className="text-2xl font-bold text-foreground">
                  {(cityMetrics.reduce((sum, city) => sum + city.premiumPercentage, 0) / cityMetrics.length).toFixed(0)}%
                </p>
              </div>
              <Zap className="h-5 w-5 text-amber-500" />
            </div>
            <p className="text-xs text-amber-600 mt-2">Segments haut de gamme</p>
          </CardContent>
        </Card>
      </div>

      {/* City Performance Cards */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-accent" />
          Performance par Ville
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cityMetrics.map((city) => {
            const readiness = franchiseReadinessChecklists.find((c) => c.city === city.city)
            const readinessColors = {
              ready: "bg-emerald-100 text-emerald-800",
              developing: "bg-amber-100 text-amber-800",
              emerging: "bg-blue-100 text-blue-800",
              "not-ready": "bg-red-100 text-red-800",
            }

            return (
              <Card key={city.city} className="border-gold/20 bg-card">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base text-foreground">{cityLabels[city.city]}</CardTitle>
                    <Badge
                      className={`${readinessColors[city.franchiseReadiness]} border-0 text-xs font-medium`}
                    >
                      {city.franchiseReadiness === "ready" && "Pret"}
                      {city.franchiseReadiness === "developing" && "En dev"}
                      {city.franchiseReadiness === "emerging" && "Emergent"}
                      {city.franchiseReadiness === "not-ready" && "Pas pret"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-muted-foreground mb-1">Patients</p>
                      <p className="font-bold text-lg text-foreground">{city.totalPatients}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Actifs</p>
                      <p className="font-bold text-lg text-foreground">{city.activePrograms}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Conversion</p>
                      <p className="font-bold text-lg text-foreground">{city.conversionRate.toFixed(1)}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Lead Score</p>
                      <p className="font-bold text-lg text-foreground">{city.averageLeadScore}</p>
                    </div>
                  </div>

                  {/* Growth Trend */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-muted-foreground">Croissance MoM</span>
                      <span className={`text-xs font-semibold ${city.growthTrendMoM > 0 ? "text-green-600" : "text-red-600"}`}>
                        {city.growthTrendMoM > 0 ? "+" : ""}{city.growthTrendMoM}%
                      </span>
                    </div>
                    <Progress value={Math.min(city.growthTrendMoM * 10, 100)} className="h-2" />
                  </div>

                  {/* Premium & Ambassador */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Potentiel Premium</span>
                      <span className="font-semibold">{city.premiumPercentage}%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Ambassadeurs</span>
                      <span className="font-semibold text-emerald-600">{city.ambassadorCount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Persona Performance Table */}
      <Card className="border-gold/20 bg-card">
        <CardHeader>
          <CardTitle className="text-base text-foreground flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            Performance par Persona
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Persona</th>
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Leads</th>
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Conversion</th>
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Score Moyen</th>
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Satisfaction</th>
                  <th className="text-left py-2 px-3 text-xs font-semibold text-muted-foreground">Seances</th>
                </tr>
              </thead>
              <tbody>
                {personaMetrics.map((persona) => (
                  <tr key={persona.persona} className="border-b border-border hover:bg-muted/50">
                    <td className="py-2 px-3 font-medium text-foreground">{personaLabels[persona.persona]}</td>
                    <td className="py-2 px-3 text-foreground">{persona.totalLeads}</td>
                    <td className="py-2 px-3 text-foreground">
                      <div className="flex items-center gap-2">
                        <span>{persona.conversionRate.toFixed(1)}%</span>
                        <div className="h-1.5 w-12 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold/60 rounded-full"
                            style={{ width: `${persona.conversionRate}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-2 px-3 text-foreground font-semibold text-accent">{persona.averageLeadScore}</td>
                    <td className="py-2 px-3 text-foreground">{persona.satisfactionLevel}%</td>
                    <td className="py-2 px-3 text-foreground">{persona.averageSessionCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Franchise Readiness Checklists */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-accent" />
          Readiness pour Franchise
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {franchiseReadinessChecklists.map((franchise) => (
            <Card key={franchise.city} className="border-gold/20 bg-card">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-base text-foreground">{cityLabels[franchise.city]}</CardTitle>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gold">{franchise.readinessScore}</p>
                    <p className="text-xs text-muted-foreground">/100</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <Progress value={franchise.readinessScore} className="h-2" />

                {/* Checklist Items */}
                <div className="space-y-2">
                  {[
                    { key: "operationalStability", label: "Stabilite Operationnelle" },
                    { key: "practitionerCapacity", label: "Capacite Praticiens" },
                    { key: "patientSatisfaction", label: "Satisfaction Patients" },
                    { key: "financialMetrics", label: "Metriques Financieres" },
                    { key: "marketPosition", label: "Position Marche" },
                    { key: "systemsDocumentation", label: "Documentation Systemes" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center gap-2 text-xs">
                      {franchise[item.key as keyof typeof franchise] ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-foreground">{item.label}</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
                          <span className="text-muted-foreground">{item.label}</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* Next Steps */}
                {franchise.nextSteps?.length > 0 && (
                  <div className="border-t border-border pt-3">
                    <p className="text-xs font-semibold text-foreground mb-2">Prochaines Etapes</p>
                    <ul className="space-y-1">
                      {franchise.nextSteps.map((step, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground">
                          • {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
