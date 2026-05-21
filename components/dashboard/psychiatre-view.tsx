'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { 
  Brain, 
  User, 
  FileText, 
  MapPin, 
  ArrowLeftRight, 
  Check, 
  RefreshCw,
  PlusCircle,
  Activity,
  Heart,
  TrendingDown,
  Phone,
  AlertTriangle,
  Mail
} from 'lucide-react'
import type { Patient, SessionLog, City, PatientIntake } from '@/lib/types'
import { cityLabels } from '@/lib/mock-data'

interface PsychiatreViewProps {
  patientsList: Patient[]
  onUpdatePatient: (updatedPatient: Patient) => void
}

export function PsychiatreView({ patientsList, onUpdatePatient }: PsychiatreViewProps) {
  const [selectedPatientId, setSelectedPatientId] = useState<string>(patientsList[0]?.id || '')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('dossier')
  
  // Note formulation states
  const [newNotes, setNewNotes] = useState('')
  const [symptomRating, setSymptomRating] = useState('5')
  const [sessionCenter, setSessionCenter] = useState<City>('casablanca')
  const [practitionerName, setPractitionerName] = useState('Dr. Hassan Alaoui')
  const [alphaAmp, setAlphaAmp] = useState('5.0')
  const [thetaAmp, setThetaAmp] = useState('6.0')

  // Selected brain lobe for qEEG tracker
  const [selectedLobe, setSelectedLobe] = useState<'frontal' | 'temporal' | 'parietal' | 'occipital'>('frontal')

  const selectedPatient = patientsList.find(p => p.id === selectedPatientId)

  const filteredPatients = patientsList.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.city.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTransferCenter = (targetCenter: City) => {
    if (!selectedPatient) return
    const updated: Patient = {
      ...selectedPatient,
      city: targetCenter,
      // Ensure the target is in authorized centers
      authorizedCenters: selectedPatient.authorizedCenters.includes(targetCenter)
        ? selectedPatient.authorizedCenters
        : [...selectedPatient.authorizedCenters, targetCenter]
    }
    onUpdatePatient(updated)
  }

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPatient) return

    const nextSessionNum = (selectedPatient.sessionHistory?.length || 0) + 1
    const newSession: SessionLog = {
      id: `s-new-${Date.now()}`,
      sessionNumber: nextSessionNum,
      date: new Date().toISOString().split('T')[0],
      center: sessionCenter,
      practitionerName: practitionerName,
      clinicalNotes: newNotes || 'Séance de routine de neurofeedback dynamique.',
      symptomSeverity: Number(symptomRating),
      alphaAmplitude: Number(alphaAmp),
      thetaAmplitude: Number(thetaAmp)
    }

    const updatedTimeline = [
      {
        date: newSession.date,
        event: `Séance ${newSession.sessionNumber} effectuée`,
        emotionalState: Number(symptomRating) > 6 ? 'negative' as const : 'positive' as const,
        notes: `Séance effectuée au centre de ${cityLabels[sessionCenter]} par ${practitionerName}.`
      },
      ...selectedPatient.emotionalTimeline
    ]

    const updated: Patient = {
      ...selectedPatient,
      sessionHistory: [...(selectedPatient.sessionHistory || []), newSession],
      emotionalTimeline: updatedTimeline
    }

    onUpdatePatient(updated)
    setNewNotes('')
    setSymptomRating('5')
  }

  // qEEG statistics mock per lobe
  const qeegMetrics = {
    frontal: { delta: '6.2 µV', theta: '7.8 µV', alpha: '5.2 µV', beta: '12.4 µV', status: 'Amplitude thêta élevée (indique TDAH/inattention)' },
    temporal: { delta: '4.8 µV', theta: '5.2 µV', alpha: '6.1 µV', beta: '14.2 µV', status: 'Activité stable' },
    parietal: { delta: '3.9 µV', theta: '4.5 µV', alpha: '8.4 µV', beta: '10.1 µV', status: 'Rythme alpha dominant au repos (normal)' },
    occipital: { delta: '4.2 µV', theta: '4.1 µV', alpha: '9.8 µV', beta: '9.5 µV', status: 'Bonne réactivité à la fermeture des yeux' },
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      
      {/* 1. Left Sidebar: Patient Directory (3 cols) */}
      <div className="xl:col-span-3 space-y-4">
        <Card className="border-border/50 h-[calc(100vh-140px)] flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-5 w-5 text-gold" />
              Dossiers Cliniques
            </CardTitle>
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un patient..."
              className="mt-2 text-xs h-8"
            />
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden p-0">
            <ScrollArea className="h-full px-4 pb-4">
              <div className="space-y-2">
                {filteredPatients.map(p => {
                  const isActive = p.id === selectedPatientId
                  return (
                    <div 
                      key={p.id}
                      onClick={() => setSelectedPatientId(p.id)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isActive 
                          ? 'bg-gold/10 border-gold/40 text-gold-dark' 
                          : 'bg-muted/30 border-border/50 hover:bg-muted/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs text-foreground">{p.name}</span>
                        <Badge variant="outline" className="text-[9px] capitalize px-1.5 py-0">
                          {cityLabels[p.city]}
                        </Badge>
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1">
                        {p.patientGoal || 'Pas d\'objectif principal renseigné'}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[9px] text-slate-400">
                        <span>{p.sessionHistory?.length || 0} séances</span>
                        {p.intakeData ? (
                          <span className="text-emerald-500 font-semibold flex items-center gap-0.5">
                            <Check className="h-2.5 w-2.5" /> Fiche WhatsApp Remplie
                          </span>
                        ) : (
                          <span className="text-amber-500 font-semibold">Attente Fiche</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* 2. Main Content Area (9 cols) */}
      <div className="xl:col-span-9 space-y-6">
        {selectedPatient ? (
          <>
            {/* Header / Summary Card */}
            <Card className="border-border/50 bg-card">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-xl font-bold">{selectedPatient.name}</h2>
                      <Badge variant="outline" className="text-xs bg-muted border-0 capitalize">
                        {selectedPatient.age === 'adult' ? 'Adulte' : 'Enfant'}
                      </Badge>
                      <Badge className="text-xs bg-gold text-navy border-0">
                        {selectedPatient.treatmentPhase === 'new-lead' && 'Lead Qualification'}
                        {selectedPatient.treatmentPhase === 'discovery-consult' && 'Consultation Initiale'}
                        {selectedPatient.treatmentPhase === 'session-1' && 'Première Séance / qEEG'}
                        {selectedPatient.treatmentPhase === 'active-program' && 'Programme Actif'}
                        {selectedPatient.treatmentPhase === 'completed' && 'Programme Terminé'}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                      <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {selectedPatient.phone}</span>
                      <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {selectedPatient.email}</span>
                    </div>
                  </div>

                  {/* Inter-Center Portability Controls */}
                  <div className="bg-slate-50 dark:bg-slate-900 border border-border/50 p-3 rounded-lg flex items-center gap-4">
                    <div className="text-left">
                      <p className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1">
                        <Activity className="h-3.5 w-3.5 text-emerald-500" />
                        Dossier Centralisé Synced
                      </p>
                      <p className="text-[9px] text-slate-400 mt-0.5">
                        Centres autorisés: {selectedPatient.authorizedCenters.map(c => cityLabels[c]).join(', ')}
                      </p>
                    </div>
                    <Separator orientation="vertical" className="h-8" />
                    <div>
                      <Label className="text-[10px] block mb-1">Transférer le dossier principal :</Label>
                      <Select 
                        value={selectedPatient.city} 
                        onValueChange={(val) => handleTransferCenter(val as City)}
                      >
                        <SelectTrigger className="h-7 text-xs bg-background w-[140px]">
                          <SelectValue placeholder="Choisir un centre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="casablanca">Casablanca</SelectItem>
                          <SelectItem value="marrakech">Marrakech</SelectItem>
                          <SelectItem value="kenitra">Kénitra</SelectItem>
                          <SelectItem value="tanger">Tanger</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gold/5 border border-gold/10 rounded-lg text-xs">
                  <strong>Résumé IA Clinique :</strong> {selectedPatient.aiSummary}
                </div>
              </CardContent>
            </Card>

            {/* Tabs content */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="bg-muted w-full justify-start p-1 h-auto flex-wrap">
                <TabsTrigger value="dossier" className="text-xs py-1.5 px-3">
                  <FileText className="h-3.5 w-3.5 mr-1.5" />
                  Fiche de Renseignement (WhatsApp Intake)
                </TabsTrigger>
                <TabsTrigger value="qeeg" className="text-xs py-1.5 px-3">
                  <Brain className="h-3.5 w-3.5 mr-1.5" />
                  Cartographie qEEG & Lobe Tracker
                </TabsTrigger>
                <TabsTrigger value="notes" className="text-xs py-1.5 px-3">
                  <PlusCircle className="h-3.5 w-3.5 mr-1.5" />
                  Enregistrer Séance Clinique
                </TabsTrigger>
              </TabsList>

              {/* TAB 1: Dossier Patient details (fiche de renseignement) */}
              <TabsContent value="dossier">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>Fiche Renseignement (Données patient reçues par mobile)</span>
                      {selectedPatient.intakeData ? (
                        <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Rempli via WhatsApp</Badge>
                      ) : (
                        <Badge className="bg-amber-100 text-amber-800 border-amber-200">En attente de soumission mobile</Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {selectedPatient.intakeData ? (
                      <>
                        {/* Medical Background */}
                        <div>
                          <h4 className="font-bold text-xs text-gold-dark uppercase tracking-wider mb-3">1. Passé Médical, Psychiatrique et Thérapeutique</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="space-y-2">
                              <p><strong>Thérapie antérieure :</strong> {selectedPatient.intakeData.pastTherapy ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.pastTherapy && (
                                <>
                                  <p><strong>Problématiques :</strong> {selectedPatient.intakeData.pastTherapyDetails}</p>
                                  <p><strong>Date & Durée :</strong> {selectedPatient.intakeData.pastTherapyDate} ({selectedPatient.intakeData.pastTherapyDuration})</p>
                                </>
                              )}
                              <p><strong>Hospitalisations psychiatriques :</strong> {selectedPatient.intakeData.pastHospitalization ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.pastHospitalization && (
                                <p><strong>Détails :</strong> {selectedPatient.intakeData.pastHospitalizationDetails}</p>
                              )}
                              <p><strong>Hospitalisation chez proches :</strong> {selectedPatient.intakeData.closeRelativeHospitalization ? 'Oui' : 'Non'}</p>
                            </div>
                            <div className="space-y-2">
                              <p><strong>Opérations chirurgicales :</strong> {selectedPatient.intakeData.pastOperations ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.pastOperations && (
                                <p><strong>Détails :</strong> {selectedPatient.intakeData.pastOperationsDetails}</p>
                              )}
                              <p><strong>Maladie grave/chronique :</strong> {selectedPatient.intakeData.chronicDisease ? 'Oui' : 'Non'}</p>
                              <p><strong>Symptômes physiques :</strong> {selectedPatient.intakeData.physicalSymptoms ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.physicalSymptoms && (
                                <p><strong>Détails physiques :</strong> {selectedPatient.intakeData.physicalSymptomsDetails}</p>
                              )}
                              <p><strong>Médicaments psychotropes :</strong> {selectedPatient.intakeData.psychotropicDrugs ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.psychotropicDrugs && (
                                <p><strong>Détails :</strong> {selectedPatient.intakeData.psychotropicDrugsDetails}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        <Separator />

                        {/* Family details */}
                        <div>
                          <h4 className="font-bold text-xs text-gold-dark uppercase tracking-wider mb-3">2. Structure Familiale et Enfance</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="space-y-2">
                              <p><strong>Père :</strong> {selectedPatient.intakeData.fatherName || 'Non renseigné'} ({selectedPatient.intakeData.fatherAge} ans)</p>
                              <p><strong>État de santé du père :</strong> {selectedPatient.intakeData.fatherHealth}</p>
                              <p><strong>Personnalité du père :</strong> {selectedPatient.intakeData.fatherPersonality}</p>
                              <p><strong>Relation avec le père :</strong> {selectedPatient.intakeData.fatherRelationship}</p>
                              <p><strong>Frères & sœurs :</strong> {selectedPatient.intakeData.hasSiblings ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.hasSiblings && (
                                <p><strong>Détails fratrie :</strong> {selectedPatient.intakeData.siblingsDetails}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <p><strong>Mère :</strong> {selectedPatient.intakeData.motherName || 'Non renseigné'} ({selectedPatient.intakeData.motherAge} ans)</p>
                              <p><strong>État de santé de la mère :</strong> {selectedPatient.intakeData.motherHealth}</p>
                              <p><strong>Relation avec la mère :</strong> {selectedPatient.intakeData.motherRelationship}</p>
                              <p><strong>Abus durant l&apos;enfance :</strong> {selectedPatient.intakeData.childhoodAbuse ? 'Oui' : 'Non'}</p>
                              {selectedPatient.intakeData.childhoodAbuse && (
                                <p className="text-red-500"><strong>Détails abus :</strong> {selectedPatient.intakeData.childhoodAbuseDetails}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        <Separator />

                        {/* Lifestyle & Goals */}
                        <div>
                          <h4 className="font-bold text-xs text-gold-dark uppercase tracking-wider mb-3">3. Mode de vie & Objectifs</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="space-y-2">
                              <p><strong>Lieu de naissance :</strong> {selectedPatient.intakeData.birthPlace}</p>
                              <p><strong>Situation de vie :</strong> {selectedPatient.intakeData.currentLifeSituation}</p>
                              <p><strong>Profession :</strong> {selectedPatient.intakeData.professionName}</p>
                              <p><strong>Vécu professionnel :</strong> {selectedPatient.intakeData.professionSatisfaction}</p>
                            </div>
                            <div className="space-y-2">
                              <p><strong>Objectifs de vie :</strong> {selectedPatient.intakeData.lifeGoals}</p>
                              <p><strong>Temps libre :</strong> {selectedPatient.intakeData.freeTime}</p>
                              <p><strong>Plus grandes peurs :</strong> {selectedPatient.intakeData.biggestFears}</p>
                              <p className="text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                                <Check className="h-4 w-4" /> Consentement Neurofeedback signé le {selectedPatient.intakeData.consentDate || 'date de soumission'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="py-12 text-center text-muted-foreground">
                        <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto mb-3" />
                        <p className="text-sm font-semibold">Aucune Fiche de Renseignement trouvée.</p>
                        <p className="text-xs mt-1">
                          Veuillez demander au patient de remplir le formulaire sur son téléphone via l&apos;invitation WhatsApp envoyée par l&apos;agent commercial.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* TAB 2: qEEG Mapping Tracker & Brain Map */}
              <TabsContent value="qeeg" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Interactive brain schema (SVG) */}
                  <div className="lg:col-span-5 flex flex-col items-center">
                    <Card className="border-border/50 w-full flex-1 flex flex-col items-center justify-center p-4">
                      <CardHeader className="pb-3 text-center w-full">
                        <CardTitle className="text-sm">Schéma Cérébral Interactif (Zones qEEG)</CardTitle>
                        <CardDescription>Sélectionnez un lobe pour voir les anomalies spectrales de la cartographie.</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col items-center justify-center">
                        <svg viewBox="0 0 200 200" className="w-[180px] h-[180px] cursor-pointer">
                          {/* Frontal Lobe */}
                          <path 
                            d="M 50,50 Q 100,20 150,50 Q 140,90 100,100 Q 60,90 50,50 Z" 
                            fill={selectedLobe === 'frontal' ? 'var(--gold)' : 'none'} 
                            fillOpacity={selectedLobe === 'frontal' ? 0.3 : 0}
                            stroke={selectedLobe === 'frontal' ? 'var(--gold)' : '#94a3b8'} 
                            strokeWidth={2}
                            onClick={() => setSelectedLobe('frontal')}
                          />
                          <text x="100" y="60" textAnchor="middle" fontSize="10" className="fill-foreground font-semibold pointer-events-none">FRONTAL</text>

                          {/* Temporal Lobe */}
                          <path 
                            d="M 30,80 Q 20,120 50,150 Q 80,120 100,100 Q 60,90 30,80 Z" 
                            fill={selectedLobe === 'temporal' ? 'var(--gold)' : 'none'} 
                            fillOpacity={selectedLobe === 'temporal' ? 0.3 : 0}
                            stroke={selectedLobe === 'temporal' ? 'var(--gold)' : '#94a3b8'} 
                            strokeWidth={2}
                            onClick={() => setSelectedLobe('temporal')}
                          />
                          <text x="55" y="115" textAnchor="middle" fontSize="10" className="fill-foreground font-semibold pointer-events-none">TEMPORAL</text>

                          {/* Parietal Lobe */}
                          <path 
                            d="M 150,50 Q 180,90 170,130 Q 130,120 100,100 Q 140,90 150,50 Z" 
                            fill={selectedLobe === 'parietal' ? 'var(--gold)' : 'none'} 
                            fillOpacity={selectedLobe === 'parietal' ? 0.3 : 0}
                            stroke={selectedLobe === 'parietal' ? 'var(--gold)' : '#94a3b8'} 
                            strokeWidth={2}
                            onClick={() => setSelectedLobe('parietal')}
                          />
                          <text x="145" y="95" textAnchor="middle" fontSize="10" className="fill-foreground font-semibold pointer-events-none">PARIETAL</text>

                          {/* Occipital Lobe */}
                          <path 
                            d="M 100,100 Q 130,120 170,130 Q 150,180 100,190 Q 50,180 30,150 Q 80,120 100,100 Z" 
                            fill={selectedLobe === 'occipital' ? 'var(--gold)' : 'none'} 
                            fillOpacity={selectedLobe === 'occipital' ? 0.3 : 0}
                            stroke={selectedLobe === 'occipital' ? 'var(--gold)' : '#94a3b8'} 
                            strokeWidth={2}
                            onClick={() => setSelectedLobe('occipital')}
                          />
                          <text x="100" y="150" textAnchor="middle" fontSize="10" className="fill-foreground font-semibold pointer-events-none">OCCIPITAL</text>
                        </svg>
                        <p className="text-[10px] text-muted-foreground mt-4 text-center">Cliquez sur les zones pour examiner les valeurs spectrales.</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* qEEG spectral statistics */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <Card className="border-border/50 flex-1">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2 capitalize">
                          <Activity className="h-4 w-4 text-gold" />
                          Anomalies Lobe {selectedLobe} (Base qEEG)
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                          <div className="p-3 bg-muted/40 rounded-lg">
                            <span className="text-[10px] text-muted-foreground block">Onde Delta</span>
                            <span className="text-sm font-bold text-foreground">{qeegMetrics[selectedLobe].delta}</span>
                          </div>
                          <div className="p-3 bg-muted/40 rounded-lg">
                            <span className="text-[10px] text-muted-foreground block">Onde Thêta</span>
                            <span className="text-sm font-bold text-foreground">{qeegMetrics[selectedLobe].theta}</span>
                          </div>
                          <div className="p-3 bg-muted/40 rounded-lg">
                            <span className="text-[10px] text-muted-foreground block">Onde Alpha</span>
                            <span className="text-sm font-bold text-foreground">{qeegMetrics[selectedLobe].alpha}</span>
                          </div>
                          <div className="p-3 bg-muted/40 rounded-lg">
                            <span className="text-[10px] text-muted-foreground block">Onde Bêta</span>
                            <span className="text-sm font-bold text-foreground">{qeegMetrics[selectedLobe].beta}</span>
                          </div>
                        </div>

                        <div className="p-3 border border-amber-200 bg-amber-50 rounded-lg text-xs text-amber-800">
                          <strong>Observations cliniques:</strong> {qeegMetrics[selectedLobe].status}
                        </div>

                        <div>
                          <h4 className="font-semibold text-xs mb-2">Protocole Recommandé :</h4>
                          <ul className="text-xs space-y-1 list-disc pl-4 text-slate-600 dark:text-slate-400">
                            <li>Protocole d&apos;inhibition thêta à 4-7 Hz sur CZ/PZ.</li>
                            <li>Entraînement de renforcement SMR (12-15 Hz) pour calmer l&apos;hyperactivité motrice.</li>
                            <li>Sessions régulières 2 fois par semaine pour consolidation durable.</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                </div>
              </TabsContent>

              {/* TAB 3: Enregistrer Séance Clinique */}
              <TabsContent value="notes">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Session logs form */}
                  <div className="lg:col-span-6">
                    <Card className="border-border/50">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <PlusCircle className="h-4 w-4 text-gold" />
                          Rédiger une note de séance clinique
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleAddSession} className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <Label className="text-[10px]">Lieu de la séance :</Label>
                              <Select value={sessionCenter} onValueChange={(val) => setSessionCenter(val as City)}>
                                <SelectTrigger className="h-8 text-xs bg-background">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="casablanca">Casablanca</SelectItem>
                                  <SelectItem value="marrakech">Marrakech</SelectItem>
                                  <SelectItem value="kenitra">Kénitra</SelectItem>
                                  <SelectItem value="tanger">Tanger</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-1">
                              <Label className="text-[10px]">Niveau Symptômes (1-10) :</Label>
                              <Select value={symptomRating} onValueChange={setSymptomRating}>
                                <SelectTrigger className="h-8 text-xs bg-background">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {[...Array(10)].map((_, i) => (
                                    <SelectItem key={i} value={String(i + 1)}>{i + 1} - {i + 1 >= 7 ? 'Sévère' : i + 1 >= 4 ? 'Modéré' : 'Léger'}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <Label className="text-[10px]">Amplitude Alpha (µV) :</Label>
                              <Input 
                                value={alphaAmp} 
                                onChange={(e) => setAlphaAmp(e.target.value)} 
                                className="h-8 text-xs bg-background"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[10px]">Amplitude Thêta (µV) :</Label>
                              <Input 
                                value={thetaAmp} 
                                onChange={(e) => setThetaAmp(e.target.value)} 
                                className="h-8 text-xs bg-background"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <Label className="text-[10px]">Praticien en charge :</Label>
                            <Input 
                              value={practitionerName} 
                              onChange={(e) => setPractitionerName(e.target.value)} 
                              className="h-8 text-xs bg-background"
                            />
                          </div>

                          <div className="space-y-1">
                            <Label className="text-[10px]">Notes cliniques & observations :</Label>
                            <Textarea 
                              value={newNotes}
                              onChange={(e) => setNewNotes(e.target.value)}
                              placeholder="Évolution, réactions au protocole de neurofeedback, etc..."
                              className="text-xs bg-background min-h-[80px]"
                            />
                          </div>

                          <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-navy font-semibold text-xs h-8">
                            Enregistrer la séance
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Past clinical notes log list */}
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <Card className="border-border/50 flex-1 flex flex-col">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Logs de Réunions Cliniques & Séances</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-hidden p-0">
                        <ScrollArea className="h-[280px] px-4 pb-4">
                          <div className="space-y-3 pt-2">
                            {selectedPatient.sessionHistory && selectedPatient.sessionHistory.length > 0 ? (
                              [...selectedPatient.sessionHistory].reverse().map(session => (
                                <div key={session.id} className="p-3 bg-muted/40 rounded-lg border border-border/50 text-xs">
                                  <div className="flex items-center justify-between mb-1.5">
                                    <span className="font-semibold text-foreground">Séance {session.sessionNumber}</span>
                                    <div className="flex items-center gap-1.5">
                                      <Badge variant="outline" className="text-[9px] capitalize py-0">
                                        {cityLabels[session.center]}
                                      </Badge>
                                      <span className="text-[10px] text-muted-foreground">{session.date}</span>
                                    </div>
                                  </div>
                                  <p className="text-slate-600 dark:text-slate-400 mt-1">{session.clinicalNotes}</p>
                                  <div className="mt-2 text-[10px] flex gap-3 text-muted-foreground">
                                    <span>Symptômes: <strong className="text-accent">{session.symptomSeverity}/10</strong></span>
                                    {session.alphaAmplitude && <span>Alpha: <strong>{session.alphaAmplitude} µV</strong></span>}
                                    {session.thetaAmplitude && <span>Theta: <strong>{session.thetaAmplitude} µV</strong></span>}
                                    <span className="ml-auto">Praticien: {session.practitionerName}</span>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="py-8 text-center text-muted-foreground">Aucune séance enregistrée pour le moment.</div>
                            )}
                          </div>
                        </ScrollArea>
                      </CardContent>
                    </Card>
                  </div>

                </div>
              </TabsContent>
            </Tabs>
          </>
        ) : (
          <div className="py-12 text-center text-muted-foreground">Aucun patient sélectionné.</div>
        )}
      </div>

    </div>
  )
}
