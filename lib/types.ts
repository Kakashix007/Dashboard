// Patient and CRM Types
export type TreatmentPhase = 
  | "new-lead" 
  | "discovery-consult" 
  | "session-1" 
  | "active-program" 
  | "brain-boost" 
  | "completed"

export type Persona = 
  | "stress-sleep" 
  | "adhd-learning" 
  | "executive-performance" 
  | "parent-exigeant" 
  | "senior-actif"
  | "anxiety-emotional"

export type City = 
  | "casablanca" 
  | "marrakech" 
  | "kenitra" 
  | "tanger"

export type PatientAge = "adult" | "child"

export interface CNDPConsent {
  dataProcessing: boolean
  healthDataCollection: boolean
  automatedCommunication: boolean
  consentDate: string
}

export interface WhatsAppMessage {
  id: string
  content: string
  sender: "patient" | "ai" | "staff"
  timestamp: string
  language: "fr" | "ar" | "en"
}

export interface EmotionalTimeline {
  date: string
  event: string
  emotionalState: "positive" | "neutral" | "negative" | "crisis"
  notes?: string
}

export interface PatientIntake {
  // Passé médical, psychiatrique et thérapeutique
  pastTherapy: boolean
  pastTherapyDetails?: string
  pastTherapyDate?: string
  pastTherapyDuration?: string
  pastTherapyResult?: string
  pastHospitalization: boolean
  pastHospitalizationDetails?: string
  closeRelativeHospitalization: boolean
  closeRelativeHospitalizationDetails?: string
  pastOperations: boolean
  pastOperationsDetails?: string
  chronicDisease: boolean
  chronicDiseaseDetails?: string
  physicalSymptoms: boolean
  physicalSymptomsDetails?: string
  psychotropicDrugs: boolean
  psychotropicDrugsDetails?: string
  addiction: boolean
  addictionDetails?: string
  consentGiven: boolean
  consentDate?: string

  // General info & profession
  birthPlace?: string
  currentLifeSituation?: string
  hasChildren: boolean
  childrenDetails?: string
  specialNeedsChild: boolean
  specialNeedsChildDetails?: string
  hasProfession: boolean
  professionName?: string
  professionSatisfaction?: string

  // Family details
  fatherName?: string
  fatherAge?: string
  fatherHealth?: string
  fatherDeathDetails?: string
  fatherPersonality?: string
  fatherRelationship?: string

  motherName?: string
  motherAge?: string
  motherHealth?: string
  motherDeathDetails?: string
  motherPersonality?: string
  motherRelationship?: string

  hasSiblings: boolean
  siblingsDetails?: string
  influentialPeople?: string
  childhoodAbuse: boolean
  childhoodAbuseDetails?: string
  divorceLitigation: boolean
  divorceLitigationDetails?: string

  // Lifestyle & goals
  regularSport: boolean
  regularSportDetails?: string
  currentDiet: boolean
  currentDietDetails?: string
  lifeGoals?: string
  freeTime?: string
  biggestFears?: string
}

export interface SessionLog {
  id: string
  sessionNumber: number
  date: string
  center: City
  practitionerName: string
  clinicalNotes: string
  symptomSeverity: number // 1 to 10
  alphaAmplitude?: number
  thetaAmplitude?: number
}

export interface PaymentRecord {
  id: string
  patientId: string
  patientName: string
  date: string
  amount: number
  center: City
  status: "paid" | "pending" | "failed"
  description: string
}

export interface ExpenseRecord {
  id: string
  date: string
  amount: number
  center: City
  category: "rent" | "staff" | "equipment" | "marketing" | "other"
  description: string
}

export interface Pack {
  id: string
  name: string
  price: number
  sessionsCount: number
  durationMinutes: number
  discountLabel?: string
}

export interface PackSession {
  number: number
  date?: string
  status: 'completed' | 'ongoing' | 'scheduled' | 'no-appointment'
}

export interface Patient {
  id: string
  name: string
  selectedPack?: string
  packSessionsTotal?: number
  packSessionsCompleted?: number
  sessionsList?: PackSession[]
  email: string
  phone: string
  age: PatientAge
  persona: Persona
  city: City
  treatmentPhase: TreatmentPhase
  aiSummary: string
  whatsappHistory: WhatsAppMessage[]
  cndpConsent: CNDPConsent
  leadScore: number
  createdAt: string
  lastContact: string
  assignedPractitioner?: string
  nextAppointment?: string
  urgentFlag?: boolean
  emotionalDistressDetected?: boolean
  
