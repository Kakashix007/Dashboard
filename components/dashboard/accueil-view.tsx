'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  PlusCircle, 
  MapPin, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  Trash2, 
  ShieldCheck, 
  AlertCircle,
  FileText,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  DoorOpen,
  UserCheck,
  RefreshCw,
  Sparkles,
  ArrowLeftRight,
  Coffee,
  UserPlus,
  Edit,
  Activity,
  CalendarDays,
  Send,
  CalendarRange
} from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import type { Patient, City, PaymentRecord, ExpenseRecord, Pack, PackSession } from '@/lib/types'
import { cityLabels, mockPayments, mockExpenses, mockPacks } from '@/lib/mock-data'
import { SchedulingMatrix } from './scheduling-matrix'

interface Room {
  id: string
  name: string
  center: City
  status: 'available' | 'occupied' | 'cleaning'
  patientId?: string
  patientName?: string
  practitionerName?: string
  sessionType?: string
  startTime?: string
}

interface Brain3dPlotProps {
  sessionNumber: number
  patientId: string
}

function Brain3dPlot({ sessionNumber, patientId }: Brain3dPlotProps) {
  // Let's generate points for two paths (e.g. Channel A and Channel B)
  const getPoints = (channel: 'A' | 'B') => {
    const points = []
    const seed = (channel === 'A' ? 1.5 : 2.5) + sessionNumber * 0.1
    const count = 60
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      const angle = t * Math.PI * 4 + seed
      const radius = 0.2 + t * 0.6
      
      const x = radius * Math.cos(angle)
      const z = -1 + t * 2
      
      let y = -0.5 + Math.sin(t * Math.PI * 3 + seed) * 0.3 * (1 - t * 0.5)
      y += Math.cos(t * Math.PI * 12 + seed) * 0.08
      
      const sessionImprovement = Math.max(0.3, 1 - (sessionNumber / 20) * 0.5)
      y = y * sessionImprovement

      points.push({ x, y, z })
    }
    return points
  }

  const project = (x: number, y: number, z: number) => {
    const angle = Math.PI / 6
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)

    const rx = x * cosA - z * sinA
    const rz = x * sinA + z * cosA

    const cx = 175
    const cy = 115
    const scale = 110

    const dist = 2.5
    const pScale = scale / (dist + rz)

    return {
      px: cx + rx * pScale,
      py: cy - y * pScale
    }
  }

  const pointsA = getPoints('A').map(pt => project(pt.x, pt.y, pt.z))
  const pointsB = getPoints('B').map(pt => project(pt.x, pt.y, pt.z))

  const getPathD = (points: { px: number; py: number }[]) => {
    if (points.length === 0) return ''
    return `M ${points[0].px} ${points[0].py} ` + points.slice(1).map(p => `L ${p.px} ${p.py}`).join(' ')
  }

  const pathA = getPathD(pointsA)
  const pathB = getPathD(pointsB)

  const corners = [
    { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 },
    { x: 1, y: 1, z: -1 }, { x: -1, y: 1, z: -1 },
    { x: -1, y: -1, z: 1 }, { x: 1, y: -1, z: 1 },
    { x: 1, y: 1, z: 1 }, { x: -1, y: 1, z: 1 }
  ].map(c => project(c.x, c.y, c.z))

  const floorGrid = []
  for (let val = -1; val <= 1; val += 0.5) {
    floorGrid.push([project(val, -1, -1), project(val, -1, 1)])
    floorGrid.push([project(-1, -1, val), project(1, -1, val)])
  }

  const backGrid = []
  for (let val = -1; val <= 1; val += 0.5) {
    backGrid.push([project(val, -1, -1), project(val, 1, -1)])
    backGrid.push([project(-1, val, -1), project(1, val, -1)])
  }

  return (
    <div className="relative w-full aspect-[4/3] bg-slate-950 rounded-xl border border-slate-800 p-2 overflow-hidden shadow-inner flex flex-col justify-between">
      <div className="flex justify-between items-center px-2 py-1 text-[10px] text-slate-400 font-mono z-10 bg-slate-900/60 backdrop-blur-sm rounded border border-slate-800/40">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
          TEMPS RÉEL : CANAL A (C3)
        </span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
          CANAL B (C4)
        </span>
      </div>

      <svg className="w-full h-full flex-1" viewBox="0 0 350 230">
        <defs>
          <linearGradient id="gradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gradB" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#312e81" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="175" cy="115" r="130" fill="url(#glow)" />

        {backGrid.map((line, i) => (
          <line
            key={`back-${i}`}
            x1={line[0].px}
            y1={line[0].py}
            x2={line[1].px}
            y2={line[1].py}
            stroke="#1e293b"
            strokeWidth="0.8"
            strokeDasharray="2,2"
          />
        ))}

        {floorGrid.map((line, i) => (
          <line
            key={`floor-${i}`}
            x1={line[0].px}
            y1={line[0].py}
            x2={line[1].px}
            y2={line[1].py}
            stroke="#334155"
            strokeWidth="0.8"
            strokeOpacity="0.6"
          />
        ))}

        <path
          d={`M ${corners[4].px} ${corners[4].py} L ${corners[5].px} ${corners[5].py} L ${corners[1].px} ${corners[1].py} L ${corners[0].px} ${corners[0].py} Z`}
          fill="none"
          stroke="#475569"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <path
          d={`M ${corners[0].px} ${corners[0].py} L ${corners[1].px} ${corners[1].py} L ${corners[2].px} ${corners[2].py} L ${corners[3].px} ${corners[3].py} Z`}
          fill="none"
          stroke="#475569"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <line x1={corners[4].px} y1={corners[4].py} x2={corners[7].px} y2={corners[7].py} stroke="#475569" strokeWidth="1" strokeOpacity="0.3" />
        <line x1={corners[5].px} y1={corners[5].py} x2={corners[6].px} y2={corners[6].py} stroke="#475569" strokeWidth="1" strokeOpacity="0.3" />

        <text x={corners[3].px - 22} y={corners[3].py + 25} fill="#94a3b8" fontSize="8" fontFamily="monospace" transform={`rotate(-90, ${corners[3].px - 22}, ${corners[3].py + 25})`}>
          DIVERGENCE (µV)
        </text>
        <text x={corners[1].px - 60} y={corners[1].py + 14} fill="#94a3b8" fontSize="8" fontFamily="monospace">
          TEMPS (Sec) →
        </text>
        <text x={corners[4].px + 8} y={corners[4].py + 8} fill="#94a3b8" fontSize="8" fontFamily="monospace" transform={`rotate(15, ${corners[4].px + 8}, ${corners[4].py + 8})`}>
          DÉRIVE (Hz)
        </text>

        <text x={corners[3].px - 10} y={corners[3].py + 5} fill="#64748b" fontSize="7" fontFamily="monospace">4.0</text>
        <text x={corners[0].px - 10} y={corners[0].py + 4} fill="#64748b" fontSize="7" fontFamily="monospace">0.0</text>

        <path
          d={pathA}
          fill="none"
          stroke="url(#gradA)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d={pathB}
          fill="none"
          stroke="url(#gradB)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1,0.5"
        />

        {pointsA.length > 0 && (
          <g>
            {(() => {
              const peakIdx = Math.floor(pointsA.length * 0.45)
              const pt = pointsA[peakIdx]
              return (
                <g key="peak-a">
                  <circle cx={pt.px} cy={pt.py} r="4" fill="#a855f7" className="animate-ping" style={{ transformOrigin: `${pt.px}px ${pt.py}px` }} />
                  <circle cx={pt.px} cy={pt.py} r="3" fill="#ffffff" stroke="#6366f1" strokeWidth="1.5" />
                  <text x={pt.px + 6} y={pt.py - 4} fill="#e2e8f0" fontSize="7" fontFamily="monospace">
                    Peak: {((1 - (sessionNumber / 20) * 0.4) * 2.8).toFixed(2)}µV
                  </text>
                </g>
              )
            })()}
          </g>
        )}

        {pointsB.length > 0 && (
          <g>
            {(() => {
              const peakIdx = Math.floor(pointsB.length * 0.7)
              const pt = pointsB[peakIdx]
              return (
                <g key="peak-b">
                  <circle cx={pt.px} cy={pt.py} r="3" fill="#f59e0b" />
                  <circle cx={pt.px} cy={pt.py} r="1.5" fill="#ffffff" />
                </g>
              )
            })()}
          </g>
        )}
      </svg>

      <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono border-t border-slate-900/60 pt-1.5 px-1 bg-slate-950/80">
        <span>FRÉQUENCE CIBLE: 0.5 - 64 Hz</span>
        <span>SYNCHRONISATION: 98.4%</span>
      </div>
    </div>
  )
}

interface AccueilViewProps {
  patientsList: Patient[]
  onUpdatePatient: (updatedPatient: Patient) => void
  onAddPatient?: (newPatient: Patient) => void
}

