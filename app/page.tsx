"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Brain, 
  Users, 
  Calendar, 
  Sparkles, 
  Bell, 
  Settings, 
  Building2,
  Shield,
  TrendingUp,
  User,
  Crown,
  Activity,
  Heart,
  MessageSquare,
  KeyRound,
  FileText
} from "lucide-react"
import { PatientPortal } from "@/components/dashboard/patient-portal"
import { PsychiatreView } from "@/components/dashboard/psychiatre-view"
import { AccueilView } from "@/components/dashboard/accueil-view"
import { CommercialView } from "@/components/dashboard/commercial-view"
import { FranchiseManager } from "@/components/dashboard/franchise-manager"
import { MarketingView } from "@/components/dashboard/marketing-view"
import Header from "@/components/layout/Header"
import { patients as initialPatients, initialApprovalRequests } from "@/lib/mock-data"
import type { Patient, PatientIntake, ApprovalRequest } from "@/lib/types"

export default function Dashboard() {
  const [activeRole, setActiveRole] = useState<string>("franchise")
  const [patients, setPatients] = useState<Patient[]>(initialPatients)
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(initialApprovalRequests)

  // Handle Marketer submitting an asset for approval
  const handleAddApproval = (request: Omit<ApprovalRequest, 'id' | 'status' | 'submittedAt'>) => {
    const newRequest: ApprovalRequest = {
      ...request,
      id: `app-${Date.now()}`,
      status: 'pending',
      submittedAt: new Date().toISOString().split('T')[0]
    }
    setApprovals(prev => [newRequest, ...prev])
  }

  // Handle Doc Chadia approving/rejecting a request
  const handleUpdateApproval = (id: string, status: "approved" | "rejected", feedback?: string) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status, feedback } : a))
  }


  // Handle WhatsApp simulator intake submission
  const handleIntakeSubmit = (patientId: string, intakeData: PatientIntake) => {
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        // Automatically move phase to session-1 (Cartographie/EEG) once questionnaire is submitted
        return {
          ...p,
          intakeData,
          treatmentPhase: p.treatmentPhase === 'new-lead' ? 'session-1' : p.treatmentPhase,
          dossierSynced: true
        }
      }
      return p
    }))
  }

  // Handle general patient updates (e.g., transfers, adding clinical notes, etc.)
  const handleUpdatePatient = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p))
  }

  const handleAddPatient = (newPatient: Patient) => {
    setPatients(prev => [newPatient, ...prev])
  }

  // Get patient for Patient Portal (defaulting to Amina Chraibi p4 for testing)
  const patientForPortal = patients.find(p => p.id === "p4") || patients[0]

  return (
    <div className="min-h-screen bg-[#fafbfc] dark:bg-slate-950 flex flex-col">
      <Header activeRole={activeRole} setActiveRole={setActiveRole} />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        
        {/* Dynamic header title based on active vision */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-navy dark:text-white capitalize">
                {activeRole === 'franchise' && 'Espace Directrice & Croissance Franchise'}
                {activeRole === 'psychiatre' && 'Espace Médical et qEEG'}
                {activeRole === 'commercial' && 'Espace Vente & Admissions Clients'}
                {activeRole === 'accueil' && 'Espace Secrétariat & Facturation'}
                {activeRole === 'marketing' && 'Espace Digital Marketer'}
                {activeRole === 'patient' && 'Espace Personnel Patient'}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {activeRole === 'franchise' && 'Suivi de la performance globale de Casablanca, Marrakech, Kénitra et Tanger.'}
                {activeRole === 'psychiatre' && 'Consultez les fiches de renseignement WhatsApp et cartographies cérébrales.'}
                {activeRole === 'commercial' && 'Triez les leads par niveau de détresse psychologique et relancez les formulaires.'}
                {activeRole === 'accueil' && 'Gestion du planning des praticiens, des paiements reçus et des charges de fonctionnement.'}
                {activeRole === 'marketing' && 'Suivi du budget marketing, de la performance des canaux et soumission des assets pour approbation.'}
                {activeRole === 'patient' && 'Visualisez votre historique de séances et remplissez vos questionnaires de santé.'}
              </p>
            </div>
            
            {/* Global Sync Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground bg-white dark:bg-slate-900 border border-border px-3 py-1.5 rounded-full shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-medium text-[11px]">Dossier Unique Centralisé Actif</span>
            </div>
          </div>
        </div>

        {/* Dynamic Render based on Active Role */}
        <div className="space-y-6">
          {activeRole === "franchise" && (
            <FranchiseManager 
              approvals={approvals}
              onUpdateApproval={handleUpdateApproval}
            />
          )}

          {activeRole === "psychiatre" && (
            <PsychiatreView 
              patientsList={patients} 
              onUpdatePatient={handleUpdatePatient} 
            />
          )}

          {activeRole === "commercial" && (
            <CommercialView 
              patientsList={patients} 
              onUpdatePatient={handleUpdatePatient} 
            />
          )}

          {activeRole === "accueil" && (
            <AccueilView 
              patientsList={patients} 
              onUpdatePatient={handleUpdatePatient}
              onAddPatient={handleAddPatient}
            />
          )}

          {activeRole === "marketing" && (
            <MarketingView 
              approvals={approvals}
              onSubmitApproval={handleAddApproval}
            />
          )}

          {activeRole === "patient" && (
            <PatientPortal 
              patient={patientForPortal} 
              onIntakeSubmit={handleIntakeSubmit} 
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white dark:bg-slate-950 py-4 mt-8 shrink-0">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-500" />
              <span>Conforme aux normes CNDP (Loi 09-08) | Données Cliniques Sécurisées & Chiffrées</span>
            </div>
            <div className="flex items-center gap-4">
              <span>INFC — International Neurofeedback Center © 2026</span>
              <span className="text-border">|</span>
              <span>v3.0.0 — Régulation Neuro-Sensible</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