  // Strategic Value Fields
  potentialValue: "low" | "medium" | "high" | "premium"
  realizedValue: number // percentage 0-100
  potentialAmbassador: boolean
  
  // Emotional & Human Fields
  motivationLevel: "low" | "medium" | "high"
  familySupport: "low" | "medium" | "high"
  patientGoal: string
  fears: string[]
  emotionalTimeline: EmotionalTimeline[]

  // Intake & Multi-City Sync Fields
  intakeData?: PatientIntake
  sessionHistory?: SessionLog[]
  dossierSynced: boolean
  authorizedCenters: City[]
}

// Practitioner Types
export type PractitionerRole = "clinical-psychologist" | "neurofeedback-technician"

export interface TimeSlot {
  id: string
  startTime: string
  endTime: string
  isBooked: boolean
  patientId?: string
  patientName?: string
  appointmentType?: "qeeg-mapping" | "therapy-session" | "consultation" | "new-assessment"
}

export interface Practitioner {
  id: string
  name: string
  role: PractitionerRole
  city: City
  avatar?: string
  capacityUtilization: number
  weeklySlots: {
    [key: string]: TimeSlot[]
  }
  specializations: Persona[]
}

// AI Triage Types
export interface TriagedLead {
  id: string
  patientId: string
  patientName: string
  phone: string
  city: City
  persona: Persona
  age: PatientAge
  aiSummary: string
  leadScore: number
  urgentHandoff: boolean
  emotionalDistressLevel: "low" | "medium" | "high"
  triageTimestamp: string
  status: "pending" | "contacted" | "booked" | "dismissed"
  recommendedAction: string
  whatsappPreview: string
}

// Metrics Types for Growth & Franchise Intelligence
export interface JourneyMetrics {
  averageTimeToConsult: number // days
  averageSessionCount: number
  completionRate: number // percentage
  timeInActiveProgram: number // days
  relationshipDepth: "first-contact" | "trusted-advisor" | "long-term-partner"
}

export interface CityMetrics {
  city: City
  totalPatients: number
  activePrograms: number
  completedPrograms: number
  conversionRate: number
  averageLeadScore: number
  premiumPercentage: number
  ambassadorCount: number
  growthTrendMoM: number // month-over-month percentage
  franchiseReadiness: "not-ready" | "emerging" | "developing" | "ready"
}

export interface PersonaMetrics {
  persona: Persona
  totalLeads: number
  conversionRate: number
  averageLeadScore: number
  averageSessionCount: number
  satisfactionLevel: number // 0-100
  commonFears: string[]
  topMotivations: string[]
}

export interface FranchiseReadinessChecklist {
  city: City
  operationalStability: boolean
  practitionerCapacity: boolean
  patientSatisfaction: boolean
  financialMetrics: boolean
  marketPosition: boolean
  systemsDocumentation: boolean
  readinessScore: number // 0-100
  nextSteps: string[]
}

// Marketing related types
export interface ChannelPerformance {
  channel: string; // e.g., "Facebook Ads", "Google Ads", "LinkedIn"
  spend: number; // in MAD
  clicks: number;
  impressions: number;
  cpc: number; // cost per click
  leads: number;
  conversionRate: number; // %
}

export interface MarketingReport {
  period: string; // e.g., "2024 Q4"
  totalBudget: number;
  totalSpend: number;
  totalLeads: number;
  totalClicks: number;
  totalImpressions: number;
  averageCPC: number;
  channelPerformance: ChannelPerformance[];
  whatsappMessages: number;
  siteLeads: number;
  topChannel: string;
}

export interface CreativeAsset {
  id: string;
  name: string;
  type: "image" | "video" | "copy";
  url: string;
  createdAt: string;
  campaignId?: string;
}

export interface Campaign {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  budget: number;
  spend: number;
  channel: string;
  cpc: number;
  leads: number;
  status: "planned" | "active" | "paused" | "completed";
}

// Dashboard Stats
export interface DashboardStats {
  totalLeads: number;
  qualifiedLeads: number;
  bookedAppointments: number;
  conversionRate: number;
  avgLeadScore: number;
  urgentCases: number;
  cityBreakdown: {
    city: City;
    leads: number;
    bookings: number;
  }[];
  personaBreakdown: {
    persona: Persona;
    count: number;
  }[];
}

export interface ApprovalRequest {
  id: string;
  title: string;
  type: "guide" | "linkedin" | "blog" | "creative" | "campaign";
  details: string;
  budget?: number;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  feedback?: string;
  fullText?: string;
  mediaUrl?: string;
  mediaType?: "image" | "video" | "none";
  driveUrl?: string;
}