export function AccueilView({ patientsList, onUpdatePatient, onAddPatient }: AccueilViewProps) {
  const { toast } = useToast()
  const [payments, setPayments] = useState<PaymentRecord[]>(mockPayments)
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(mockExpenses)
  const [cityFilter, setCityFilter] = useState<string>('all')
  const [activeTab, setActiveTab] = useState('planning')

  // Fiche Renseignement tracking
  const [ficheSentPatients, setFicheSentPatients] = useState<Set<string>>(new Set())

  // KPI Date Range Filter
  const [kpiDateFrom, setKpiDateFrom] = useState('')
  const [kpiDateTo, setKpiDateTo] = useState('')

  // Packs State
  const [packs, setPacks] = useState<Pack[]>(mockPacks)
  const [seancesSubTab, setSeancesSubTab] = useState<'suivi' | 'tarifs'>('suivi')

  // Patient Selector for Pack Monitoring
  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    patientsList.some(p => p.id === 'p-majd') ? 'p-majd' : (patientsList[0]?.id || '')
  )

  const selectedPatientForPack = patientsList.find(p => p.id === selectedPatientId)

  // Nouveau Patient Dialog State
  const [isAddPatientOpen, setIsAddPatientOpen] = useState(false)
  const [newPatientName, setNewPatientName] = useState('')
  const [newPatientEmail, setNewPatientEmail] = useState('')
  const [newPatientPhone, setNewPatientPhone] = useState('')
  const [newPatientAge, setNewPatientAge] = useState<'adult' | 'child'>('adult')
  const [newPatientPersona, setNewPatientPersona] = useState<any>('stress-sleep')
  const [newPatientCity, setNewPatientCity] = useState<City>('casablanca')
  const [newPatientPackId, setNewPatientPackId] = useState('pack-10')

  // Pack Form State
  const [isPackDialogOpen, setIsPackDialogOpen] = useState(false)
  const [editingPackId, setEditingPackId] = useState<string | null>(null)
  const [packFormName, setPackFormName] = useState('')
  const [packFormPrice, setPackFormPrice] = useState<string>('')
  const [packFormSessionsCount, setPackFormSessionsCount] = useState<string>('')
  const [packFormDuration, setPackFormDuration] = useState<string>('')
  const [packFormDiscount, setPackFormDiscount] = useState('')

  // Session Editor Dialog State
  const [editingSession, setEditingSession] = useState<{
    patientId: string
    sessionNumber: number
    date: string
    status: 'completed' | 'ongoing' | 'scheduled' | 'no-appointment'
  } | null>(null)

  // Search Dialog and Filter States
  const [isSearchPatientOpen, setIsSearchPatientOpen] = useState(false)
  const [searchContext, setSearchContext] = useState<'pack' | 'payment' | 'room'>('pack')
  const [targetRoomId, setTargetRoomId] = useState<string | null>(null)
  const [globalSearchQuery, setGlobalSearchQuery] = useState('')
  const [inlineSearchQuery, setInlineSearchQuery] = useState('')
  const [roomsSearchQuery, setRoomsSearchQuery] = useState('')

  // Handle Sending Fiche de Renseignement
  const handleSendFiche = (patient: Patient) => {
    // Mark as sent
    setFicheSentPatients(prev => new Set(prev).add(patient.id))

    // Add WhatsApp message to patient record
    const updatedPatient: Patient = {
      ...patient,
      whatsappHistory: [
        ...patient.whatsappHistory,
        {
          id: `w-fiche-${Date.now()}`,
          content: `📋 Bonjour ${patient.name}, veuillez remplir votre Fiche de Renseignement médicale via ce lien sécurisé : https://infc.ma/fiche/${patient.id}`,
          sender: 'staff',
          timestamp: new Date().toISOString(),
          language: 'fr'
        }
      ]
    }
    onUpdatePatient(updatedPatient)

    // Show success toast
    toast({
      title: '📋 Fiche de Renseignement envoyée',
      description: `La fiche a été envoyée par WhatsApp à ${patient.name}.`,
    })
  }

  const handleSelectPatientFromSearch = (patientId: string) => {
    if (searchContext === 'pack') {
      setSelectedPatientId(patientId)
      setActiveTab('seances')
      setSeancesSubTab('suivi')
    } else if (searchContext === 'payment') {
      setPayPatientId(patientId)
      setActiveTab('facturation')
    } else if (searchContext === 'room' && targetRoomId) {
      setAssignPatientId(patientId)
      setSelectedRoomId(targetRoomId)
      setActiveTab('rooms')
    }
    setIsSearchPatientOpen(false)
    setGlobalSearchQuery('')
  }

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPatientName) return

    const selectedPack = packs.find(p => p.id === newPatientPackId)
    const sessionsCount = selectedPack ? selectedPack.sessionsCount : 10

    // Generate empty/scheduled sessions list matching the pack session count
    const sessionsList: PackSession[] = Array.from({ length: sessionsCount }).map((_, idx) => {
      if (idx === 0) {
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)
        tomorrow.setHours(10, 0, 0, 0)
        const dateStr = tomorrow.toISOString().replace('T', ' à ').split('.')[0].slice(0, -3)
        return { number: 1, date: dateStr, status: 'scheduled' }
      }
      return { number: idx + 1, date: '', status: 'no-appointment' }
    })

    const patientId = `p-${Date.now()}`
    const newPatient: Patient = {
      id: patientId,
      name: newPatientName,
      email: newPatientEmail || `${newPatientName.toLowerCase().replace(/\s+/g, '')}@email.com`,
      phone: newPatientPhone || '+212 6 00 00 00 00',
      age: newPatientAge,
      persona: newPatientPersona,
      city: newPatientCity,
      treatmentPhase: 'active-program',
      aiSummary: `Nouveau patient inscrit au programme. Option sélectionnée : ${selectedPack?.name || 'Pack personnalisé'}.`,
      whatsappHistory: [
        { id: `w-${Date.now()}`, content: `Bonjour, bienvenue à l'INFC. Votre programme ${selectedPack?.name} a été créé.`, sender: 'staff', timestamp: new Date().toISOString(), language: 'fr' },
        { id: `w-fiche-${Date.now()}`, content: `📋 Bonjour ${newPatientName}, veuillez remplir votre Fiche de Renseignement médicale via ce lien sécurisé : https://infc.ma/fiche/${patientId}`, sender: 'staff', timestamp: new Date().toISOString(), language: 'fr' }
      ],
      cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: new Date().toISOString().split('T')[0] },
      leadScore: 80,
      createdAt: new Date().toISOString(),
      lastContact: new Date().toISOString(),
      potentialValue: 'medium',
      realizedValue: 0,
      potentialAmbassador: false,
      motivationLevel: 'medium',
      familySupport: 'medium',
      patientGoal: 'Suivi du programme de régulation neuro-sensible',
      fears: [],
      emotionalTimeline: [],
      dossierSynced: true,
      authorizedCenters: [newPatientCity],
      selectedPack: newPatientPackId,
      packSessionsTotal: sessionsCount,
      packSessionsCompleted: 0,
      sessionsList
    }

    if (onAddPatient) {
      onAddPatient(newPatient)
    }

    // Auto-send Fiche de Renseignement
    setFicheSentPatients(prev => new Set(prev).add(newPatient.id))
    toast({
      title: '✅ Patient inscrit & Fiche envoyée',
      description: `${newPatientName} a été inscrit avec succès. La Fiche de Renseignement a été envoyée par WhatsApp.`,
    })
    
    // Select this patient
    setSelectedPatientId(newPatient.id)

    // Reset form
    setNewPatientName('')
    setNewPatientEmail('')
    setNewPatientPhone('')
    setNewPatientAge('adult')
    setNewPatientPersona('stress-sleep')
    setNewPatientCity('casablanca')
    setNewPatientPackId('pack-10')
    setIsAddPatientOpen(false)
  }

  const handleSavePack = (e: React.FormEvent) => {
    e.preventDefault()
    if (!packFormName) return

    if (editingPackId) {
      // Edit
      setPacks(prev => prev.map(p => {
        if (p.id === editingPackId) {
          return {
            ...p,
            name: packFormName,
            price: Number(packFormPrice) || 0,
            sessionsCount: Number(packFormSessionsCount) || 1,
            durationMinutes: Number(packFormDuration) || 40,
            discountLabel: packFormDiscount || undefined
          }
        }
        return p
      }))
    } else {
      // Add
      const newPack: Pack = {
        id: `pack-custom-${Date.now()}`,
        name: packFormName,
        price: Number(packFormPrice) || 0,
        sessionsCount: Number(packFormSessionsCount) || 1,
        durationMinutes: Number(packFormDuration) || 40,
        discountLabel: packFormDiscount || undefined
      }
      setPacks(prev => [...prev, newPack])
    }

    // Reset Form
    setEditingPackId(null)
    setPackFormName('')
    setPackFormPrice('')
    setPackFormSessionsCount('')
    setPackFormDuration('')
    setPackFormDiscount('')
    setIsPackDialogOpen(false)
  }

  const handleDeletePack = (id: string) => {
    setPacks(prev => prev.filter(p => p.id !== id))
  }

  const handleStartEditPack = (pack: Pack) => {
    setEditingPackId(pack.id)
    setPackFormName(pack.name)
    setPackFormPrice(pack.price.toString())
    setPackFormSessionsCount(pack.sessionsCount.toString())
    setPackFormDuration(pack.durationMinutes.toString())
    setPackFormDiscount(pack.discountLabel || '')
    setIsPackDialogOpen(true)
  }

  const handleStartAddPack = () => {
    setEditingPackId(null)
    setPackFormName('')
    setPackFormPrice('')
    setPackFormSessionsCount('')
    setPackFormDuration('')
    setPackFormDiscount('')
    setIsPackDialogOpen(true)
  }

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingSession) return

    const patient = patientsList.find(p => p.id === editingSession.patientId)
    if (!patient) return

    const updatedSessions = (patient.sessionsList || []).map(s => {
      if (s.number === editingSession.sessionNumber) {
        return {
          ...s,
          date: editingSession.date,
          status: editingSession.status
        }
      }
      return s
    })

    const completedCount = updatedSessions.filter(s => s.status === 'completed').length

    const updatedPatient: Patient = {
      ...patient,
      sessionsList: updatedSessions,
      packSessionsCompleted: completedCount,
      realizedValue: Math.round((completedCount / (patient.packSessionsTotal || 1)) * 100)
    }

    onUpdatePatient(updatedPatient)
    setEditingSession(null)
  }

  // Rooms State (3 rooms per center)
  const [rooms, setRooms] = useState<Room[]>([
    { id: 'casa-1', name: 'Salle Neuro 1', center: 'casablanca', status: 'available' },
    { id: 'casa-2', name: 'Salle Neuro 2', center: 'casablanca', status: 'occupied', patientId: 'p1', patientName: 'Driss Alaoui', practitionerName: 'Dr. Chadia', sessionType: 'Cartographie qEEG', startTime: '11:30' },
    { id: 'casa-3', name: 'Salle Thérapie 3', center: 'casablanca', status: 'cleaning' },
    { id: 'mar-1', name: 'Salle Neuro 1', center: 'marrakech', status: 'occupied', patientId: 'p2', patientName: 'Amina Chraibi', practitionerName: 'Yassine Karim', sessionType: 'Séance INFC', startTime: '11:15' },
    { id: 'mar-2', name: 'Salle Neuro 2', center: 'marrakech', status: 'available' },
    { id: 'mar-3', name: 'Salle Thérapie 3', center: 'marrakech', status: 'cleaning' },
    { id: 'ken-1', name: 'Salle Neuro 1', center: 'kenitra', status: 'available' },
    { id: 'ken-2', name: 'Salle Neuro 2', center: 'kenitra', status: 'available' },
    { id: 'ken-3', name: 'Salle Thérapie 3', center: 'kenitra', status: 'available' },
    { id: 'tan-1', name: 'Salle Neuro 1', center: 'tanger', status: 'occupied', patientId: 'p4', patientName: 'Ghita Benjelloun', practitionerName: 'Naima Tazi', sessionType: 'Cartographie qEEG', startTime: '11:00' },
    { id: 'tan-2', name: 'Salle Neuro 2', center: 'tanger', status: 'available' },
    { id: 'tan-3', name: 'Salle Thérapie 3', center: 'tanger', status: 'available' },
  ])

  // Dialog / assignment form states
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null)
  const [assignPatientId, setAssignPatientId] = useState('')
  const [assignPractitioner, setAssignPractitioner] = useState('')
  const [assignSessionType, setAssignSessionType] = useState('Séance INFC')

  const handleAssignRoom = (roomId: string, patientId: string, practitionerName: string, sessionType: string) => {
    const patient = patientsList.find(p => p.id === patientId)
    if (!patient) return

    setRooms(prev => prev.map(r => {
      if (r.id === roomId) {
        return {
          ...r,
          status: 'occupied',
          patientId,
          patientName: patient.name,
          practitionerName: practitionerName || 'Praticien INFC',
          sessionType,
          startTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      }
      return r
    }))

    setSelectedRoomId(null)
    setAssignPatientId('')
    setAssignPractitioner('')
  }

  const handleFreeRoom = (roomId: string) => {
    setRooms(prev => prev.map(r => {
      if (r.id === roomId) {
        return {
          ...r,
          status: 'cleaning',
          patientId: undefined,
          patientName: undefined,
          practitionerName: undefined,
          sessionType: undefined,
          startTime: undefined
        }
      }
      return r
    }))
  }

  const handleFinishCleaning = (roomId: string) => {
    setRooms(prev => prev.map(r => {
      if (r.id === roomId) {
        return {
          ...r,
          status: 'available'
        }
      }
      return r
    }))
  }

  // Payment Form States
  const [payPatientId, setPayPatientId] = useState('')
  const [payAmount, setPayAmount] = useState('')
  const [payCenter, setPayCenter] = useState<City>('casablanca')
  const [payDescription, setPayDescription] = useState('')

  // Expense Form States
  const [expAmount, setExpAmount] = useState('')
  const [expCategory, setExpCategory] = useState<'rent' | 'staff' | 'equipment' | 'marketing' | 'other'>('rent')
  const [expCenter, setExpCenter] = useState<City>('casablanca')
  const [expDescription, setExpDescription] = useState('')

  // Filter payments/expenses by city and date range
  const filteredPayments = payments.filter(p => {
    if (cityFilter !== 'all' && p.center !== cityFilter) return false
    if (kpiDateFrom && p.date < kpiDateFrom) return false
    if (kpiDateTo && p.date > kpiDateTo) return false
    return true
  })
  const filteredExpenses = expenses.filter(e => {
    if (cityFilter !== 'all' && e.center !== cityFilter) return false
    if (kpiDateFrom && e.date < kpiDateFrom) return false
    if (kpiDateTo && e.date > kpiDateTo) return false
    return true
  })

  // Calculations
  const totalRevenue = filteredPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0)

  const pendingRevenue = filteredPayments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)

  const totalExpense = filteredExpenses.reduce((sum, e) => sum + e.amount, 0)
  const netProfit = totalRevenue - totalExpense

  // Handle Add Payment
  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!payPatientId || !payAmount) return
    const pat = patientsList.find(p => p.id === payPatientId)
    if (!pat) return

    const newPay: PaymentRecord = {
      id: `pay-${Date.now()}`,
      patientId: payPatientId,
      patientName: pat.name,
      date: new Date().toISOString().split('T')[0],
      amount: Number(payAmount),
      center: payCenter,
      status: 'pending',
      description: payDescription || 'Paiement séance'
    }

    setPayments(prev => [newPay, ...prev])
    setPayPatientId('')
    setPayAmount('')
    setPayDescription('')
  }

  // Handle Add Expense
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    if (!expAmount || !expDescription) return

    const newExp: ExpenseRecord = {
      id: `exp-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: Number(expAmount),
      center: expCenter,
      category: expCategory,
      description: expDescription
    }

    setExpenses(prev => [newExp, ...prev])
    setExpAmount('')
    setExpDescription('')
  }

  // Toggle payment status
  const togglePaymentStatus = (id: string) => {
    setPayments(prev => prev.map(p => {
      if (p.id === id) {
        const nextStatus: "paid" | "pending" | "failed" = p.status === 'pending' ? 'paid' : p.status === 'paid' ? 'failed' : 'pending'
        return { ...p, status: nextStatus }
      }
      return p
    }))
  }

  // Delete expense
  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  // Search results for global dialog
  const searchResults = patientsList.filter(p => {
    if (searchContext === 'room' && targetRoomId) {
      const room = rooms.find(r => r.id === targetRoomId)
      if (room && (p.city !== room.center || rooms.some(r => r.patientId === p.id))) {
        return false
      }
    }
    if (!globalSearchQuery) return true
    const query = globalSearchQuery.toLowerCase()
    return (
      p.name.toLowerCase().includes(query) ||
      p.phone.includes(query) ||
      (p.email && p.email.toLowerCase().includes(query)) ||
      cityLabels[p.city].toLowerCase().includes(query)
    )
  })

  return (
    <div className="space-y-6">
      
      {/* 1. Filter bar & Financial stats overview */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <Label className="text-xs font-semibold">Filtrer par centre de soins :</Label>
          <Select value={cityFilter} onValueChange={setCityFilter}>
            <SelectTrigger className="w-[180px] bg-background h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les centres</SelectItem>
              <SelectItem value="casablanca">Casablanca</SelectItem>
              <SelectItem value="marrakech">Marrakech</SelectItem>
              <SelectItem value="kenitra">Kénitra</SelectItem>
              <SelectItem value="tanger">Tanger</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            onClick={() => setIsAddPatientOpen(true)}
            className="bg-gold hover:bg-gold-dark text-navy font-bold text-xs h-8 flex items-center gap-1.5 shadow-sm ml-2 border border-gold/20"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Nouveau Patient
          </Button>

          <Button 
            onClick={() => {
              setSearchContext('pack')
              setIsSearchPatientOpen(true)
            }}
            variant="outline"
            className="border-gold/30 hover:border-gold hover:bg-gold/10 text-navy dark:text-white font-bold text-xs h-8 flex items-center gap-1.5 shadow-sm ml-2"
          >
            <Search className="h-3.5 w-3.5 text-gold" />
            Rechercher Patient
          </Button>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Dossiers Patients Synced : Casablanca, Marrakech, Kenitra, Tanger</span>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="planning" className="text-xs">Planning & Praticiens</TabsTrigger>
          <TabsTrigger value="rooms" className="text-xs">Salles & Transferts</TabsTrigger>
          <TabsTrigger value="seances" className="text-xs">Programmes & Séances</TabsTrigger>
          <TabsTrigger value="facturation" className="text-xs">Suivi des Paiements</TabsTrigger>
          <TabsTrigger value="depenses" className="text-xs">Gestion des Dépenses</TabsTrigger>
        </TabsList>

        {/* TAB 1: Planning Matrix */}
        <TabsContent value="planning" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-muted/40 p-4 rounded-xl border border-border/80 shadow-sm">
            <div>
              <h3 className="text-sm font-extrabold text-navy dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <CalendarDays className="h-4.5 w-4.5 text-gold" />
                Tableau de Bord & Planning Journalier
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Gérez le planning des praticiens, visualisez l&apos;occupation des salles et intégrez les nouveaux patients.
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button 
                onClick={() => {
                  setSearchContext('pack')
                  setIsSearchPatientOpen(true)
                }}
                variant="outline"
                className="border-gold/30 hover:border-gold hover:bg-gold/10 text-navy dark:text-white font-bold text-xs h-9 flex items-center gap-1.5 shadow-md px-4"
              >
                <Search className="h-4 w-4 text-gold" />
                Rechercher Patient
              </Button>
              
              <Button 
                onClick={() => setIsAddPatientOpen(true)}
                className="bg-gold hover:bg-gold-dark text-navy font-bold text-xs h-9 flex items-center gap-1.5 shadow-md px-4 border border-gold/20 animate-pulse"
                style={{ animationDuration: '3s' }}
              >
                <UserPlus className="h-4 w-4" />
                Nouveau Patient
              </Button>
            </div>
          </div>
          <SchedulingMatrix />
        </TabsContent>

        {/* TAB: Salles & Transferts */}
        <TabsContent value="rooms" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left side: Room Grid (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <DoorOpen className="h-4 w-4 text-gold" />
                    Occupation des Salles de Soins
                  </CardTitle>
                  <CardDescription>
                    {cityFilter === 'all' 
                      ? "Disponibilité des 3 salles de soins sur tous les centres."
                      : `Disponibilité des 3 salles de soins pour le centre de ${cityLabels[cityFilter as City]}.`}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Grouped by City if 'all' is selected */}
                  {(cityFilter === 'all' ? (['casablanca', 'marrakech', 'kenitra', 'tanger'] as City[]) : [cityFilter as City]).map(centerKey => {
                    const centerRooms = rooms.filter(r => r.center === centerKey)
                    return (
                      <div key={centerKey} className="space-y-3">
                        <h3 className="text-xs font-bold text-navy dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-border pb-1.5 capitalize">
                          <MapPin className="h-3.5 w-3.5 text-gold" />
                          Centre {cityLabels[centerKey]}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {centerRooms.map(room => (
                            <Card 
                              key={room.id} 
                              className={`border transition-all duration-300 ${
                                room.status === 'available' 
                                  ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/50 hover:shadow-md'
                                  : room.status === 'occupied'
                                    ? 'bg-blue-50/50 dark:bg-blue-950/10 border-blue-200 dark:border-blue-900/50 hover:shadow-md'
                                    : 'bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900/50 hover:shadow-md'
                              }`}
                            >
                              <CardContent className="p-4 flex flex-col justify-between h-full min-h-[160px]">
                                <div>
                                  <div className="flex items-start justify-between">
                                    <h4 className="font-semibold text-xs text-navy dark:text-white">{room.name}</h4>
                                    <Badge 
                                      className={`text-[9px] py-0 px-1.5 border-0 ${
                                        room.status === 'available' 
                                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' 
                                          : room.status === 'occupied'
                                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400'
                                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400'
                                      }`}
                                    >
                                      {room.status === 'available' && 'Disponible'}
                                      {room.status === 'occupied' && 'En Séance'}
                                      {room.status === 'cleaning' && 'En Nettoyage'}
                                    </Badge>
                                  </div>

                                  {/* Room Details */}
                                  {room.status === 'occupied' ? (
                                    <div className="mt-3 space-y-1.5 text-[11px]">
                                      <p className="font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                        <UserCheck className="h-3 w-3 text-blue-500" />
                                        {room.patientName}
                                      </p>
                                      <p className="text-muted-foreground flex items-center gap-1.5">
                                        <span className="font-semibold">Sujet:</span> {room.sessionType}
                                      </p>
                                      <p className="text-muted-foreground flex items-center gap-1.5">
                                        <span className="font-semibold">Prat:</span> {room.practitionerName}
                                      </p>
                                      <p className="text-muted-foreground flex items-center gap-1.5">
                                        <span className="font-semibold">Début:</span> {room.startTime}
                                      </p>
                                    </div>
                                  ) : room.status === 'cleaning' ? (
                                    <div className="mt-4 text-center py-2">
                                      <Coffee className="h-6 w-6 text-amber-500 mx-auto animate-bounce" />
                                      <p className="text-[10px] text-amber-700 dark:text-amber-400 mt-1 font-semibold">Nettoyage en cours</p>
                                    </div>
                                  ) : (
                                    <p className="text-[10px] text-muted-foreground mt-4 italic">Prête pour recevoir un patient.</p>
                                  )}
                                </div>

                                {/* Room Action Buttons */}
                                <div className="mt-4 pt-3 border-t border-dashed border-border/80">
                                  {room.status === 'available' ? (
                                    selectedRoomId === room.id ? (
                                      <div className="space-y-2 mt-1">
                                        <div className="flex items-center gap-1.5">
                                          <div className="flex-1">
                                            <Select value={assignPatientId} onValueChange={setAssignPatientId}>
                                              <SelectTrigger className="h-7 text-[10px] bg-background">
                                                <SelectValue placeholder="Choisir un patient..." />
                                              </SelectTrigger>
                                              <SelectContent>
                                                {patientsList
                                                  .filter(p => p.city === room.center && !rooms.some(r => r.patientId === p.id))
                                                  .map(p => (
                                                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                                  ))}
                                              </SelectContent>
                                            </Select>
                                          </div>
                                          <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            className="h-7 w-7 border-gold/30 text-gold hover:bg-gold/10 shrink-0"
                                            onClick={() => {
                                              setSearchContext('room')
                                              setTargetRoomId(room.id)
                                              setIsSearchPatientOpen(true)
                                            }}
                                            title="Rechercher un patient"
                                          >
                                            <Search className="h-3.5 w-3.5" />
                                          </Button>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-2">
                                          <Input 
                                            placeholder="Praticien" 
                                            value={assignPractitioner} 
                                            onChange={e => setAssignPractitioner(e.target.value)}
                                            className="h-7 text-[10px] bg-background animate-pulse"
                                          />
                                          <Select value={assignSessionType} onValueChange={setAssignSessionType}>
                                            <SelectTrigger className="h-7 text-[10px] bg-background">
                                              <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                              <SelectItem value="Séance INFC">Séance INFC</SelectItem>
                                              <SelectItem value="Cartographie qEEG">Cartographie qEEG</SelectItem>
                                              <SelectItem value="Échange d'orientation">Échange d&apos;orientation</SelectItem>
                                            </SelectContent>
                                          </Select>
                                        </div>

                                        <div className="flex gap-2 justify-end">
                                          <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            onClick={() => setSelectedRoomId(null)}
                                            className="h-6 text-[9px] px-2"
                                          >
                                            Annuler
                                          </Button>
                                          <Button 
                                            size="sm" 
                                            onClick={() => handleAssignRoom(room.id, assignPatientId, assignPractitioner, assignSessionType)}
                                            disabled={!assignPatientId}
                                            className="h-6 text-[9px] bg-gold hover:bg-gold-dark text-navy font-semibold px-2"
                                          >
                                            Lancer
                                          </Button>
                                        </div>
                                      </div>
                                    ) : (
                                      <Button 
                                        onClick={() => {
                                          setSelectedRoomId(room.id)
                                          setAssignPatientId('')
                                          setAssignPractitioner('')
                                        }}
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[10px] h-7"
                                      >
                                        <PlusCircle className="mr-1 h-3.5 w-3.5" />
                                        Démarrer séance
                                      </Button>
                                    )
                                  ) : room.status === 'occupied' ? (
                                    <Button 
                                      onClick={() => handleFreeRoom(room.id)}
                                      variant="destructive"
                                      className="w-full font-semibold text-[10px] h-7"
                                    >
                                      <RefreshCw className="mr-1 h-3.5 w-3.5 animate-spin" style={{ animationDuration: '4s' }} />
                                      Libérer (Nettoyage)
                                    </Button>
                                  ) : (
                                    <Button 
                                      onClick={() => handleFinishCleaning(room.id)}
                                      className="w-full bg-gold hover:bg-gold-dark text-navy font-bold text-[10px] h-7"
                                    >
                                      <Sparkles className="mr-1 h-3.5 w-3.5" />
                                      Terminer Nettoyage
                                    </Button>
                                  )}
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </div>

            {/* Right side: Waiting List & Transfers (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <ArrowLeftRight className="h-4 w-4 text-gold" />
                    Orientation & Transfert Patients
                  </CardTitle>
                  <CardDescription>
                    Transférez les dossiers ou attribuez des salles d&apos;attente / consultation.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-3 relative">
                    <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                    <Input
                      placeholder="Filtrer par nom..."
                      value={roomsSearchQuery}
                      onChange={e => setRoomsSearchQuery(e.target.value)}
                      className="pl-8 h-8 text-xs bg-background border-border/60"
                    />
                  </div>
                  <ScrollArea className="h-[380px] pr-2">
                    <div className="space-y-3">
                      {patientsList
                        .filter(p => cityFilter === 'all' || p.city === cityFilter)
                        .filter(p => {
                          if (!roomsSearchQuery) return true
                          const query = roomsSearchQuery.toLowerCase()
                          return p.name.toLowerCase().includes(query) || p.phone.includes(query)
                        })
                        .map(patient => {
                          const currentRoom = rooms.find(r => r.patientId === patient.id)
                          return (
                            <div 
                              key={patient.id} 
                              className="p-3 bg-muted/40 hover:bg-muted/60 transition-all rounded-lg border border-border/40 space-y-3"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-bold text-xs text-navy dark:text-white">{patient.name}</h4>
                                  <div className="flex gap-1.5 mt-0.5">
                                    <Badge variant="secondary" className="text-[9px] py-0 px-1 capitalize">
                                      {cityLabels[patient.city]}
                                    </Badge>
                                    <Badge 
                                      className={`text-[9px] py-0 px-1 border-0 ${
                                        patient.treatmentPhase === 'active-program' 
                                          ? 'bg-emerald-100 text-emerald-800' 
                                          : 'bg-slate-100 text-slate-800'
                                      }`}
                                    >
                                      {patient.treatmentPhase === 'new-lead' && 'Prospect'}
                                      {patient.treatmentPhase === 'session-1' && 'Bilan qEEG'}
                                      {patient.treatmentPhase === 'active-program' && 'Séances INFC'}
                                      {patient.treatmentPhase === 'brain-boost' && 'Brain Boost™'}
                                    </Badge>
                                  </div>
                                </div>
                                <div className="text-right">
                                  {currentRoom ? (
                                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400 border-none text-[9px]">
                                      En {currentRoom.name}
                                    </Badge>
                                  ) : (
                                    <Badge variant="outline" className="text-[9px] text-slate-400">
                                      En Salle d&apos;attente
                                    </Badge>
                                  )}
                                </div>
                              </div>

                              {/* Transfer & Assignment actions */}
                              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-dashed border-border/50">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Transférer Centre :</label>
                                  <Select 
                                    value={patient.city} 
                                    onValueChange={(newCity: City) => {
                                      const updated = { ...patient, city: newCity }
                                      onUpdatePatient(updated)
                                    }}
                                  >
                                    <SelectTrigger className="h-7 text-[10px] bg-background">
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
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Placer en Salle :</label>
                                  <Select 
                                    disabled={!!currentRoom}
                                    value="" 
                                    onValueChange={(roomId) => {
                                      handleAssignRoom(roomId, patient.id, "Dr. Chadia", "Séance INFC")
                                    }}
                                  >
                                    <SelectTrigger className="h-7 text-[10px] bg-background">
                                      <SelectValue placeholder={currentRoom ? "Déjà en séance" : "Sélectionner..."} />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {rooms
                                        .filter(r => r.center === patient.city && r.status === 'available')
                                        .map(r => (
                                          <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
            
          </div>
        </TabsContent>

        {/* TAB: Packs & Séances */}
        <TabsContent value="seances" className="space-y-6">
          {/* Patient Selector and Nouveau Patient button */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-muted/40 p-4 rounded-xl border border-border/80 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-navy dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <UserCheck className="h-4.5 w-4.5 text-gold" />
                Sélection du Patient :
              </span>

              {/* Inline Patient Search Input */}
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Filtrer patients..."
                  value={inlineSearchQuery}
                  onChange={e => setInlineSearchQuery(e.target.value)}
                  className="pl-8 h-8 text-xs w-[140px] bg-background border-border/60"
                />
              </div>

              <Select value={selectedPatientId} onValueChange={setSelectedPatientId}>
                <SelectTrigger className="w-[200px] bg-background text-xs font-semibold h-9 border-border/60 shadow-sm">
                  <SelectValue placeholder="Sélectionner..." />
                </SelectTrigger>
                <SelectContent>
                  {patientsList
                    .filter(p => {
                      if (!inlineSearchQuery) return true
                      const query = inlineSearchQuery.toLowerCase()
                      return p.name.toLowerCase().includes(query) || p.phone.includes(query) || cityLabels[p.city].toLowerCase().includes(query)
                    })
                    .map(p => (
                      <SelectItem key={p.id} value={p.id} className="text-xs font-medium">
                        {p.name} ({cityLabels[p.city]})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>

              {/* Rechercher button for modal search */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setSearchContext('pack')
                  setIsSearchPatientOpen(true)
                }}
                className="h-8 w-8 text-muted-foreground hover:text-gold"
                title="Recherche avancée"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-muted p-0.5 rounded-lg border border-border/60">
                <Button 
                  variant={seancesSubTab === 'suivi' ? 'secondary' : 'ghost'} 
                  onClick={() => setSeancesSubTab('suivi')}
                  className="text-xs h-8 px-3 font-semibold"
                >
                  <Activity className="h-3.5 w-3.5 mr-1 text-navy dark:text-gold" />
                  Suivi du Parcours
                </Button>
                <Button 
                  variant={seancesSubTab === 'tarifs' ? 'secondary' : 'ghost'} 
                  onClick={() => setSeancesSubTab('tarifs')}
                  className="text-xs h-8 px-3 font-semibold"
                >
                  <DollarSign className="h-3.5 w-3.5 mr-1 text-navy dark:text-gold" />
                  Grille des Tarifs (SÉANCES)
                </Button>
              </div>

              <Button 
                onClick={() => setIsAddPatientOpen(true)}
                className="bg-gold hover:bg-gold-dark text-navy font-bold text-xs h-8 flex items-center gap-1.5 shadow-sm ml-2"
              >
                <UserPlus className="h-3.5 w-3.5" />
                Nouveau Patient
              </Button>
            </div>
          </div>

          {seancesSubTab === 'suivi' ? (
            selectedPatientForPack ? (
              <div className="space-y-6 animate-fade-in">
                
                {/* 1. Header Metrics Card */}
                <Card className="border-border/50 bg-gradient-to-r from-navy/5 to-gold/5 dark:from-navy-light/10 dark:to-gold/10 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      
                      {/* Pathology / Troubles Column */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">Statut Clinique & Troubles</span>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white border-none text-xs font-semibold py-0.5 px-2">
                            Sous contrôle ✅
                          </Badge>
                          <span className="text-sm font-bold text-navy dark:text-white capitalize">
                            Troubles associés: {selectedPatientForPack.persona === 'stress-sleep' ? 'Stress & Sommeil' : 
                                               selectedPatientForPack.persona === 'adhd-learning' ? 'TDAH & Troubles de l\'Apprentissage' : 
                                               selectedPatientForPack.persona === 'anxiety-emotional' ? 'Anxiété & Régulation Émotionnelle' : 'Régulation générale'}
                          </span>
                        </div>
                      </div>

                      {/* Sessions completion progress */}
                      <div className="space-y-1.5 flex-1 max-w-xs">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-navy dark:text-white">Séances Complétées</span>
                          <span className="font-bold text-gold-dark font-mono">
                            {selectedPatientForPack.packSessionsCompleted} / {selectedPatientForPack.packSessionsTotal || 10}
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-gold h-full rounded-full transition-all duration-500" 
                            style={{ width: `${((selectedPatientForPack.packSessionsCompleted || 0) / (selectedPatientForPack.packSessionsTotal || 10)) * 100}%` }}
                          />
                        </div>
                      </div>

                      {/* Active session badge */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">Session Active</span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 rounded-lg px-3 py-1 text-xs font-bold animate-pulse">
                            <Activity className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                            SÉANCE N°{(selectedPatientForPack.packSessionsCompleted || 0) + 1} EN TRAITEMENT
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-2">
                        <Button variant="outline" className="text-xs h-9 font-semibold text-navy dark:text-white border-border/80">
                          <FileText className="h-4 w-4 mr-1 text-slate-400" />
                          Bilan Initial (qEEG)
                        </Button>
                        <Button 
                          onClick={() => {
                            setPayPatientId(selectedPatientForPack.id)
                            const pack = packs.find(p => p.id === selectedPatientForPack.selectedPack)
                            if (pack) {
                              setPayAmount(pack.price.toString())
                              setPayDescription(`Règlement pour ${pack.name}`)
                            }
                            setActiveTab('facturation')
                          }}
                          className="bg-navy hover:bg-navy-light text-white font-semibold text-xs h-9 flex items-center gap-1.5"
                        >
                          <DollarSign className="h-4 w-4 text-gold" />
                          Régler Séance
                        </Button>
                      </div>

                    </div>
                  </CardContent>
                </Card>

                {/* 2. Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Column: Planning (7 cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <Card className="border-border/50 h-[500px] flex flex-col shadow-sm">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <CalendarDays className="h-4.5 w-4.5 text-gold" />
                          Planning des Rendez-vous du Programme
                        </CardTitle>
                        <CardDescription>
                          Ajustez les dates, heures et praticiens des séances programmées dans le programme de ce patient.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-hidden p-0">
                        <ScrollArea className="h-full px-4 pb-4">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead className="text-xs py-2 w-[80px]">N°</TableHead>
                                <TableHead className="text-xs py-2">Date & Heure</TableHead>
                                <TableHead className="text-xs py-2">Praticien</TableHead>
                                <TableHead className="text-xs py-2">Statut</TableHead>
                                <TableHead className="text-xs py-2 text-right">Modifier</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {Array.from({ length: selectedPatientForPack.packSessionsTotal || 10 }).map((_, idx) => {
                                const sessionNum = idx + 1
                                const session = selectedPatientForPack.sessionsList?.find(s => s.number === sessionNum)
                                const isCompleted = sessionNum <= (selectedPatientForPack.packSessionsCompleted || 0)
                                const currentStatus = isCompleted ? 'completed' : (session?.status || 'no-appointment')
                                
                                return (
                                  <TableRow key={sessionNum} className="hover:bg-muted/40 text-xs">
                                    <TableCell className="font-bold py-2">N° {sessionNum}</TableCell>
                                    <TableCell className="py-2">
                                      {session?.date ? (
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">{session.date}</span>
                                      ) : (
                                        <span className="text-muted-foreground italic">Aucun rdv planifié</span>
                                      )}
                                    </TableCell>
                                    <TableCell className="py-2">
                                      <span className="text-slate-600 dark:text-slate-400 font-medium">
                                        {isCompleted ? 'Dr. Chadia Chakib' : 'Mehdi Bennani'}
                                      </span>
                                    </TableCell>
                                    <TableCell className="py-2">
                                      <Badge 
                                        className={`text-[9px] py-0.5 px-2 border-none ${
                                          currentStatus === 'completed' 
                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' 
                                            : currentStatus === 'ongoing'
                                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400 font-bold animate-pulse'
                                              : currentStatus === 'scheduled'
                                                ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400'
                                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400'
                                        }`}
                                      >
                                        {currentStatus === 'completed' && 'CLÔTURÉ'}
                                        {currentStatus === 'ongoing' && 'EN TRAITEMENT'}
                                        {currentStatus === 'scheduled' && 'PLANIFIÉ'}
                                        {currentStatus === 'no-appointment' && 'SANS RDV'}
                                      </Badge>
                                    </TableCell>
                                    <TableCell className="text-right py-2">
                                      <Button 
                                        size="icon" 
                                        variant="ghost" 
                                        onClick={() => setEditingSession({
                                          patientId: selectedPatientForPack.id,
                                          sessionNumber: sessionNum,
                                          date: session?.date || '',
                                          status: currentStatus as any
                                        })}
                                        className="h-7 w-7 text-slate-400 hover:text-gold"
                                      >
                                        <Edit className="h-3.5 w-3.5" />
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                )
                              })}
                            </TableBody>
                          </Table>
                        </ScrollArea>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Column: Fiches & Brain Plot (5 cols) */}
                  <div className="lg:col-span-5 space-y-4">
                    
                    {/* Top: Fiches Status */}
                    <Card className="border-border/50 shadow-sm">
                      <CardHeader className="py-3">
                        <CardTitle className="text-xs flex items-center gap-2">
                          <FileText className="h-4 w-4 text-gold" />
                          État des Fiches de Suivi NeuroOptimal
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 pb-3 text-xs">
                        {selectedPatientForPack.intakeData ? (
                          /* Fiche is FILLED — show observations */
                          <>
                            <div className="p-3 bg-muted/40 rounded-lg border border-border/40 space-y-2">
                              <div className="flex justify-between items-center font-bold">
                                <span className="text-navy dark:text-white">Observations Praticien (Dernière Séance)</span>
                                <span className="text-muted-foreground text-[10px]">Modifié le 17/05</span>
                              </div>
                              <p className="text-slate-600 dark:text-slate-400 italic text-[11px] leading-relaxed">
                                &ldquo;Le patient démontre une bien meilleure attention lors des exercices de focalisation. Le sommeil s&apos;est stabilisé à 8 heures par nuit. Diminution nette de la réactivité émotionnelle.&rdquo;
                              </p>
                            </div>
                            
                            <div className="flex justify-between items-center text-[10px] text-muted-foreground pt-1">
                              <span className="flex items-center gap-1">
                                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                                Fiches signées & synchronisées
                              </span>
                              <span className="font-semibold text-slate-700 dark:text-slate-300">Format digital INFC</span>
                            </div>
                          </>
                        ) : ficheSentPatients.has(selectedPatientForPack.id) ? (
                          /* Fiche was SENT but not yet filled */
                          <div className="p-4 bg-amber-50/60 dark:bg-amber-950/10 rounded-lg border border-amber-200 dark:border-amber-900/40 space-y-3">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-amber-500 animate-pulse" />
                              <span className="font-bold text-amber-700 dark:text-amber-400">Fiche envoyée — En attente de réponse</span>
                            </div>
                            <p className="text-[11px] text-amber-600 dark:text-amber-400/80 leading-relaxed">
                              La Fiche de Renseignement a été envoyée par WhatsApp à {selectedPatientForPack.name}. Le patient n&apos;a pas encore rempli le formulaire.
                            </p>
                            <Button 
                              onClick={() => handleSendFiche(selectedPatientForPack)}
                              variant="outline"
                              className="w-full border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-950/30 font-semibold text-[11px] h-8 flex items-center gap-1.5"
                            >
                              <Send className="h-3.5 w-3.5" />
                              Renvoyer la Fiche
                            </Button>
                          </div>
                        ) : (
                          /* Fiche NOT sent and NOT filled */
                          <div className="p-4 bg-red-50/60 dark:bg-red-950/10 rounded-lg border border-red-200 dark:border-red-900/40 space-y-3">
                            <div className="flex items-center gap-2">
                              <AlertCircle className="h-4 w-4 text-red-500" />
                              <span className="font-bold text-red-700 dark:text-red-400">Fiche de Renseignement non remplie</span>
                            </div>
                            <p className="text-[11px] text-red-600 dark:text-red-400/80 leading-relaxed">
                              Le patient n&apos;a pas encore rempli sa Fiche de Renseignement médicale. Envoyez-la par WhatsApp pour qu&apos;il puisse la compléter depuis son téléphone.
                            </p>
                            <Button 
                              onClick={() => handleSendFiche(selectedPatientForPack)}
                              className="w-full bg-gold hover:bg-gold-dark text-navy font-bold text-[11px] h-9 flex items-center gap-1.5 shadow-sm animate-pulse"
                              style={{ animationDuration: '2s' }}
                            >
                              <Send className="h-4 w-4" />
                              Envoyer la Fiche de Renseignement
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Bottom: Brain Plot (3D SVG) */}
                    <Card className="border-border/50 shadow-sm">
                      <CardHeader className="py-3">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-xs flex items-center gap-2">
                            <Activity className="h-4 w-4 text-gold" />
                            Entraînement Cérébral (NeurOptimal)
                          </CardTitle>
                          <Badge className="bg-slate-800 text-slate-300 text-[9px] font-mono">
                            40 MINS
                          </Badge>
                        </div>
                        <CardDescription className="text-[10px]">
                          Représentation 3D : Temps vs Divergence vs Dérive
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <Brain3dPlot 
                          sessionNumber={selectedPatientForPack.packSessionsCompleted || 1} 
                          patientId={selectedPatientForPack.id} 
                        />
                        
                        <div className="grid grid-cols-3 gap-2 text-center mt-3 pt-3 border-t border-border/60 text-[10px]">
                          <div className="space-y-0.5">
                            <span className="text-muted-foreground block uppercase text-[8px] font-bold">Divergence Moyenne</span>
                            <span className="font-mono font-bold text-navy dark:text-white">1.35 µV</span>
                          </div>
                          <div className="space-y-0.5 border-x border-border/80">
                            <span className="text-muted-foreground block uppercase text-[8px] font-bold">Dérive Maximale</span>
                            <span className="font-mono font-bold text-navy dark:text-white">0.82 Hz</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-muted-foreground block uppercase text-[8px] font-bold">Stabilisation</span>
                            <span className="font-mono font-bold text-emerald-500">87.5%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                  </div>

                </div>

              </div>
            ) : (
              <Card className="border-dashed border-border/80 py-12 text-center">
                <CardContent className="space-y-3">
                  <AlertCircle className="h-8 w-8 text-amber-500 mx-auto" />
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Aucun patient sélectionné ou trouvé.</p>
                </CardContent>
              </Card>
            )
          ) : (
            // Grille des Tarifs (SÉANCES) Panel
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-navy dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="h-4.5 w-4.5 text-gold" />
                    Grille Tarifaire des Programmes INFC
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Grille de tarification officielle. Tous les intitulés respectent la réglementation thérapeutique en vigueur.
                  </p>
                </div>
                <Button 
                  onClick={handleStartAddPack}
                  className="bg-gold hover:bg-gold-dark text-navy font-bold text-xs h-9 flex items-center gap-1.5 shadow-sm"
                >
                  <PlusCircle className="h-4 w-4" />
                  Créer un programme personnalisé
                </Button>
              </div>

              {/* Package cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {packs.map(pack => (
                  <Card key={pack.id} className="border-border/60 hover:shadow-md hover:border-gold/30 transition-all duration-300 flex flex-col justify-between overflow-hidden relative group">
                    {/* Gold accent bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy via-gold to-navy" />
                    
                    <CardHeader className="pb-2 pt-5">
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">PROGRAMME INFC</span>
                        {pack.discountLabel && (
                          <Badge className="bg-gold hover:bg-gold-dark text-navy text-[9px] font-bold border-none py-0 px-1.5">
                            {pack.discountLabel}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xs font-extrabold text-navy dark:text-white uppercase line-clamp-2 mt-1 min-h-[32px]">
                        {pack.name}
                      </CardTitle>
                      <CardDescription className="text-[10px] pt-1">
                        Dispositif NeurOptimal® certifié
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pb-3 pt-1 space-y-4">
                      {/* Price Section */}
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-bold text-muted-foreground uppercase">TARIF PUBLIC</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black text-navy dark:text-white font-mono">
                            {pack.price === 0 ? 'Inclus' : `${pack.price.toLocaleString()}`}
                          </span>
                          {pack.price > 0 && <span className="text-[11px] font-bold text-slate-500">DH</span>}
                        </div>
                      </div>

                      {/* Details specs */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] p-2 bg-muted/40 rounded-lg border border-border/30">
                        <div className="space-y-0.5">
                          <span className="text-muted-foreground block text-[8px] font-bold uppercase">Volume</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{pack.sessionsCount} séance{pack.sessionsCount > 1 ? 's' : ''}</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-muted-foreground block text-[8px] font-bold uppercase">Durée</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{pack.durationMinutes} minutes</span>
                        </div>
                      </div>
                    </CardContent>

                    <CardFooter className="pt-2 pb-3 border-t border-border/40 bg-muted/20 flex gap-2 justify-end">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleStartEditPack(pack)}
                        className="h-7 text-[10px] px-2 text-slate-600 hover:text-navy dark:hover:text-gold"
                      >
                        <Edit className="h-3.5 w-3.5 mr-1" />
                        Modifier
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDeletePack(pack.id)}
                        className="h-7 text-[10px] px-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                      >
                        <Trash2 className="h-3.5 w-3.5 mr-1" />
                        Supprimer
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        {/* TAB 2: Suivi des Paiements */}
        <TabsContent value="facturation" className="space-y-6">
          
          {/* Date Range Filter */}
          <div className="flex flex-wrap items-center gap-3 bg-muted/40 p-3 rounded-xl border border-border/80 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-bold text-navy dark:text-white uppercase tracking-wider">
              <CalendarRange className="h-4 w-4 text-gold" />
              Période d&apos;analyse :
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Label className="text-[10px] text-muted-foreground font-semibold">Du</Label>
                <Input
                  type="date"
                  value={kpiDateFrom}
                  onChange={(e) => setKpiDateFrom(e.target.value)}
                  className="h-8 text-xs bg-background w-[145px] border-border/60"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <Label className="text-[10px] text-muted-foreground font-semibold">Au</Label>
                <Input
                  type="date"
                  value={kpiDateTo}
                  onChange={(e) => setKpiDateTo(e.target.value)}
                  className="h-8 text-xs bg-background w-[145px] border-border/60"
                />
              </div>
              {(kpiDateFrom || kpiDateTo) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { setKpiDateFrom(''); setKpiDateTo('') }}
                  className="h-8 text-[10px] text-muted-foreground hover:text-red-500 px-2"
                >
                  <XCircle className="h-3.5 w-3.5 mr-1" />
                  Réinitialiser
                </Button>
              )}
            </div>
            {(kpiDateFrom || kpiDateTo) && (
              <Badge className="bg-gold/10 text-gold-dark border border-gold/20 text-[10px] font-semibold ml-auto">
                <Calendar className="h-3 w-3 mr-1" />
                {kpiDateFrom || '...'} → {kpiDateTo || '...'}
              </Badge>
            )}
          </div>

          {/* Financial summary metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-border/50">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Revenus Encaissés ({cityFilter === 'all' ? 'INFC' : cityLabels[cityFilter as City]})</p>
                  <p className="text-2xl font-bold text-emerald-600">{totalRevenue.toLocaleString()} DH</p>
                </div>
                <div className="p-2 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 rounded-lg">
                  <DollarSign className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Factures en Attente</p>
                  <p className="text-2xl font-bold text-amber-500">{pendingRevenue.toLocaleString()} DH</p>
                </div>
                <div className="p-2 bg-amber-100 dark:bg-amber-950/30 text-amber-500 rounded-lg">
                  <Clock className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Bénéfice Net Actuel</p>
                  <p className="text-2xl font-bold text-gold-dark">{netProfit.toLocaleString()} DH</p>
                </div>
                <div className="p-2 bg-gold/20 text-gold-dark rounded-lg">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Record New Payment Form */}
            <div className="lg:col-span-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm">Enregistrer une facture / paiement</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddPayment} className="space-y-4">
                    <div className="space-y-1">
                      <Label className="text-xs">Sélectionner le Patient :</Label>
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <Select value={payPatientId} onValueChange={setPayPatientId}>
                            <SelectTrigger className="h-8 text-xs bg-background">
                              <SelectValue placeholder="Choisir un patient..." />
                            </SelectTrigger>
                            <SelectContent>
                              {patientsList.map(p => (
                                <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 border-gold/30 text-gold hover:bg-gold/10 shrink-0"
                          onClick={() => {
                            setSearchContext('payment')
                            setIsSearchPatientOpen(true)
                          }}
                          title="Rechercher un patient"
                        >
                          <Search className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label className="text-xs">Montant (DH) :</Label>
                        <Input 
                          type="number" 
                          value={payAmount} 
                          onChange={(e) => setPayAmount(e.target.value)} 
                          placeholder="Ex: 1200" 
                          className="h-8 text-xs bg-background"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Centre :</Label>
                        <Select value={payCenter} onValueChange={(val) => setPayCenter(val as City)}>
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
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Description :</Label>
                      <Input 
                        value={payDescription} 
                        onChange={(e) => setPayDescription(e.target.value)} 
                        placeholder="Ex: Bilan qEEG" 
                        className="h-8 text-xs bg-background"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-navy font-semibold text-xs h-8">
                      Créer la Facture
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Payments List Table */}
            <div className="lg:col-span-8">
              <Card className="border-border/50 h-[380px] flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Registre des paiements</CardTitle>
                  <CardDescription>Cliquez sur le badge de statut pour changer l&apos;état (En attente -&gt; Payé -&gt; Échoué).</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden p-0">
                  <ScrollArea className="h-full px-4 pb-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs py-2">Patient</TableHead>
                          <TableHead className="text-xs py-2">Date</TableHead>
                          <TableHead className="text-xs py-2">Centre</TableHead>
                          <TableHead className="text-xs py-2">Montant</TableHead>
                          <TableHead className="text-xs py-2">Description</TableHead>
                          <TableHead className="text-xs py-2 text-right">Statut</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredPayments.map(p => (
                          <TableRow key={p.id} className="hover:bg-muted/40 text-xs">
                            <TableCell className="font-medium py-2.5">{p.patientName}</TableCell>
                            <TableCell className="py-2.5">{p.date}</TableCell>
                            <TableCell className="capitalize py-2.5">{cityLabels[p.center]}</TableCell>
                            <TableCell className="py-2.5">{p.amount.toLocaleString()} DH</TableCell>
                            <TableCell className="text-slate-500 py-2.5">{p.description}</TableCell>
                            <TableCell className="text-right py-2.5">
                              <Badge 
                                onClick={() => togglePaymentStatus(p.id)}
                                className={`cursor-pointer hover:opacity-80 text-[10px] py-0.5 px-2 ${
                                  p.status === 'paid' 
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                    : p.status === 'pending'
                                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                      : 'bg-red-100 text-red-800 border border-red-200'
                                }`}
                              >
                                {p.status === 'paid' && 'Payé'}
                                {p.status === 'pending' && 'En attente'}
                                {p.status === 'failed' && 'Échoué'}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

          </div>
        </TabsContent>

        {/* TAB 3: Gestion des Dépenses Cabinet */}
        <TabsContent value="depenses" className="space-y-6">
          
          {/* Date Range Filter */}
          <div className="flex flex-wrap items-center gap-3 bg-muted/40 p-3 rounded-xl border border-border/80 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-bold text-navy dark:text-white uppercase tracking-wider">
              <CalendarRange className="h-4 w-4 text-gold" />
              Période d&apos;analyse :
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Label className="text-[10px] text-muted-foreground font-semibold">Du</Label>
                <Input
                  type="date"
                  value={kpiDateFrom}
                  onChange={(e) => setKpiDateFrom(e.target.value)}
                  className="h-8 text-xs bg-background w-[145px] border-border/60"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <Label className="text-[10px] text-muted-foreground font-semibold">Au</Label>
                <Input
                  type="date"
                  value={kpiDateTo}
                  onChange={(e) => setKpiDateTo(e.target.value)}
                  className="h-8 text-xs bg-background w-[145px] border-border/60"
                />
              </div>
              {(kpiDateFrom || kpiDateTo) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { setKpiDateFrom(''); setKpiDateTo('') }}
                  className="h-8 text-[10px] text-muted-foreground hover:text-red-500 px-2"
                >
                  <XCircle className="h-3.5 w-3.5 mr-1" />
                  Réinitialiser
                </Button>
              )}
            </div>
            {(kpiDateFrom || kpiDateTo) && (
              <Badge className="bg-gold/10 text-gold-dark border border-gold/20 text-[10px] font-semibold ml-auto">
                <Calendar className="h-3 w-3 mr-1" />
                {kpiDateFrom || '...'} → {kpiDateTo || '...'}
              </Badge>
            )}
          </div>

          {/* Financial summary metrics (Expenses context) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-border/50">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Total Dépenses Cabinets ({cityFilter === 'all' ? 'INFC' : cityLabels[cityFilter as City]})</p>
                  <p className="text-2xl font-bold text-red-500">{totalExpense.toLocaleString()} DH</p>
                </div>
                <div className="p-2 bg-red-100 dark:bg-red-950/30 text-red-500 rounded-lg">
                  <DollarSign className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Bénéfice Net Estimé</p>
                  <p className="text-2xl font-bold text-gold-dark">{netProfit.toLocaleString()} DH</p>
                </div>
                <div className="p-2 bg-gold/20 text-gold-dark rounded-lg">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Add New Expense Form */}
            <div className="lg:col-span-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm">Enregistrer une dépense cabinet</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddExpense} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label className="text-xs">Montant (DH) :</Label>
                        <Input 
                          type="number" 
                          value={expAmount} 
                          onChange={(e) => setExpAmount(e.target.value)} 
                          placeholder="Ex: 4500" 
                          className="h-8 text-xs bg-background"
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Centre :</Label>
                        <Select value={expCenter} onValueChange={(val) => setExpCenter(val as City)}>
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
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Catégorie :</Label>
                      <Select value={expCategory} onValueChange={(val) => setExpCategory(val as any)}>
                        <SelectTrigger className="h-8 text-xs bg-background">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="rent">Loyer cabinet</SelectItem>
                          <SelectItem value="staff">Honoraires / Salaires</SelectItem>
                          <SelectItem value="equipment">Équipement / Matériel qEEG</SelectItem>
                          <SelectItem value="marketing">Publicité / Marketing</SelectItem>
                          <SelectItem value="other">Autres charges</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Description :</Label>
                      <Input 
                        value={expDescription} 
                        onChange={(e) => setExpDescription(e.target.value)} 
                        placeholder="Ex: Loyer cabinet Gauthier" 
                        className="h-8 text-xs bg-background"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-navy font-semibold text-xs h-8">
                      Enregistrer Dépense
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Expenses List Table */}
            <div className="lg:col-span-8">
              <Card className="border-border/50 h-[380px] flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Registre des dépenses de fonctionnement</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden p-0">
                  <ScrollArea className="h-full px-4 pb-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs py-2">Catégorie</TableHead>
                          <TableHead className="text-xs py-2">Date</TableHead>
                          <TableHead className="text-xs py-2">Centre</TableHead>
                          <TableHead className="text-xs py-2">Montant</TableHead>
                          <TableHead className="text-xs py-2">Description</TableHead>
                          <TableHead className="text-xs py-2 text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredExpenses.map(e => (
                          <TableRow key={e.id} className="hover:bg-muted/40 text-xs">
                            <TableCell className="font-semibold capitalize py-2.5">
                              {e.category === 'rent' && 'Loyer'}
                              {e.category === 'staff' && 'Salaires / Honoraires'}
                              {e.category === 'equipment' && 'Matériel qEEG'}
                              {e.category === 'marketing' && 'Marketing'}
                              {e.category === 'other' && 'Autre'}
                            </TableCell>
                            <TableCell className="py-2.5">{e.date}</TableCell>
                            <TableCell className="capitalize py-2.5">{cityLabels[e.center]}</TableCell>
                            <TableCell className="py-2.5 font-semibold text-red-500">{e.amount.toLocaleString()} DH</TableCell>
                            <TableCell className="text-slate-500 py-2.5">{e.description}</TableCell>
                            <TableCell className="text-right py-2.5">
                              <Button 
                                onClick={() => deleteExpense(e.id)} 
                                variant="ghost" 
                                size="icon" 
                                className="h-7 w-7 text-slate-400 hover:text-red-500"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

          </div>
        </TabsContent>
      </Tabs>

      {/* 1. Nouveau Patient Modal Dialog */}
      <Dialog open={isAddPatientOpen} onOpenChange={setIsAddPatientOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-sm font-extrabold uppercase text-navy dark:text-white tracking-wider flex items-center gap-2">
              <UserPlus className="h-4.5 w-4.5 text-gold" />
              Nouveau Patient & Attribution de Programme
            </DialogTitle>
            <DialogDescription className="text-xs">
              Enregistrez un nouveau patient et initialisez son parcours de régulation neuro-sensible.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreatePatient} className="space-y-4 pt-2 text-xs">
            <div className="space-y-1">
              <Label className="text-xs font-bold">Nom Complet :</Label>
              <Input 
                value={newPatientName} 
                onChange={e => setNewPatientName(e.target.value)} 
                placeholder="Ex: Majd Bengaouer" 
                required 
                className="h-8 text-xs bg-background"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-bold">Email :</Label>
                <Input 
                  type="email" 
                  value={newPatientEmail} 
                  onChange={e => setNewPatientEmail(e.target.value)} 
                  placeholder="majd@email.com" 
                  className="h-8 text-xs bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-bold">Téléphone :</Label>
                <Input 
                  value={newPatientPhone} 
                  onChange={e => setNewPatientPhone(e.target.value)} 
                  placeholder="+212 6 00 00 00 00" 
                  className="h-8 text-xs bg-background"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-bold">Tranche d&apos;âge :</Label>
                <Select value={newPatientAge} onValueChange={(val: any) => setNewPatientAge(val)}>
                  <SelectTrigger className="h-8 text-xs bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="adult">Adulte</SelectItem>
                    <SelectItem value="child">Enfant / Junior</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-bold">Profil clinique (Trouble) :</Label>
                <Select value={newPatientPersona} onValueChange={setNewPatientPersona}>
                  <SelectTrigger className="h-8 text-xs bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stress-sleep">Stress / Sommeil</SelectItem>
                    <SelectItem value="adhd-learning">TDAH / Apprentissage</SelectItem>
                    <SelectItem value="anxiety-emotional">Anxiété / Émotions</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-bold">Centre principal :</Label>
                <Select value={newPatientCity} onValueChange={(val: City) => setNewPatientCity(val)}>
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
                <Label className="text-xs font-bold">Programme Sélectionné :</Label>
                <Select value={newPatientPackId} onValueChange={setNewPatientPackId}>
                  <SelectTrigger className="h-8 text-xs bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {packs.map(pack => (
                      <SelectItem key={pack.id} value={pack.id}>
                        {pack.name} ({pack.price === 0 ? 'Inclus' : `${pack.price} DH`})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter className="pt-4 border-t border-border/40 gap-2">
              <Button type="button" variant="outline" onClick={() => setIsAddPatientOpen(false)} className="h-8 text-xs">
                Annuler
              </Button>
              <Button type="submit" className="bg-gold hover:bg-gold-dark text-navy font-bold h-8 text-xs">
                Inscrire le patient
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* 2. Création/Edition Pack Modal Dialog */}
      <Dialog open={isPackDialogOpen} onOpenChange={setIsPackDialogOpen}>
        <DialogContent className="sm:max-w-[450px]">
          <DialogHeader>
            <DialogTitle className="text-sm font-extrabold uppercase text-navy dark:text-white tracking-wider flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-gold" />
              {editingPackId ? 'Modifier le programme' : 'Créer un programme personnalisé'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Configurez le tarif, le nombre de séances et la durée en respectant le règlement clinique.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSavePack} className="space-y-4 pt-2 text-xs">
            <div className="space-y-1">
              <Label className="text-xs font-bold">Nom du Programme :</Label>
              <Input 
                value={packFormName} 
                onChange={e => setPackFormName(e.target.value)} 
                placeholder="Ex: PROGRAMME SOIN SPÉCIAL - 15 SÉANCES" 
                required 
                className="h-8 text-xs bg-background"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-bold">Tarif Public (DH) :</Label>
                <Input 
                  type="number" 
                  value={packFormPrice} 
                  onChange={e => setPackFormPrice(e.target.value)} 
                  placeholder="Ex: 6000" 
                  required
                  className="h-8 text-xs bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-bold">Nombre de séances :</Label>
                <Input 
                  type="number" 
                  value={packFormSessionsCount} 
                  onChange={e => setPackFormSessionsCount(e.target.value)} 
                  placeholder="Ex: 15" 
                  required
                  className="h-8 text-xs bg-background"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs font-bold">Durée de séance (mins) :</Label>
                <Input 
                  type="number" 
                  value={packFormDuration} 
                  onChange={e => setPackFormDuration(e.target.value)} 
                  placeholder="Ex: 40" 
                  required
                  className="h-8 text-xs bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-bold">Avantage / Promotion (Label) :</Label>
                <Input 
                  value={packFormDiscount} 
                  onChange={e => setPackFormDiscount(e.target.value)} 
                  placeholder="Ex: -15% ou Bilan inclus" 
                  className="h-8 text-xs bg-background"
                />
              </div>
            </div>

            <DialogFooter className="pt-4 border-t border-border/40 gap-2">
              <Button type="button" variant="outline" onClick={() => setIsPackDialogOpen(false)} className="h-8 text-xs">
                Annuler
              </Button>
              <Button type="submit" className="bg-gold hover:bg-gold-dark text-navy font-bold h-8 text-xs">
                Enregistrer
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* 3. Session Editor Dialog */}
      <Dialog open={editingSession !== null} onOpenChange={(open) => !open && setEditingSession(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="text-sm font-extrabold uppercase text-navy dark:text-white tracking-wider flex items-center gap-2">
              <CalendarDays className="h-4.5 w-4.5 text-gold" />
              Planification Séance N°{editingSession?.sessionNumber}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Modifiez la date/heure de planification et le statut de réalisation.
            </DialogDescription>
          </DialogHeader>

          {editingSession && (
            <form onSubmit={handleSaveSession} className="space-y-4 pt-2 text-xs">
              <div className="space-y-1">
                <Label className="text-xs font-bold">Date & Heure :</Label>
                <Input 
                  value={editingSession.date} 
                  onChange={e => setEditingSession({ ...editingSession, date: e.target.value })} 
                  placeholder="Ex: 2026-05-25 à 14:00" 
                  required 
                  className="h-8 text-xs bg-background"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-bold">Statut de la séance :</Label>
                <Select 
                  value={editingSession.status} 
                  onValueChange={(val: any) => setEditingSession({ ...editingSession, status: val })}
                >
                  <SelectTrigger className="h-8 text-xs bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="completed">CLÔTURÉ (Complété)</SelectItem>
                    <SelectItem value="ongoing">EN TRAITEMENT (En cours)</SelectItem>
                    <SelectItem value="scheduled">PLANIFIÉ (Avec RDV)</SelectItem>
                    <SelectItem value="no-appointment">SANS RDV</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <DialogFooter className="pt-4 border-t border-border/40 gap-2">
                <Button type="button" variant="outline" onClick={() => setEditingSession(null)} className="h-8 text-xs">
                  Annuler
                </Button>
                <Button type="submit" className="bg-gold hover:bg-gold-dark text-navy font-bold h-8 text-xs">
                  Enregistrer les modifications
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* 4. Rechercher Patient Dialog */}
      <Dialog open={isSearchPatientOpen} onOpenChange={setIsSearchPatientOpen}>
        <DialogContent className="sm:max-w-[540px] max-h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-sm font-extrabold uppercase text-navy dark:text-white tracking-wider flex items-center gap-2">
              <Search className="h-4.5 w-4.5 text-gold" />
              Rechercher un Patient
            </DialogTitle>
            <DialogDescription className="text-xs">
              Recherchez un patient par son nom, son numéro de téléphone ou sa ville.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2 flex-1 flex flex-col overflow-hidden">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Entrez le nom, le téléphone ou la ville..."
                value={globalSearchQuery}
                onChange={e => setGlobalSearchQuery(e.target.value)}
                className="pl-9 h-9 text-xs bg-background"
                autoFocus
              />
            </div>

            <ScrollArea className="flex-1 max-h-[300px] pr-2">
              <div className="space-y-2">
                {searchResults.length > 0 ? (
                  searchResults.map(patient => (
                    <div
                      key={patient.id}
                      onClick={() => handleSelectPatientFromSearch(patient.id)}
                      className="p-3 bg-muted/40 hover:bg-gold/10 hover:border-gold/30 cursor-pointer transition-all rounded-lg border border-border/60 flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-xs text-navy dark:text-white flex items-center gap-2">
                          {patient.name}
                          <Badge variant="outline" className="text-[9px] py-0 px-1 capitalize">
                            {cityLabels[patient.city]}
                          </Badge>
                        </div>
                        <div className="text-[10px] text-muted-foreground flex gap-3">
                          <span>Tél: {patient.phone}</span>
                          {patient.email && <span>Email: {patient.email}</span>}
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="text-[10px] font-bold text-gold-dark block">
                          {patient.packSessionsCompleted} / {patient.packSessionsTotal || 10} séances
                        </span>
                        <Badge className="text-[8px] py-0 px-1 capitalize bg-slate-800 text-slate-200">
                          {patient.treatmentPhase === 'active-program' ? 'Séances INFC' : patient.treatmentPhase}
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-xs text-muted-foreground">
                    Aucun patient ne correspond à votre recherche.
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>
      
    </div>
  )
}
