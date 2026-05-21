'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { 
  Building, 
  TrendingUp, 
  Users, 
  MapPin, 
  Award, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  DollarSign,
  GraduationCap,
  PlusCircle,
  Edit,
  Trash2
} from 'lucide-react'
import { cityMetrics, franchiseReadinessChecklists, cityLabels, personaMetrics, personaLabels } from '@/lib/mock-data'
import type { City, ApprovalRequest, Persona } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface FranchiseManagerProps {
  approvals?: ApprovalRequest[]
  onUpdateApproval?: (id: string, status: "approved" | "rejected", feedback?: string) => void
}

import { useTranslations } from 'next-intl';

export function FranchiseManager({ approvals = [], onUpdateApproval }: FranchiseManagerProps) {
  const t = useTranslations('common');

  const getProgramLabel = (prog: string) => {
    if (prog === "Brain Boost™ Pré-Examens") return t('programBrainBoost');
    if (prog === "Coin Sérénité (Neuro-Régulation)" || prog === "Coin Sérénité") return t('programSerenity');
    if (prog === "Neuro-Atelier Enseignants") return t('programTeachers');
    return prog;
  };

  const getNextStepLabel = (step: string) => {
    const map: Record<string, string> = {
      "Expansion vers nouvelle clinique": "expansionNewClinic",
      "Recrutement 2eme psychologue": "recruitSecondPsychologist",
      "Stabiliser les revenus": "stabilizeRevenues",
      "Augmenter le marketing local": "increaseLocalMarketing",
      "Recruter technicien supplementaire": "recruitAdditionalTechnician",
      "Campagne marketing": "marketingCampaign",
      "Stabiliser operations": "stabilizeOperations",
      "Documentation systemes": "systemsDocumentationStep",
      "Recruter staff": "recruitStaff",
      "Plan financier 3 ans": "financialPlan3Years",
      "Marketing local": "localMarketing"
    };
    const key = map[step] || step;
    return map[step] ? t(key) : step;
  };

  const getPersonaLabel = (persona: string) => {
    const map: Record<string, string> = {
      "stress-sleep": "personaStressSleep",
      "adhd-learning": "personaAdhdLearning",
      "executive-performance": "personaExecutivePerformance",
      "parent-exigeant": "personaParentExigeant",
      "senior-actif": "personaSeniorActif"
    };
    const key = map[persona] || persona;
    return map[persona] ? t(key) : persona;
  };

  const getMotivationLabel = (motivation: string) => {
    const map: Record<string, string> = {
      "Sommeil reparateur": "motivationSleep",
      "Moins de stress": "motivationStress",
      "Mieux travailler": "motivationWork",
      "Reussite scolaire": "motivationSchool",
      "Confiance en soi": "motivationConfidence",
      "Independance": "motivationIndependence",
      "Peak performance": "motivationPeak",
      "Leadership": "motivationLeadership",
      "Avantage competitif": "motivationAdvantage",
      "Excellence académique": "motivationAcademic",
      "Gestion du stress": "motivationManageStress",
      "Intégration grandes écoles": "motivationGrandesEcoles",
      "Préservation autonomie": "motivationAutonomy",
      "Clarté d'esprit": "motivationClarity",
      "Qualité du sommeil": "motivationQualitySleep"
    };
    const key = map[motivation] || motivation;
    return map[motivation] ? t(key) : motivation;
  };

  const [partnerships, setPartnerships] = useState([
    { id: "p-1", school: "Lycée Lyautey", city: "casablanca", program: "Brain Boost™ Pré-Examens", status: "actif", studentsCount: 45, nextWorkshop: "2026-05-25" },
    { id: "p-2", school: "École Américaine", city: "marrakech", program: "Coin Sérénité (Neuro-Régulation)", status: "actif", studentsCount: 28, nextWorkshop: "2026-05-28" },
    { id: "p-3", school: "Institution Al Yakada", city: "kenitra", program: "Neuro-Atelier Enseignants", status: "en-negociation", studentsCount: 0, nextWorkshop: "2026-06-10" },
    { id: "p-4", school: "Lycée Regnault", city: "tanger", program: "Brain Boost™ Pré-Examens", status: "en-negociation", studentsCount: 0, nextWorkshop: "2026-06-15" }
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<any | null>(null);

  // Form states
  const [formSchool, setFormSchool] = useState("");
  const [formCity, setFormCity] = useState("casablanca");
  const [formProgram, setFormProgram] = useState("Brain Boost™ Pré-Examens");
  const [customProgramName, setCustomProgramName] = useState("");
  const [formStatus, setFormStatus] = useState("actif");
  const [formStudentsCount, setFormStudentsCount] = useState(0);
  const [formNextWorkshop, setFormNextWorkshop] = useState("");

  const handleAddClick = () => {
    setEditingPartner(null);
    setFormSchool("");
    setFormCity("casablanca");
    setFormProgram("Brain Boost™ Pré-Examens");
    setCustomProgramName("");
    setFormStatus("actif");
    setFormStudentsCount(0);
    setFormNextWorkshop(new Date().toISOString().split('T')[0]);
    setIsDialogOpen(true);
  };

  const handleEditClick = (partner: any) => {
    setEditingPartner(partner);
    setFormSchool(partner.school);
    setFormCity(partner.city);
    
    const standardPrograms = [
      "Brain Boost™ Pré-Examens",
      "Coin Sérénité (Neuro-Régulation)",
      "Neuro-Atelier Enseignants"
    ];
    
    if (standardPrograms.includes(partner.program)) {
      setFormProgram(partner.program);
      setCustomProgramName("");
    } else {
      setFormProgram("custom");
      setCustomProgramName(partner.program);
    }
    
    setFormStatus(partner.status);
    setFormStudentsCount(partner.studentsCount);
    setFormNextWorkshop(partner.nextWorkshop);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setPartnerships(prev => prev.filter(p => p.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formSchool.trim()) return;

    const finalProgramName = formProgram === 'custom' ? customProgramName : formProgram;

    if (editingPartner) {
      setPartnerships(prev => prev.map(p => {
        if (p.id === editingPartner.id) {
          return {
            ...p,
            school: formSchool,
            city: formCity,
            program: finalProgramName,
            status: formStatus,
            studentsCount: formStatus === 'actif' ? Number(formStudentsCount) : 0,
            nextWorkshop: formStatus === 'en-negociation' ? formNextWorkshop : ""
          };
        }
        return p;
      }));
    } else {
      const newPartner = {
        id: `p-${Date.now()}`,
        school: formSchool,
        city: formCity,
        program: finalProgramName,
        status: formStatus,
        studentsCount: formStatus === 'actif' ? Number(formStudentsCount) : 0,
        nextWorkshop: formStatus === 'en-negociation' ? formNextWorkshop : ""
      };
      setPartnerships(prev => [...prev, newPartner]);
    }

    setIsDialogOpen(false);
  };
  const [readinessList, setReadinessList] = useState(franchiseReadinessChecklists);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  // Chart data formatting
  const chartData = cityMetrics.map(metric => ({
    name: t(metric.city),
    [t('totalPatients')]: metric.totalPatients,
    [t('conversionRate')]: metric.conversionRate,
  }))

  const activeCount = partnerships.filter(p => p.status === 'actif').length;
  const negotiatingCount = partnerships.filter(p => p.status === 'en-negociation').length;

  const toggleChecklistItem = (city: City, key: string) => {
    setReadinessList(prev => prev.map(r => {
      if (r.city === city) {
        const casted = r as any
        const nextVal = !casted[key]
        // Calculate new score based on changes
        const fields = ['operationalStability', 'practitionerCapacity', 'patientSatisfaction', 'financialMetrics', 'marketPosition', 'systemsDocumentation']
        const activeCount = fields.reduce((sum, f) => {
          if (f === key) return sum + (nextVal ? 1 : 0)
          return sum + (casted[f] ? 1 : 0)
        }, 0)
        const nextScore = Math.round((activeCount / fields.length) * 100)
        return {
          ...r,
          [key]: nextVal,
          readinessScore: nextScore
        }
      }
      return r
    }))
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-500"
    if (score >= 60) return "text-amber-500"
    return "text-red-500"
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-500"
    if (score >= 60) return "bg-amber-500"
    return "bg-red-500"
  }

  return (
    <div className="space-y-6">
      
      {/* 1. Global Metrics Headers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t('activeCentres')}</p>
              <p className="text-2xl font-bold">4</p>
              <p className="text-[10px] text-muted-foreground mt-1">{t('activeCentresCities')}</p>
            </div>
            <div className="p-2 bg-gold/20 text-gold-dark rounded-lg">
              <Building className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t('totalFranchisePatients')}</p>
              <p className="text-2xl font-bold">54</p>
              <p className="text-[10px] text-emerald-500 mt-1">{t('franchisePatientsSub')}</p>
            </div>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 rounded-lg">
              <Users className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t('averageConversion')}</p>
              <p className="text-2xl font-bold">48.9%</p>
              <p className="text-[10px] text-muted-foreground mt-1">{t('conversionSub')}</p>
            </div>
            <div className="p-2 bg-indigo-100 dark:bg-indigo-950/30 text-indigo-500 rounded-lg">
              <TrendingUp className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t('brainBoostProgram')}</p>
              <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">75.0%</p>
              <p className="text-[10px] text-muted-foreground mt-1">{t('brainBoostProgramSub')}</p>
            </div>
            <div className="p-2 bg-amber-100 dark:bg-amber-950/30 text-amber-600 rounded-lg">
              <Award className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t('b2bSchoolPartnershipsTitle')}</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{t('schoolsCount', { count: partnerships.length })}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{t('activeNegotiatingCount', { active: activeCount, negotiating: negotiatingCount })}</p>
            </div>
            <div className="p-2 bg-blue-100 dark:bg-blue-950/30 text-blue-600 rounded-lg">
              <GraduationCap className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 2. Analytical Charts for Doc Chadia */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recharts Bar Chart Comparisons (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{t('interCityComparison')}</CardTitle>
              <CardDescription>{t('interCityComparisonDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] w-full">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey={t('totalPatients')} fill="var(--gold)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey={t('conversionRate')} fill="var(--navy)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full bg-slate-100 dark:bg-slate-800/50 animate-pulse rounded-lg" />
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dynamic Checklist Readiness status (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <Card className="border-border/50 flex-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Building className="h-4 w-4 text-gold" />
                {t('franchiseReadinessStatus')}
              </CardTitle>
              <CardDescription>{t('milestoneChecklistDesc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ScrollArea className="h-[250px] pr-2">
                <div className="space-y-4">
                  {readinessList.map(r => (
                    <div key={r.city} className="p-3 bg-muted/30 border border-border/50 rounded-lg text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground capitalize flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {t(r.city)}
                        </span>
                        <span className={`font-bold ${getScoreColor(r.readinessScore)}`}>{r.readinessScore}%</span>
                      </div>
                      
                      <Progress value={r.readinessScore} className="h-1.5" />
                      
                      {/* Checkbox grid */}
                      <div className="grid grid-cols-2 gap-2 pt-1.5 text-[10px]">
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="checkbox" 
                            checked={r.operationalStability} 
                            onChange={() => toggleChecklistItem(r.city, 'operationalStability')}
                            className="rounded accent-gold cursor-pointer"
                          />
                          <span>{t('opsStable')}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="checkbox" 
                            checked={r.practitionerCapacity} 
                            onChange={() => toggleChecklistItem(r.city, 'practitionerCapacity')}
                            className="rounded accent-gold cursor-pointer"
                          />
                          <span>{t('staffRecruited')}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="checkbox" 
                            checked={r.patientSatisfaction} 
                            onChange={() => toggleChecklistItem(r.city, 'patientSatisfaction')}
                            className="rounded accent-gold cursor-pointer"
                          />
                          <span>{t('satisfactionHigh')}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input 
                            type="checkbox" 
                            checked={r.financialMetrics} 
                            onChange={() => toggleChecklistItem(r.city, 'financialMetrics')}
                            className="rounded accent-gold cursor-pointer"
                          />
                          <span>{t('profitable')}</span>
                        </div>
                        <div className="flex items-center gap-1.5 col-span-2">
                          <input 
                            type="checkbox" 
                            checked={r.systemsDocumentation} 
                            onChange={() => toggleChecklistItem(r.city, 'systemsDocumentation')}
                            className="rounded accent-gold cursor-pointer"
                          />
                          <span>{t('documentationOk')}</span>
                        </div>
                      </div>

                      {/* Next Steps */}
                      {r.nextSteps?.length > 0 && (
                        <div className="pt-2 border-t border-border mt-1">
                          <p className="text-[10px] text-muted-foreground font-semibold">{t('nextActions')}</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {r.nextSteps.map((step, idx) => (
                              <Badge key={idx} variant="outline" className="text-[8px] bg-slate-50 dark:bg-slate-900 border-border py-0">{getNextStepLabel(step)}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 2b. B2B Partnerships & Personas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        {/* School partnerships */}
        <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm">
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0 gap-4">
            <div className="space-y-1">
              <CardTitle className="text-sm flex items-center gap-2">
                <GraduationCap className="h-4.5 w-4.5 text-gold animate-bounce" />
                {t('b2bSchoolPartnerships')}
              </CardTitle>
              <CardDescription>
                {t('b2bSchoolDesc')}
              </CardDescription>
            </div>
            <Button onClick={handleAddClick} size="sm" className="h-8 gap-1 bg-gold hover:bg-gold/90 text-navy font-bold shrink-0">
              <PlusCircle className="h-4 w-4" />
              {t('addB2B')}
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {partnerships.map((partner) => (
                <div key={partner.id} className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-border/50 text-xs gap-4">
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-800 dark:text-white truncate">{partner.school}</span>
                      <Badge variant="secondary" className="text-[9px] uppercase px-1 py-0">{t(partner.city)}</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{getProgramLabel(partner.program)}</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-1.5 justify-end">
                        {partner.status === 'actif' ? (
                          <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400 border-none text-[9px] px-1 py-0">{t('active')}</Badge>
                        ) : (
                          <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400 border-none text-[9px] px-1 py-0">{t('negotiation')}</Badge>
                        )}
                      </div>
                      {partner.status === 'actif' ? (
                        <p className="text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                          {partner.studentsCount} {t('studentsMonitored')}
                        </p>
                      ) : (
                        <p className="text-[10px] text-slate-400">
                          {t('estimatedLaunch')} : {partner.nextWorkshop}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-slate-400 hover:text-gold"
                        onClick={() => handleEditClick(partner)}
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-slate-400 hover:text-red-500"
                        onClick={() => handleDelete(partner.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Persona performance and tracking table */}
        <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Users className="h-4.5 w-4.5 text-gold" />
              {t('performancePersonaDistribution')}
            </CardTitle>
            <CardDescription>
              {t('personaDesc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[210px] pr-2">
              <div className="space-y-3">
                {personaMetrics.map((p) => (
                  <div key={p.persona} className="p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-border/50 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 dark:text-white">{getPersonaLabel(p.persona)}</span>
                      <span className="font-bold text-navy dark:text-gold">{p.conversionRate}% Conv.</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span>{t('totalLeadsCount', { count: p.totalLeads })}</span>
                      <span>{t('satisfactionPercentage', { count: p.satisfactionLevel })}</span>
                    </div>
                    <div className="text-[9px] bg-white dark:bg-slate-900 p-1.5 rounded border border-border/20">
                      <span className="font-bold text-slate-500 block">{t('topMotivation')}</span>
                      <span className="text-slate-700 dark:text-slate-300">{getMotivationLabel(p.topMotivations[0])}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* 3. Marketing Approvals Validation Center */}
      <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm mt-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="Logo" width={24} height={24} className="object-contain" />
              <Award className="h-4.5 w-4.5 text-gold" />
              {t('marketingApprovalCenter')}
            </div>
            {approvals.filter(a => a.status === 'pending').length > 0 && (
              <Badge className="bg-amber-100 text-amber-800 border-none animate-pulse">
                {t('actionsRequired', { count: approvals.filter(a => a.status === 'pending').length })}
              </Badge>
            )}
          </CardTitle>
          <CardDescription>
            {t('marketingDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {approvals.filter(a => a.status === 'pending').length === 0 ? (
            <div className="text-center py-6 text-xs text-muted-foreground">
              {t('noPendingApprovals')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {approvals.filter(a => a.status === 'pending').map((req) => (
                <PendingApprovalCard 
                  key={req.id} 
                  req={req} 
                  onApprove={(feedback) => onUpdateApproval?.(req.id, 'approved', feedback)}
                  onReject={(feedback) => onUpdateApproval?.(req.id, 'rejected', feedback)}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* B2B Partnership Dialog Form */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-[#0A192F] text-white border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-gold font-bold text-lg">
              {editingPartner ? t('editB2B') : t('addB2B')}
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-xs">
              {t('b2bSchoolDesc')}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4 py-2 text-xs">
            <div className="space-y-1">
              <Label htmlFor="school" className="text-slate-300">{t('schoolLabel')}</Label>
              <Input
                id="school"
                value={formSchool}
                onChange={e => setFormSchool(e.target.value)}
                className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-gold h-9 text-xs"
                required
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="city" className="text-slate-300">{t('cityLabel')}</Label>
              <Select value={formCity} onValueChange={setFormCity}>
                <SelectTrigger className="bg-slate-900/50 border-slate-700 text-white focus:ring-gold h-9 text-xs">
                  <SelectValue placeholder={t('selectCity')} />
                </SelectTrigger>
                <SelectContent className="bg-[#0A192F] border-slate-700 text-white text-xs">
                  <SelectItem value="casablanca" className="focus:bg-gold focus:text-navy text-xs">{t('casablanca')}</SelectItem>
                  <SelectItem value="marrakech" className="focus:bg-gold focus:text-navy text-xs">{t('marrakech')}</SelectItem>
                  <SelectItem value="kenitra" className="focus:bg-gold focus:text-navy text-xs">{t('kenitra')}</SelectItem>
                  <SelectItem value="tanger" className="focus:bg-gold focus:text-navy text-xs">{t('tanger')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label htmlFor="program" className="text-slate-300">{t('programLabel')}</Label>
              <Select value={formProgram} onValueChange={setFormProgram}>
                <SelectTrigger className="bg-slate-900/50 border-slate-700 text-white focus:ring-gold h-9 text-xs">
                  <SelectValue placeholder={t('selectProgram')} />
                </SelectTrigger>
                <SelectContent className="bg-[#0A192F] border-slate-700 text-white text-xs">
                  <SelectItem value="Brain Boost™ Pré-Examens" className="focus:bg-gold focus:text-navy text-xs">{t('programBrainBoost')}</SelectItem>
                  <SelectItem value="Coin Sérénité (Neuro-Régulation)" className="focus:bg-gold focus:text-navy text-xs">{t('programSerenity')}</SelectItem>
                  <SelectItem value="Neuro-Atelier Enseignants" className="focus:bg-gold focus:text-navy text-xs">{t('programTeachers')}</SelectItem>
                  <SelectItem value="custom" className="focus:bg-gold focus:text-navy text-xs">{t('programCustom')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formProgram === 'custom' && (
              <div className="space-y-1 animate-in fade-in-50 duration-200">
                <Label htmlFor="customProgram" className="text-slate-300">{t('customProgramLabel')}</Label>
                <Input
                  id="customProgram"
                  value={customProgramName}
                  onChange={e => setCustomProgramName(e.target.value)}
                  className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-gold h-9 text-xs"
                  required
                />
              </div>
            )}

            <div className="space-y-1">
              <Label htmlFor="status" className="text-slate-300">{t('statusLabel')}</Label>
              <Select value={formStatus} onValueChange={setFormStatus}>
                <SelectTrigger className="bg-slate-900/50 border-slate-700 text-white focus:ring-gold h-9 text-xs">
                  <SelectValue placeholder={t('selectStatus')} />
                </SelectTrigger>
                <SelectContent className="bg-[#0A192F] border-slate-700 text-white text-xs">
                  <SelectItem value="actif" className="focus:bg-gold focus:text-navy text-xs">{t('active')}</SelectItem>
                  <SelectItem value="en-negociation" className="focus:bg-gold focus:text-navy text-xs">{t('negotiation')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formStatus === 'actif' ? (
              <div className="space-y-1 animate-in fade-in-50 duration-200">
                <Label htmlFor="studentsCount" className="text-slate-300">{t('studentsCountLabel')}</Label>
                <Input
                  id="studentsCount"
                  type="number"
                  min="0"
                  value={formStudentsCount}
                  onChange={e => setFormStudentsCount(Number(e.target.value))}
                  className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-gold h-9 text-xs"
                  required
                />
              </div>
            ) : (
              <div className="space-y-1 animate-in fade-in-50 duration-200">
                <Label htmlFor="nextWorkshop" className="text-slate-300">{t('nextWorkshopLabel')}</Label>
                <Input
                  id="nextWorkshop"
                  type="date"
                  value={formNextWorkshop}
                  onChange={e => setFormNextWorkshop(e.target.value)}
                  className="bg-slate-900/50 border-slate-700 text-white focus-visible:ring-gold h-9 text-xs"
                  required
                />
              </div>
            )}

            <DialogFooter className="pt-2 gap-2">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="border-slate-700 hover:bg-slate-800 text-slate-300 text-xs h-9">
                {t('cancel')}
              </Button>
              <Button type="submit" className="bg-gold hover:bg-gold/90 text-navy font-bold text-xs h-9">
                {t('save')}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  )
}

function PendingApprovalCard({ 
  req, 
  onApprove, 
  onReject 
}: { 
  req: ApprovalRequest, 
  onApprove: (feedback?: string) => void, 
  onReject: (feedback: string) => void 
}) {
  const t = useTranslations('common')
  const [feedback, setFeedback] = useState("")
  const [showRejectForm, setShowRejectForm] = useState(false)

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!feedback.trim()) {
      return
    }
    onReject(feedback)
  }

  return (
    <div className="p-3 border border-border bg-slate-50/50 dark:bg-slate-900/50 rounded-lg text-xs space-y-3 flex flex-col justify-between">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-extrabold text-slate-800 dark:text-white flex items-center gap-1.5">
              {req.type === 'guide' && '📚'}
              {req.type === 'campaign' && '📣'}
              {req.type === 'linkedin' && '💼'}
              {req.type === 'blog' && '🌐'}
              {req.type === 'creative' && '🎨'}
              {req.title}
            </h4>
            <p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">
              {req.type === 'guide' && t('typeGuide')}
              {req.type === 'campaign' && t('typeCampaign')}
              {req.type === 'linkedin' && t('typeLinkedIn')}
              {req.type === 'blog' && t('typeBlog')}
              {req.type === 'creative' && t('typeCreative')}
              {req.budget && ` • ${t('budgetLabel', { budget: req.budget.toLocaleString() })}`}
            </p>
          </div>
        </div>
        <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed bg-white dark:bg-slate-900 p-2 rounded border border-border/50">
          {req.details}
        </p>
        {req.driveUrl && (
          <Button asChild className="mt-2 h-7 text-[10px]">
            <a href={req.driveUrl} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white font-medium">
              {t('openDrive')}
            </a>
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {!showRejectForm ? (
          <div className="flex items-center gap-2">
            <Input 
              value={feedback} 
              onChange={e => setFeedback(e.target.value)} 
              placeholder={t('feedbackPlaceholder')} 
              className="h-7 text-[10px] flex-1 bg-white"
            />
            <Button 
              onClick={() => onApprove(feedback || undefined)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-7 px-3 text-[10px]"
            >
              {t('approve')}
            </Button>
            <Button 
              onClick={() => setShowRejectForm(true)}
              variant="outline"
              className="border-red-200 hover:bg-red-50 text-red-600 font-bold h-7 px-3 text-[10px]"
            >
              {t('reject')}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleRejectSubmit} className="space-y-2">
            <Input 
              value={feedback} 
              onChange={e => setFeedback(e.target.value)} 
              placeholder={t('rejectReasonPlaceholder')} 
              required
              className="h-7 text-[10px] bg-white border-red-300 focus-visible:ring-red-400"
            />
            <div className="flex justify-end gap-1.5">
              <Button 
                type="button" 
                onClick={() => setShowRejectForm(false)}
                variant="ghost" 
                className="h-6 px-2 text-[9px]"
              >
                {t('cancel')}
              </Button>
              <Button 
                type="submit" 
                className="bg-red-600 hover:bg-red-700 text-white font-bold h-6 px-3 text-[9px]"
              >
                {t('confirmReject')}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

