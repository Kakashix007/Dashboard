'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { 
  Calendar, 
  MapPin, 
  User, 
  CheckCircle2, 
  Send, 
  Phone, 
  MessageSquare, 
  ArrowLeft, 
  Activity, 
  Sparkles,
  Smartphone,
  ShieldCheck,
  Heart,
  TrendingDown,
  Brain,
  BookOpen,
  Download,
  ArrowRight,
  Info,
  Check,
  Award
} from 'lucide-react'
import type { Patient, PatientIntake, City } from '@/lib/types'
import { cityLabels } from '@/lib/mock-data'
import { useTranslations } from 'next-intl'
import { useToast } from '@/components/ui/use-toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface PatientPortalProps {
  patient: Patient
  onIntakeSubmit: (patientId: string, intakeData: PatientIntake) => void
}

export function PatientPortal({ patient, onIntakeSubmit }: PatientPortalProps) {
  const t = useTranslations('common')
  const { toast } = useToast()

  // Mobile Simulator States
  const [simulatorView, setSimulatorView] = useState<'whatsapp' | 'form' | 'success'>('whatsapp')
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const [formData, setFormData] = useState<Partial<PatientIntake>>({
    pastTherapy: false,
    pastHospitalization: false,
    closeRelativeHospitalization: false,
    pastOperations: false,
    chronicDisease: false,
    physicalSymptoms: false,
    psychotropicDrugs: false,
    addiction: false,
    consentGiven: false,
    hasChildren: false,
    specialNeedsChild: false,
    hasProfession: false,
    hasSiblings: false,
    childhoodAbuse: false,
    divorceLitigation: false,
    regularSport: false,
    currentDiet: false,
    ...patient.intakeData
  })

  const [activeFormTab, setActiveFormTab] = useState('general')
  const [selectedElectrode, setSelectedElectrode] = useState<'Fz' | 'Cz' | 'T3/T4' | 'O1/O2'>('Fz')
  const [activeArticle, setActiveArticle] = useState<1 | 2 | 3 | null>(null)
  
  // Download simulation states
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)

  const handleInputChange = (field: keyof PatientIntake, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onIntakeSubmit(patient.id, formData as PatientIntake)
    setSimulatorView('success')
  }

  const startIntake = () => {
    setSimulatorView('form')
  }

  // Calculate stats
  const totalSessions = patient.sessionHistory?.length || 0
  const currentSymptomSeverity = totalSessions > 0 
    ? patient.sessionHistory![totalSessions - 1].symptomSeverity 
    : 8

  // Prepare chart data
  const chartData = patient.sessionHistory?.map(s => ({
    name: `S${s.sessionNumber}`,
    Symptômes: s.symptomSeverity,
    Alpha: s.alphaAmplitude || 0,
    Theta: s.thetaAmplitude || 0,
    center: cityLabels[s.center]
  })) || []

  const latestSession = totalSessions > 0 ? patient.sessionHistory![totalSessions - 1] : null
  const latestAlpha = latestSession?.alphaAmplitude || 6.0
  const latestTheta = latestSession?.thetaAmplitude || 5.5

  const handleDownload = () => {
    setIsDownloading(true)
    setDownloadProgress(0)
    
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsDownloading(false)
            
            // Trigger actual mock file download for premium detail feel
            const docContent = `======================================================
INTERNATIONAL NEUROFEEDBACK CENTER - CLINICAL REPORT
======================================================
Patient: ${patient.name}
Age: ${patient.age === 'adult' ? 'Adulte' : 'Enfant'}
Center: ${cityLabels[patient.city]}
Synchronized File Status: Active & Secured

Session History Summary:
Total Sessions Completed: ${totalSessions}
Current Symptom Severity: ${currentSymptomSeverity}/10

qEEG Brain Mapping Analysis:
------------------------------------------------------
- Frontal Lobe (Fz): Alpha Amplitude = ${(latestAlpha * 0.95).toFixed(1)} µV, Theta Amplitude = ${(latestTheta * 1.1).toFixed(1)} µV (Normal - Under stabilization)
- Central Lobe (Cz): Alpha Amplitude = ${(latestAlpha * 1.05).toFixed(1)} µV, Theta Amplitude = ${(latestTheta * 0.95).toFixed(1)} µV (Optimal / Stable)
- Temporal Lobe (T3/T4): Alpha Amplitude = ${(latestAlpha * 1.1).toFixed(1)} µV, Theta Amplitude = ${(latestTheta * 0.9).toFixed(1)} µV (Progressive improvement)
- Occipital Lobe (O1/O2): Alpha Amplitude = ${(latestAlpha * 1.25).toFixed(1)} µV, Theta Amplitude = ${(latestTheta * 0.85).toFixed(1)} µV (Excellent deep relaxation)

Dr. Chadia's Clinical Notes:
"Le patient montre des progrès constants dans l'acquisition du rythme sensorimoteur (SMR). Les fluctuations des ondes lentes (Theta) diminuent graduellement au niveau préfrontal (Fz), ce qui corrèle avec une amélioration des fonctions attentionnelles et exécutives. L'amplitude Alpha occipitale (O1/O2) au repos confirme une bonne intégration de l'état de relaxation profonde. Poursuivre le protocole en cours."

Generated on: ${new Date().toLocaleDateString()}
======================================================`
            const blob = new Blob([docContent], { type: 'text/plain;charset=utf-8' })
            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.href = url
            link.download = `INFC_Report_${patient.name.replace(/\s+/g, '_')}.txt`
            link.click()
            URL.revokeObjectURL(url)
            
            toast({
              title: t('reportDownloaded'),
              description: "Le fichier de rapport clinique a été téléchargé avec succès.",
            })
          }, 400)
          return 100
        }
        return prev + 10
      })
    }, 100)
  }

  const electrodeDetails = {
    Fz: {
      name: t('lobeFrontal'),
      function: t('fzFunction'),
      alpha: (latestAlpha * 0.95).toFixed(1),
      theta: (latestTheta * 1.1).toFixed(1),
      rangeAlpha: '4.0 - 8.0 µV',
      rangeTheta: '5.0 - 9.0 µV',
      status: t('fzStatus'),
      statusColor: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      description: t('fzDesc'),
    },
    Cz: {
      name: t('lobeCentral'),
      function: t('czFunction'),
      alpha: (latestAlpha * 1.05).toFixed(1),
      theta: (latestTheta * 0.95).toFixed(1),
      rangeAlpha: '4.0 - 8.0 µV',
      rangeTheta: '4.0 - 8.0 µV',
      status: t('czStatus'),
      statusColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      description: t('czDesc'),
    },
    'T3/T4': {
      name: t('lobeTemporal'),
      function: t('t3t4Function'),
      alpha: (latestAlpha * 1.1).toFixed(1),
      theta: (latestTheta * 0.9).toFixed(1),
      rangeAlpha: '5.0 - 10.0 µV',
      rangeTheta: '4.0 - 8.0 µV',
      status: t('t3t4Status'),
      statusColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      description: t('t3t4Desc'),
    },
    'O1/O2': {
      name: t('lobeOccipital'),
      function: t('o1o2Function'),
      alpha: (latestAlpha * 1.25).toFixed(1),
      theta: (latestTheta * 0.85).toFixed(1),
      rangeAlpha: '6.0 - 12.0 µV',
      rangeTheta: '3.0 - 7.0 µV',
      status: t('o1o2Status'),
      statusColor: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
      description: t('o1o2Desc'),
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* LEFT COLUMN: Main Tabs Content (8 cols) */}
      <div className="lg:col-span-7">
        <Tabs defaultValue="journey" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-lg">
            <TabsTrigger value="journey" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-navy-dark data-[state=active]:text-gold data-[state=active]:shadow-sm transition-all text-xs font-semibold">
              <Activity className="h-4 w-4 mr-2" />
              {t('tabJourney')}
            </TabsTrigger>
            <TabsTrigger value="reports" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-navy-dark data-[state=active]:text-gold data-[state=active]:shadow-sm transition-all text-xs font-semibold">
              <Brain className="h-4 w-4 mr-2" />
              {t('tabReports')}
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: My Journey & Follow-up */}
          <TabsContent value="journey" className="space-y-6 mt-0">
            {/* Patient Welcome Card */}
            <Card className="border-gold/20 bg-gradient-to-br from-navy-dark via-navy to-navy-dark text-white relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl" />
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold/20 text-gold border border-gold/30 flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5" />
                    {t('centralizedSync')}
                  </span>
                  <span className="text-xs text-slate-300 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {t('registrationCenter', { city: cityLabels[patient.city] })}
                  </span>
                </div>
                <CardTitle className="text-2xl mt-4 flex items-center gap-2">
                  {t('welcomePatient', { name: patient.name })}
                  <Sparkles className="h-5 w-5 text-gold animate-pulse" />
                </CardTitle>
                <CardDescription className="text-slate-300">
                  {t('portalWelcomeDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <p className="text-xs text-slate-400">{t('sessionsCompleted')}</p>
                    <p className="text-2xl font-bold text-gold">{totalSessions}</p>
                    <p className="text-[10px] text-slate-400">{t('ongoingProgram')}</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <p className="text-xs text-slate-400">{t('symptomIntensity')}</p>
                    <p className="text-2xl font-bold text-accent">{currentSymptomSeverity}/10</p>
                    <p className="text-[10px] text-slate-400">
                      {totalSessions > 0 ? t('steadyDecrease') : t('initialAssessment')}
                    </p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10 col-span-2 md:col-span-1">
                    <p className="text-xs text-slate-400">{t('singleDossierStatus')}</p>
                    <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mt-1">
                      <ShieldCheck className="h-4 w-4" /> {t('onlineSecure')}
                    </p>
                    <p className="text-[9px] text-slate-400 mt-1">
                      {t('accessibleAt')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Journey Timeline */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gold" />
                  {t('myInterCenterHistory')}
                </CardTitle>
                <CardDescription>
                  {t('interCenterDesc')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-6 ml-3">
                  {/* If no session history */}
                  {totalSessions === 0 && (
                    <div className="py-4 text-center text-muted-foreground text-sm">
                      {t('startJourneyText')}
                    </div>
                  )}

                  {/* Loop session history */}
                  {patient.sessionHistory?.map((session, idx) => (
                    <div key={session.id} className="relative">
                      {/* Timeline dot */}
                      <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-slate-950 border-2 border-gold">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      </span>
                      
                      <div className="p-4 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="font-semibold text-sm">
                              {t('sessionTitle', { 
                                num: session.sessionNumber, 
                                type: session.sessionNumber === 1 ? t('session1Type') : t('sessionNType') 
                              })}
                            </h4>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                              <User className="h-3 w-3" />
                              {t('practitionerLabel', { name: session.practitionerName })}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gold/15 text-gold border border-gold/25 flex items-center gap-1 capitalize">
                              <MapPin className="h-2.5 w-2.5" />
                              {cityLabels[session.center]}
                            </span>
                            <span className="text-xs text-muted-foreground">{session.date}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                          {session.clinicalNotes}
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-[11px]">
                          <span className="text-slate-500">
                            <strong className="text-accent">{t('symptomSeverityLabel', { val: session.symptomSeverity })}</strong>
                          </span>
                          {session.alphaAmplitude && (
                            <span className="text-slate-500">
                              <strong>{t('alphaAmplitudeVal', { val: session.alphaAmplitude })}</strong>
                            </span>
                          )}
                          {session.thetaAmplitude && (
                            <span className="text-slate-500">
                              <strong>{t('thetaAmplitudeVal', { val: session.thetaAmplitude })}</strong>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Progress Charts */}
            {totalSessions > 0 && (
              <Card className="border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-accent" />
                    {t('symptomEvolutionTitle')}
                  </CardTitle>
                  <CardDescription>
                    {t('symptomEvolutionDesc')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[220px] w-full">
                    {isMounted ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                          <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                          <Tooltip 
                            contentStyle={{ fontSize: 11, borderRadius: 8 }}
                            formatter={(value, name) => [value, name === 'Symptômes' ? 'Intensité Symptômes' : name]} 
                          />
                          <Line type="monotone" dataKey="Symptômes" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="Alpha" stroke="var(--gold)" strokeWidth={2} dot={{ r: 3 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full w-full bg-slate-100 dark:bg-slate-800/50 animate-pulse rounded-lg min-h-[180px]" />
                    )}
                  </div>
                  <div className="flex items-center justify-center gap-6 mt-2 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-0.5 bg-accent border-b-2 border-accent" />
                      <span>{t('symptomGoal')}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-0.5 bg-gold border-b-2 border-gold" />
                      <span>{t('alphaAmplitudeLabel')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* TAB 2: Reports & Neuro-Education */}
          <TabsContent value="reports" className="space-y-6 mt-0">
            
            {/* SECTION A: Brain Mapping Visualizer */}
            <Card className="border-border/50 overflow-hidden relative bg-slate-50/50 dark:bg-slate-900/50">
              <CardHeader className="pb-4 border-b border-border/50 bg-white dark:bg-slate-950">
                <CardTitle className="text-base flex items-center gap-2">
                  <Brain className="h-5 w-5 text-gold" />
                  {t('qEEGMappingTitle')}
                </CardTitle>
                <CardDescription>
                  {t('brainMapTitle')}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 flex flex-col sm:flex-row">
                
                {/* SVG Brain Map */}
                <div className="w-full sm:w-1/2 p-6 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-border/50">
                  <div className="relative w-48 h-56 bg-slate-200 dark:bg-slate-800 rounded-full border-[3px] border-slate-300 dark:border-slate-700 overflow-hidden shadow-inner flex items-center justify-center transition-all hover:border-gold/50">
                    {/* Nose marker */}
                    <div className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-8 h-4 bg-slate-300 dark:bg-slate-700 rounded-t-full z-10" />
                    {/* Ears markers */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-[-5px] w-3 h-10 bg-slate-300 dark:bg-slate-700 rounded-l-full" />
                    <div className="absolute top-1/2 -translate-y-1/2 right-[-5px] w-3 h-10 bg-slate-300 dark:bg-slate-700 rounded-r-full" />
                    
                    {/* Electrodes / Hotspots */}
                    <button 
                      onClick={() => setSelectedElectrode('Fz')}
                      className={`absolute top-[20%] left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] transition-all z-20 shadow-md ${selectedElectrode === 'Fz' ? 'bg-gold border-white text-navy-dark scale-110 shadow-gold/40' : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-500 hover:border-gold cursor-pointer'}`}
                    >
                      Fz
                    </button>
                    
                    <button 
                      onClick={() => setSelectedElectrode('Cz')}
                      className={`absolute top-[45%] left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] transition-all z-20 shadow-md ${selectedElectrode === 'Cz' ? 'bg-emerald-400 border-white text-navy-dark scale-110 shadow-emerald-400/40' : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-500 hover:border-emerald-400 cursor-pointer'}`}
                    >
                      Cz
                    </button>

                    <button 
                      onClick={() => setSelectedElectrode('T3/T4')}
                      className={`absolute top-[50%] left-[10%] w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] transition-all z-20 shadow-md ${selectedElectrode === 'T3/T4' ? 'bg-emerald-400 border-white text-navy-dark scale-110 shadow-emerald-400/40' : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-500 hover:border-emerald-400 cursor-pointer'}`}
                    >
                      T3
                    </button>
                    <button 
                      onClick={() => setSelectedElectrode('T3/T4')}
                      className={`absolute top-[50%] right-[10%] w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] transition-all z-20 shadow-md ${selectedElectrode === 'T3/T4' ? 'bg-emerald-400 border-white text-navy-dark scale-110 shadow-emerald-400/40' : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-500 hover:border-emerald-400 cursor-pointer'}`}
                    >
                      T4
                    </button>

                    <button 
                      onClick={() => setSelectedElectrode('O1/O2')}
                      className={`absolute bottom-[15%] left-[30%] w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] transition-all z-20 shadow-md ${selectedElectrode === 'O1/O2' ? 'bg-emerald-400 border-white text-navy-dark scale-110 shadow-emerald-400/40' : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-500 hover:border-emerald-400 cursor-pointer'}`}
                    >
                      O1
                    </button>
                    <button 
                      onClick={() => setSelectedElectrode('O1/O2')}
                      className={`absolute bottom-[15%] right-[30%] w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-[10px] transition-all z-20 shadow-md ${selectedElectrode === 'O1/O2' ? 'bg-emerald-400 border-white text-navy-dark scale-110 shadow-emerald-400/40' : 'bg-white dark:bg-slate-900 border-slate-400 text-slate-500 hover:border-emerald-400 cursor-pointer'}`}
                    >
                      O2
                    </button>

                    {/* Gradient overlay to simulate brain map activity */}
                    <div className="absolute inset-0 bg-gradient-radial from-transparent via-emerald-500/10 to-transparent pointer-events-none mix-blend-overlay" />
                  </div>
                </div>

                {/* Details Panel */}
                <div className="w-full sm:w-1/2 p-6 bg-white dark:bg-slate-950 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1">{electrodeDetails[selectedElectrode].name}</h4>
                      <p className="text-xs text-slate-500 font-medium">{electrodeDetails[selectedElectrode].function}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                        <p className="text-[10px] text-slate-400 mb-1 flex items-center gap-1">
                          <Activity className="h-3 w-3 text-gold" /> {t('alphaWaves')}
                        </p>
                        <p className="font-bold text-sm text-slate-700 dark:text-slate-200">{t('measuredPower', { power: electrodeDetails[selectedElectrode].alpha })}</p>
                        <p className="text-[9px] text-slate-400 mt-0.5">{t('normalRange', { range: electrodeDetails[selectedElectrode].rangeAlpha })}</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                        <p className="text-[10px] text-slate-400 mb-1 flex items-center gap-1">
                          <Activity className="h-3 w-3 text-accent" /> {t('thetaWaves')}
                        </p>
                        <p className="font-bold text-sm text-slate-700 dark:text-slate-200">{t('measuredPower', { power: electrodeDetails[selectedElectrode].theta })}</p>
                        <p className="text-[9px] text-slate-400 mt-0.5">{t('normalRange', { range: electrodeDetails[selectedElectrode].rangeTheta })}</p>
                      </div>
                    </div>

                    <div className={`p-2 rounded border ${electrodeDetails[selectedElectrode].statusColor} inline-flex items-center gap-1.5 text-xs font-semibold`}>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {electrodeDetails[selectedElectrode].status}
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-muted/30 p-3 rounded-lg">
                      {electrodeDetails[selectedElectrode].description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* SECTION B: Clinical Notes & Download */}
            <Card className="border-border/50">
              <CardHeader className="pb-3 border-b border-border/50 bg-slate-50/50 dark:bg-slate-900/50">
                <CardTitle className="text-base flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5 text-accent" />
                    {t('observationsChadia')}
                  </div>
                  <span className="text-[10px] font-normal px-2 py-1 bg-white dark:bg-slate-950 rounded border text-slate-500 shadow-sm">
                    Confidentiel
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent/50 rounded-full" />
                  <p className="pl-4 text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                    &ldquo;{latestSession?.clinicalNotes || "Le patient montre des progrès constants dans l'acquisition du rythme sensorimoteur (SMR). Poursuivre le protocole en cours."}&rdquo;
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-navy-light to-navy dark:from-slate-900 dark:to-slate-950 p-4 rounded-xl border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white shadow-sm mt-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 bg-gold/20 rounded-lg flex items-center justify-center shrink-0 border border-gold/30">
                      <Download className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-sm">{t('downloadFullReport')}</h5>
                      <p className="text-xs text-slate-300 mt-0.5">Format PDF • Inclut les cartes de chaleur et spectres</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handleDownload} 
                    disabled={isDownloading}
                    className="bg-gold hover:bg-gold/90 text-navy-dark font-semibold text-xs whitespace-nowrap min-w-[140px] relative overflow-hidden"
                  >
                    {isDownloading ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-navy/10">
                        <div className="h-1 w-full absolute bottom-0 left-0 bg-navy/20">
                          <div className="h-full bg-gold transition-all duration-100 ease-linear" style={{ width: `${downloadProgress}%` }} />
                        </div>
                        {t('downloadingReport').split('.')[0]}... {downloadProgress}%
                      </div>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-1.5" /> Télécharger
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* SECTION C: Neuro-Educational Library */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-5 w-5 text-gold" />
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">{t('eduLibraryTitle')}</h3>
                  <p className="text-xs text-slate-500">{t('eduLibraryDesc')}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Card 1 */}
                <div 
                  onClick={() => setActiveArticle(1)}
                  className="group bg-white dark:bg-slate-950 p-4 rounded-xl border border-border/50 shadow-sm hover:shadow-gold/20 hover:border-gold/50 cursor-pointer transition-all flex flex-col h-full"
                >
                  <div className="h-10 w-10 rounded-lg bg-navy/5 text-navy dark:bg-slate-800 dark:text-gold flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Brain className="h-5 w-5" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-2 group-hover:text-gold transition-colors">{t('guide1Title')}</h5>
                  <p className="text-xs text-slate-500 leading-relaxed flex-grow">{t('guide1Desc')}</p>
                  <div className="mt-4 flex items-center text-[10px] font-semibold text-gold opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0">
                    Lire le guide <ArrowRight className="h-3 w-3 ml-1" />
                  </div>
                </div>

                {/* Card 2 */}
                <div 
                  onClick={() => setActiveArticle(2)}
                  className="group bg-white dark:bg-slate-950 p-4 rounded-xl border border-border/50 shadow-sm hover:shadow-emerald-500/20 hover:border-emerald-500/50 cursor-pointer transition-all flex flex-col h-full"
                >
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Heart className="h-5 w-5" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-2 group-hover:text-emerald-500 transition-colors">{t('guide2Title')}</h5>
                  <p className="text-xs text-slate-500 leading-relaxed flex-grow">{t('guide2Desc')}</p>
                  <div className="mt-4 flex items-center text-[10px] font-semibold text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0">
                    Lire le guide <ArrowRight className="h-3 w-3 ml-1" />
                  </div>
                </div>

                {/* Card 3 */}
                <div 
                  onClick={() => setActiveArticle(3)}
                  className="group bg-white dark:bg-slate-950 p-4 rounded-xl border border-border/50 shadow-sm hover:shadow-indigo-500/20 hover:border-indigo-500/50 cursor-pointer transition-all flex flex-col h-full"
                >
                  <div className="h-10 w-10 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Check className="h-5 w-5" />
                  </div>
                  <h5 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-500 transition-colors">{t('guide3Title')}</h5>
                  <p className="text-xs text-slate-500 leading-relaxed flex-grow">{t('guide3Desc')}</p>
                  <div className="mt-4 flex items-center text-[10px] font-semibold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0">
                    Lire le guide <ArrowRight className="h-3 w-3 ml-1" />
                  </div>
                </div>

              </div>
            </div>

          </TabsContent>
        </Tabs>
      </div>

      {/* RIGHT COLUMN: WhatsApp Phone Simulator (5 cols) */}
      <div className="lg:col-span-5 flex justify-center">
        <div className="w-full max-w-[360px] relative">
          
          {/* Phone Frame */}
          <div className="border-[12px] border-slate-900 dark:border-slate-800 rounded-[36px] bg-slate-950 shadow-2xl overflow-hidden aspect-[9/18.5] flex flex-col relative w-full">
            
            {/* Camera notch */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-full z-50 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-950 mr-4" />
              <div className="w-16 h-1 bg-slate-800 rounded-full" />
            </div>

            {/* StatusBar */}
            <div className="h-10 bg-[#075e54] text-white flex items-end justify-between px-6 pb-1 text-[11px] font-semibold">
              <span>12:00</span>
              <div className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                <span>5G</span>
                <span>100%</span>
              </div>
            </div>

            {/* Screen Content Wrapper */}
            <div className="flex-1 flex flex-col bg-[#efeae2] relative overflow-hidden">
              
              {/* VIEW 1: WhatsApp Chat Thread */}
              {simulatorView === 'whatsapp' && (
                <div className="flex-1 flex flex-col h-full">
                  {/* WhatsApp Header */}
                  <div className="bg-[#075e54] text-white p-3 flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-teal-800 flex items-center justify-center font-bold text-xs">
                      INFC
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs leading-tight">INFC Assistant Client</h4>
                      <p className="text-[10px] text-teal-200">En ligne</p>
                    </div>
                  </div>

                  {/* Messages Scroll Area */}
                  <div className="flex-1 p-3 space-y-3 overflow-y-auto text-xs">
                    <div className="bg-white text-slate-800 p-2.5 rounded-lg rounded-tl-none max-w-[85%] shadow-sm">
                      <p>Bonjour {patient.name}, et bienvenue à l&apos;International Neurofeedback Center ! 👋</p>
                      <span className="text-[9px] text-slate-400 float-right mt-1">11:58</span>
                    </div>

                    <div className="bg-white text-slate-800 p-2.5 rounded-lg rounded-tl-none max-w-[85%] shadow-sm">
                      <p>Afin de préparer votre premier rendez-vous, nous avons besoin que vous remplissiez votre <strong>Fiche de Renseignement</strong> médicale.</p>
                      <span className="text-[9px] text-slate-400 float-right mt-1">11:59</span>
                    </div>

                    <div className="bg-white text-slate-800 p-2.5 rounded-lg rounded-tl-none max-w-[85%] shadow-sm">
                      <p>Plutôt que de remplir un long questionnaire sur notre tablette en clinique, vous pouvez le faire directement sur votre téléphone ! 📱</p>
                      <span className="text-[9px] text-slate-400 float-right mt-1">11:59</span>
                    </div>

                    <div className="bg-[#dcf8c6] text-slate-800 p-3 rounded-lg rounded-tr-none ml-auto max-w-[85%] shadow-sm space-y-2 border border-emerald-100">
                      <p className="font-semibold text-[11px] text-emerald-800">Fiche de Renseignement</p>
                      <p className="text-[10px] text-slate-600">Formulaire d&apos;évaluation clinique et antécédents familiaux.</p>
                      <Button 
                        onClick={startIntake} 
                        className="w-full bg-[#25d366] hover:bg-[#20ba5a] text-white text-xs py-1.5 h-auto rounded font-semibold flex items-center justify-center gap-1"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Remplir ma Fiche
                      </Button>
                    </div>
                  </div>

                  {/* Message Input Footer */}
                  <div className="bg-white p-2 flex items-center gap-2 border-t border-slate-200">
                    <div className="flex-1 bg-slate-100 rounded-full px-3 py-1.5 text-xs text-slate-400">
                      Tapez un message...
                    </div>
                    <Button size="icon" className="h-8 w-8 rounded-full bg-[#075e54] text-white">
                      <Send className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              )}

              {/* VIEW 2: Mobile Intake Web View Form */}
              {simulatorView === 'form' && (
                <div className="flex-1 flex flex-col bg-slate-50 h-full overflow-hidden">
                  
                  {/* Web Page Header inside phone */}
                  <div className="bg-white border-b border-slate-200 p-3 flex items-center gap-2 shadow-sm shrink-0">
                    <button onClick={() => setSimulatorView('whatsapp')} className="text-slate-500 hover:text-slate-800">
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <div className="flex-1 text-center pr-4">
                      <h4 className="font-bold text-[11px] text-[#075e54] tracking-tight">INTERNATIONAL NEUROFEEDBACK CENTER</h4>
                      <p className="text-[9px] text-slate-400 font-semibold">Fiche de Renseignement</p>
                    </div>
                  </div>

                  {/* Form Scroll Container */}
                  <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
                    
                    {/* Horizontal Form Steps inside Mobile */}
                    <div className="flex justify-between border-b border-slate-200 pb-2 mb-2 shrink-0 overflow-x-auto gap-2">
                      <button 
                        type="button" 
                        onClick={() => setActiveFormTab('general')}
                        className={`pb-1 text-[10px] font-semibold whitespace-nowrap ${activeFormTab === 'general' ? 'text-gold border-b-2 border-gold' : 'text-slate-400'}`}
                      >
                        1. Général
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setActiveFormTab('famille')}
                        className={`pb-1 text-[10px] font-semibold whitespace-nowrap ${activeFormTab === 'famille' ? 'text-gold border-b-2 border-gold' : 'text-slate-400'}`}
                      >
                        2. Famille
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setActiveFormTab('medical')}
                        className={`pb-1 text-[10px] font-semibold whitespace-nowrap ${activeFormTab === 'medical' ? 'text-gold border-b-2 border-gold' : 'text-slate-400'}`}
                      >
                        3. Médical
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setActiveFormTab('lifestyle')}
                        className={`pb-1 text-[10px] font-semibold whitespace-nowrap ${activeFormTab === 'lifestyle' ? 'text-gold border-b-2 border-gold' : 'text-slate-400'}`}
                      >
                        4. Objectifs
                      </button>
                    </div>

                    {/* Tab 1: General Info */}
                    {activeFormTab === 'general' && (
                      <div className="space-y-3">
                        <h5 className="font-bold text-[11px] text-slate-700 uppercase tracking-wider">Informations Générales</h5>
                        
                        <div className="space-y-1">
                          <Label className="text-[10px]">Lieu de naissance</Label>
                          <Input 
                            value={formData.birthPlace || ''} 
                            onChange={(e) => handleInputChange('birthPlace', e.target.value)} 
                            placeholder="Ex: Casablanca" 
                            className="h-8 text-xs bg-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <Label className="text-[10px]">Situation de vie actuelle</Label>
                          <Textarea 
                            value={formData.currentLifeSituation || ''} 
                            onChange={(e) => handleInputChange('currentLifeSituation', e.target.value)} 
                            placeholder="Situation personnelle ou familiale..." 
                            className="text-xs bg-white min-h-[50px] p-2"
                          />
                        </div>

                        <div className="space-y-1.5 border-t border-slate-100 pt-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Avez-vous des enfants ?</Label>
                            <Checkbox 
                              checked={formData.hasChildren} 
                              onCheckedChange={(val) => handleInputChange('hasChildren', !!val)}
                            />
                          </div>
                          {formData.hasChildren && (
                            <div className="space-y-2 mt-1.5 pl-2 border-l border-slate-200">
                              <Label className="text-[9px]">Précisez prénoms, sexes et âges</Label>
                              <Textarea 
                                value={formData.childrenDetails || ''} 
                                onChange={(e) => handleInputChange('childrenDetails', e.target.value)} 
                                placeholder="Prénoms et âges..." 
                                className="text-xs bg-white min-h-[40px] p-1.5"
                              />
                              
                              <div className="flex items-center justify-between mt-1">
                                <Label className="text-[9px]">Enfant à besoins spécifiques ?</Label>
                                <Checkbox 
                                  checked={formData.specialNeedsChild} 
                                  onCheckedChange={(val) => handleInputChange('specialNeedsChild', !!val)}
                                />
                              </div>
                              {formData.specialNeedsChild && (
                                <Textarea 
                                  value={formData.specialNeedsChildDetails || ''} 
                                  onChange={(e) => handleInputChange('specialNeedsChildDetails', e.target.value)} 
                                  placeholder="Expliquez brièvement..." 
                                  className="text-xs bg-white min-h-[40px] p-1.5 mt-1"
                                />
                              )}
                            </div>
                          )}
                        </div>

                        <div className="space-y-1.5 border-t border-slate-100 pt-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Exercez-vous une activité professionnelle ?</Label>
                            <Checkbox 
                              checked={formData.hasProfession} 
                              onCheckedChange={(val) => handleInputChange('hasProfession', !!val)}
                            />
                          </div>
                          {formData.hasProfession && (
                            <div className="space-y-2 mt-1.5">
                              <Input 
                                value={formData.professionName || ''} 
                                onChange={(e) => handleInputChange('professionName', e.target.value)} 
                                placeholder="Profession..." 
                                className="h-8 text-xs bg-white"
                              />
                              <Textarea 
                                value={formData.professionSatisfaction || ''} 
                                onChange={(e) => handleInputChange('professionSatisfaction', e.target.value)} 
                                placeholder="Comment vous sentez-vous professionnellement ?" 
                                className="text-xs bg-white min-h-[40px] p-1.5"
                              />
                            </div>
                          )}
                        </div>

                        <Button 
                          type="button" 
                          onClick={() => setActiveFormTab('famille')} 
                          className="w-full bg-[#075e54] text-white text-xs h-8 mt-2"
                        >
                          Suivant : Histoire Familiale
                        </Button>
                      </div>
                    )}

                    {/* Tab 2: Family History */}
                    {activeFormTab === 'famille' && (
                      <div className="space-y-3">
                        <h5 className="font-bold text-[11px] text-slate-700 uppercase tracking-wider">Histoire Familiale</h5>
                        
                        {/* Father details */}
                        <div className="space-y-2 border-b border-slate-100 pb-2">
                          <p className="font-semibold text-[10px] text-slate-600">Le Père</p>
                          <div className="grid grid-cols-2 gap-2">
                            <Input 
                              value={formData.fatherName || ''} 
                              onChange={(e) => handleInputChange('fatherName', e.target.value)} 
                              placeholder="Nom du père" 
                              className="h-8 text-xs bg-white"
                            />
                            <Input 
                              value={formData.fatherAge || ''} 
                              onChange={(e) => handleInputChange('fatherAge', e.target.value)} 
                              placeholder="Âge" 
                              className="h-8 text-xs bg-white"
                            />
                          </div>
                          <Input 
                            value={formData.fatherHealth || ''} 
                            onChange={(e) => handleInputChange('fatherHealth', e.target.value)} 
                            placeholder="État de santé" 
                            className="h-8 text-xs bg-white"
                          />
                          <Textarea 
                            value={formData.fatherPersonality || ''} 
                            onChange={(e) => handleInputChange('fatherPersonality', e.target.value)} 
                            placeholder="Décrivez sa personnalité..." 
                            className="text-xs bg-white min-h-[45px] p-1.5"
                          />
                        </div>

                        {/* Mother details */}
                        <div className="space-y-2 border-b border-slate-100 pb-2">
                          <p className="font-semibold text-[10px] text-slate-600">La Mère</p>
                          <div className="grid grid-cols-2 gap-2">
                            <Input 
                              value={formData.motherName || ''} 
                              onChange={(e) => handleInputChange('motherName', e.target.value)} 
                              placeholder="Nom de la mère" 
                              className="h-8 text-xs bg-white"
                            />
                            <Input 
                              value={formData.motherAge || ''} 
                              onChange={(e) => handleInputChange('motherAge', e.target.value)} 
                              placeholder="Âge" 
                              className="h-8 text-xs bg-white"
                            />
                          </div>
                          <Input 
                            value={formData.motherHealth || ''} 
                            onChange={(e) => handleInputChange('motherHealth', e.target.value)} 
                            placeholder="État de santé" 
                            className="h-8 text-xs bg-white"
                          />
                          <Textarea 
                            value={formData.motherRelationship || ''} 
                            onChange={(e) => handleInputChange('motherRelationship', e.target.value)} 
                            placeholder="Relation avec votre mère..." 
                            className="text-xs bg-white min-h-[45px] p-1.5"
                          />
                        </div>

                        {/* Siblings */}
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Avez-vous des frères et sœurs ?</Label>
                            <Checkbox 
                              checked={formData.hasSiblings} 
                              onCheckedChange={(val) => handleInputChange('hasSiblings', !!val)}
                            />
                          </div>
                          {formData.hasSiblings && (
                            <Textarea 
                              value={formData.siblingsDetails || ''} 
                              onChange={(e) => handleInputChange('siblingsDetails', e.target.value)} 
                              placeholder="Noms, âges et description..." 
                              className="text-xs bg-white min-h-[45px] p-1.5"
                            />
                          )}
                        </div>

                        {/* Childhood Abuses */}
                        <div className="space-y-1.5 pt-1 border-t border-slate-100 mt-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-[9px] text-red-600">Victime d&apos;abus durant l&apos;enfance ?</Label>
                            <Checkbox 
                              checked={formData.childhoodAbuse} 
                              onCheckedChange={(val) => handleInputChange('childhoodAbuse', !!val)}
                            />
                          </div>
                          {formData.childhoodAbuse && (
                            <Textarea 
                              value={formData.childhoodAbuseDetails || ''} 
                              onChange={(e) => handleInputChange('childhoodAbuseDetails', e.target.value)} 
                              placeholder="Veuillez résumer en quelques mots..." 
                              className="text-xs bg-white min-h-[45px] p-1.5 border-red-200"
                            />
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setActiveFormTab('general')} 
                            className="h-8 text-xs"
                          >
                            Retour
                          </Button>
                          <Button 
                            type="button" 
                            onClick={() => setActiveFormTab('medical')} 
                            className="bg-[#075e54] text-white text-xs h-8"
                          >
                            Suivant
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Tab 3: Medical / Psych */}
                    {activeFormTab === 'medical' && (
                      <div className="space-y-3">
                        <h5 className="font-bold text-[11px] text-slate-700 uppercase tracking-wider">Antécédents Médicaux</h5>
                        
                        {/* Past therapy */}
                        <div className="space-y-1.5 pb-2 border-b border-slate-100">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Déjà suivi une thérapie ?</Label>
                            <Checkbox 
                              checked={formData.pastTherapy} 
                              onCheckedChange={(val) => handleInputChange('pastTherapy', !!val)}
                            />
                          </div>
                          {formData.pastTherapy && (
                            <div className="space-y-2 mt-1">
                              <Input 
                                value={formData.pastTherapyDetails || ''} 
                                onChange={(e) => handleInputChange('pastTherapyDetails', e.target.value)} 
                                placeholder="Problématiques ?" 
                                className="h-8 text-xs bg-white"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <Input 
                                  value={formData.pastTherapyDate || ''} 
                                  onChange={(e) => handleInputChange('pastTherapyDate', e.target.value)} 
                                  placeholder="Quand ?" 
                                  className="h-8 text-xs bg-white"
                                />
                                <Input 
                                  value={formData.pastTherapyDuration || ''} 
                                  onChange={(e) => handleInputChange('pastTherapyDuration', e.target.value)} 
                                  placeholder="Durée ?" 
                                  className="h-8 text-xs bg-white"
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Psychiatric Hospitalization */}
                        <div className="space-y-1.5 pb-2 border-b border-slate-100">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Hospitalisation psychiatrique ?</Label>
                            <Checkbox 
                              checked={formData.pastHospitalization} 
                              onCheckedChange={(val) => handleInputChange('pastHospitalization', !!val)}
                            />
                          </div>
                          {formData.pastHospitalization && (
                            <Textarea 
                              value={formData.pastHospitalizationDetails || ''} 
                              onChange={(e) => handleInputChange('pastHospitalizationDetails', e.target.value)} 
                              placeholder="Date et motifs..." 
                              className="text-xs bg-white min-h-[40px] p-1.5"
                            />
                          )}
                        </div>

                        {/* Medical Operations */}
                        <div className="space-y-1.5 pb-2 border-b border-slate-100">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Opérations chirurgicales ?</Label>
                            <Checkbox 
                              checked={formData.pastOperations} 
                              onCheckedChange={(val) => handleInputChange('pastOperations', !!val)}
                            />
                          </div>
                          {formData.pastOperations && (
                            <Textarea 
                              value={formData.pastOperationsDetails || ''} 
                              onChange={(e) => handleInputChange('pastOperationsDetails', e.target.value)} 
                              placeholder="Diagnostics et dates..." 
                              className="text-xs bg-white min-h-[40px] p-1.5"
                            />
                          )}
                        </div>

                        {/* Psychotropes & Addictions */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label className="text-[10px]">Médicaments psychotropes ?</Label>
                            <Checkbox 
                              checked={formData.psychotropicDrugs} 
                              onCheckedChange={(val) => handleInputChange('psychotropicDrugs', !!val)}
                            />
                          </div>
                          {formData.psychotropicDrugs && (
                            <Textarea 
                              value={formData.psychotropicDrugsDetails || ''} 
                              onChange={(e) => handleInputChange('psychotropicDrugsDetails', e.target.value)} 
                              placeholder="Médicaments et fréquence..." 
                              className="text-xs bg-white min-h-[40px] p-1.5"
                            />
                          )}

                          <div className="flex items-center justify-between pt-1">
                            <Label className="text-[10px]">Symptômes d&apos;addiction ?</Label>
                            <Checkbox 
                              checked={formData.addiction} 
                              onCheckedChange={(val) => handleInputChange('addiction', !!val)}
                            />
                          </div>
                          {formData.addiction && (
                            <Textarea 
                              value={formData.addictionDetails || ''} 
                              onChange={(e) => handleInputChange('addictionDetails', e.target.value)} 
                              placeholder="Précisez type d'addiction..." 
                              className="text-xs bg-white min-h-[40px] p-1.5"
                            />
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setActiveFormTab('famille')} 
                            className="h-8 text-xs"
                          >
                            Retour
                          </Button>
                          <Button 
                            type="button" 
                            onClick={() => setActiveFormTab('lifestyle')} 
                            className="bg-[#075e54] text-white text-xs h-8"
                          >
                            Suivant
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Tab 4: Lifestyle & lifeGoals & Consent */}
                    {activeFormTab === 'lifestyle' && (
                      <div className="space-y-3">
                        <h5 className="font-bold text-[11px] text-slate-700 uppercase tracking-wider">Vie & Consentement</h5>
                        
                        <div className="space-y-1">
                          <Label className="text-[10px]">Objectifs de vie principal</Label>
                          <Textarea 
                            value={formData.lifeGoals || ''} 
                            onChange={(e) => handleInputChange('lifeGoals', e.target.value)} 
                            placeholder="Quels sont vos buts ?" 
                            className="text-xs bg-white min-h-[45px] p-1.5"
                          />
                        </div>

                        <div className="space-y-1">
                          <Label className="text-[10px]">Vos plus grandes peurs</Label>
                          <Textarea 
                            value={formData.biggestFears || ''} 
                            onChange={(e) => handleInputChange('biggestFears', e.target.value)} 
                            placeholder="Décrivez vos craintes principales..." 
                            className="text-xs bg-white min-h-[45px] p-1.5"
                          />
                        </div>

                        <div className="flex items-center gap-2 border border-gold/30 bg-gold/5 p-2 rounded-md mt-2">
                          <Checkbox 
                            id="consent" 
                            checked={formData.consentGiven} 
                            onCheckedChange={(val) => handleInputChange('consentGiven', !!val)}
                          />
                          <Label htmlFor="consent" className="text-[9px] text-slate-700 leading-tight">
                            J&apos;accepte le consentement éclairé au Neurofeedback dynamique.
                          </Label>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-200">
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setActiveFormTab('medical')} 
                            className="h-8 text-xs"
                          >
                            Retour
                          </Button>
                          <Button 
                            type="submit" 
                            disabled={!formData.consentGiven}
                            className="bg-[#25d366] hover:bg-[#20ba5a] text-white text-xs h-8 font-semibold"
                          >
                            Valider la Fiche
                          </Button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              )}

              {/* VIEW 3: Form success screen */}
              {simulatorView === 'success' && (
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 animate-bounce">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-800">Fiche Transmise !</h4>
                    <p className="text-xs text-slate-500 mt-2">
                      Merci d&apos;avoir rempli votre fiche de renseignement. Vos données sont synchronisées dans votre dossier unique.
                    </p>
                  </div>
                  <div className="w-full bg-[#dcf8c6] border border-emerald-100 p-3 rounded-lg text-[11px] text-slate-700 text-left">
                    <p className="font-semibold text-emerald-800 mb-1 flex items-center gap-1">
                      <ShieldCheck className="h-4 w-4" /> Dossier centralisé sync
                    </p>
                    <p>Vos informations sont maintenant disponibles pour le <strong>Dr. Chadia</strong> et l&apos;ensemble de l&apos;équipe clinique.</p>
                  </div>
                  <Button 
                    onClick={() => setSimulatorView('whatsapp')} 
                    variant="outline" 
                    className="text-xs h-8 mt-4"
                  >
                    Retour à la discussion
                  </Button>
                </div>
              )}

            </div>
          </div>
          
          {/* Label indicating simulator */}
          <div className="absolute -bottom-6 left-0 right-0 text-center">
            <span className="text-[10px] text-muted-foreground flex items-center justify-center gap-1">
              <Smartphone className="h-3 w-3" /> Simulateur de téléphone (WhatsApp & Onboarding)
            </span>
          </div>

        </div>
      </div>

      </div>

      {/* Dialog for reading articles */}
      <Dialog open={activeArticle !== null} onOpenChange={(open) => !open && setActiveArticle(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-gold" />
              {activeArticle && t(`guide${activeArticle}Title`)}
            </DialogTitle>
            <DialogDescription>
              {activeArticle && t(`guide${activeArticle}Desc`)}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
            <p>{activeArticle && t(`guide${activeArticle}Content`)}</p>
          </div>
          <div className="flex justify-end pt-2 border-t border-border">
            <Button onClick={() => setActiveArticle(null)} className="bg-navy hover:bg-navy-dark text-white text-xs">
              Fermer
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
