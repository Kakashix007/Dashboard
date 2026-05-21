import type { Patient, Practitioner, TriagedLead, DashboardStats, City, Persona, CityMetrics, PersonaMetrics, FranchiseReadinessChecklist, PaymentRecord, ExpenseRecord, Pack, PackSession } from "./types"

export const aminaIntake = {
  pastTherapy: true,
  pastTherapyDetails: "Consultations pour anxiete et stress professionnel.",
  pastTherapyDate: "2024-05-12",
  pastTherapyDuration: "6 mois",
  pastTherapyResult: "Amelioration temporaire, mais rechute recente.",
  pastHospitalization: false,
  closeRelativeHospitalization: false,
  pastOperations: true,
  pastOperationsDetails: "Appendicectomie en 2018.",
  chronicDisease: false,
  physicalSymptoms: true,
  physicalSymptomsDetails: "Tensions musculaires cervicales, maux de tete de tension.",
  psychotropicDrugs: false,
  addiction: false,
  consentGiven: true,
  consentDate: "2026-03-01",
  birthPlace: "Rabat",
  currentLifeSituation: "Mariee, vit avec son mari et ses deux enfants.",
  hasChildren: true,
  childrenDetails: "Lina (12 ans, fille), Rayane (8 ans, garcon)",
  specialNeedsChild: false,
  hasProfession: true,
  professionName: "Professeure universitaire",
  professionSatisfaction: "Aime son travail mais ressent une surcharge mentale importante.",
  fatherName: "Ahmed Chraibi",
  fatherAge: "72",
  fatherHealth: "Hypertension moderee",
  fatherPersonality: "Calme, travailleur, un peu distant emotionnellement.",
  fatherRelationship: "Bonne relation, respectueuse.",
  motherName: "Fatima Chraibi",
  motherAge: "68",
  motherHealth: "En bonne sante",
  motherPersonality: "Chaleureuse, protectrice, tendance a s'inqueter.",
  motherRelationship: "Relation tres proche, appels quotidiens.",
  hasSiblings: true,
  siblingsDetails: "Un frere aine (42 ans, medecin a Casablanca), une soeur cadette (34 ans, architecte a Rabat).",
  influentialPeople: "Sa grand-mere maternelle qui l'a beaucoup soutenue.",
  childhoodAbuse: false,
  divorceLitigation: false,
  regularSport: true,
  regularSportDetails: "Marche rapide 2 fois par semaine.",
  currentDiet: false,
  lifeGoals: "Retrouver un equilibre de vie sain, mieux gerer son stress et son sommeil.",
  freeTime: "Lecture, jardinage, sorties en famille.",
  biggestFears: "Faire un burn-out professionnel."
}

export const aminaSessions = [
  { id: "s-amina-1", sessionNumber: 1, date: "2026-03-05", center: "kenitra" as City, practitionerName: "Mehdi Bennani", clinicalNotes: "Cartographie initiale qEEG. Amplitude delta elevee dans le lobe frontal. Seance de stabilisation.", symptomSeverity: 8, alphaAmplitude: 4.2, thetaAmplitude: 7.5 },
  { id: "s-amina-2", sessionNumber: 2, date: "2026-03-12", center: "kenitra" as City, practitionerName: "Mehdi Bennani", clinicalNotes: "Entrainement sur le rythme sensorimoteur (SMR). Bonne reactivite.", symptomSeverity: 8, alphaAmplitude: 4.5, thetaAmplitude: 7.2 },
  { id: "s-amina-3", sessionNumber: 3, date: "2026-03-19", center: "kenitra" as City, practitionerName: "Mehdi Bennani", clinicalNotes: "Amelioration legere du calme rapportee.", symptomSeverity: 7, alphaAmplitude: 4.8, thetaAmplitude: 6.8 },
  { id: "s-amina-4", sessionNumber: 4, date: "2026-03-26", center: "kenitra" as City, practitionerName: "Mehdi Bennani", clinicalNotes: "Sommeil commence a se reguler. Lobe frontal plus calme.", symptomSeverity: 6, alphaAmplitude: 5.1, thetaAmplitude: 6.5 },
  { id: "s-amina-5", sessionNumber: 5, date: "2026-04-02", center: "casablanca" as City, practitionerName: "Sara Idrissi", clinicalNotes: "Session effectuee a Casablanca pour convenance personnelle. Dossier synchronise. SMR stable.", symptomSeverity: 5, alphaAmplitude: 5.5, thetaAmplitude: 6.2 },
  { id: "s-amina-6", sessionNumber: 6, date: "2026-04-09", center: "casablanca" as City, practitionerName: "Sara Idrissi", clinicalNotes: "Deuxieme session a Casablanca. Stabilite cognitive confirmee.", symptomSeverity: 4, alphaAmplitude: 5.8, thetaAmplitude: 5.9 },
  { id: "s-amina-7", sessionNumber: 7, date: "2026-04-16", center: "kenitra" as City, practitionerName: "Mehdi Bennani", clinicalNotes: "Retour a Kenitra. Tres bonne relaxation.", symptomSeverity: 3, alphaAmplitude: 6.0, thetaAmplitude: 5.5 }
]

export const patients: Patient[] = [
  {
    id: "p-majd",
    name: "Majd Bengaouer",
    email: "majd.bengaouer@email.com",
    phone: "+212 6 99 88 77 66",
    age: "child",
    persona: "adhd-learning",
    city: "casablanca",
    treatmentPhase: "active-program",
    aiSummary: "Jeune patient de 9 ans presentant des signes d'inattention scolaire. Pack de 20 seances en cours de realisation, avec d'excellents retours du praticien et des parents.",
    whatsappHistory: [
      { id: "w-majd-1", content: "Bonjour, nous aimerions faire le point sur le pack de 20 seances de Majd.", sender: "patient", timestamp: "2026-05-18T10:00:00Z", language: "fr" }
    ],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-02-18" },
    leadScore: 95,
    createdAt: "2026-02-18T10:00:00Z",
    lastContact: "2026-05-21T10:00:00Z",
    potentialValue: "high",
    realizedValue: 35,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "high",
    patientGoal: "Ameliorer l'attention et le focus en classe",
    fears: ["Echec scolaire", "Perte de motivation"],
    emotionalTimeline: [
      { date: "2026-02-25", event: "Premiere seance", emotionalState: "positive", notes: "Tres cooperatif" }
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca"],
    selectedPack: "pack-20",
    packSessionsTotal: 20,
    packSessionsCompleted: 7,
    sessionsList: [
      { number: 1, date: "2026-02-25 à 14:00:00", status: "completed" },
      { number: 2, date: "2026-03-04 à 12:30:00", status: "completed" },
      { number: 3, date: "2026-03-18 à 11:00:00", status: "completed" },
      { number: 4, date: "2026-03-25 à 10:30:00", status: "completed" },
      { number: 5, date: "2026-04-10 à 12:30:00", status: "completed" },
      { number: 6, date: "2026-04-17 à 11:00:00", status: "completed" },
      { number: 7, date: "2026-04-29 à 11:30:00", status: "completed" },
      { number: 8, date: "2026-05-08 à 12:00:00", status: "ongoing" },
      { number: 9, date: "2026-05-21 à 11:30:00", status: "scheduled" },
      { number: 10, date: "", status: "no-appointment" },
      { number: 11, date: "", status: "no-appointment" },
      { number: 12, date: "", status: "no-appointment" },
      { number: 13, date: "", status: "no-appointment" },
      { number: 14, date: "", status: "no-appointment" },
      { number: 15, date: "", status: "no-appointment" },
      { number: 16, date: "", status: "no-appointment" },
      { number: 17, date: "", status: "no-appointment" },
      { number: 18, date: "", status: "no-appointment" },
      { number: 19, date: "", status: "no-appointment" },
      { number: 20, date: "", status: "no-appointment" }
    ],
    sessionHistory: []
  },
  {
    id: "p1",
    name: "Fatima El Amrani",
    email: "fatima.elamrani@email.com",
    phone: "+212 6 12 34 56 78",
    age: "adult",
    persona: "stress-sleep",
    city: "casablanca",
    treatmentPhase: "new-lead",
    aiSummary: "Cadre dirigeante, 42 ans. Signale insomnie chronique et anxiete liee au travail. Interesse par la cartographie qEEG. Preference pour les seances du soir.",
    whatsappHistory: [
      { id: "w1", content: "Bonjour, je voudrais avoir des informations sur vos traitements pour le stress.", sender: "patient", timestamp: "2026-04-17T10:30:00Z", language: "fr" },
      { id: "w2", content: "Marhaba! Bienvenue a l'International Neurofeedback Center. Nous sommes la pour vous accompagner. Pourriez-vous me dire si c'est pour vous ou pour un proche?", sender: "ai", timestamp: "2026-04-17T10:30:15Z", language: "fr" },
      { id: "w3", content: "C'est pour moi. J'ai beaucoup de mal a dormir depuis quelques mois.", sender: "patient", timestamp: "2026-04-17T10:31:00Z", language: "fr" },
    ],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-04-17" },
    leadScore: 85,
    createdAt: "2026-04-17T10:30:00Z",
    lastContact: "2026-04-17T10:35:00Z",
    potentialValue: "high",
    realizedValue: 0,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "medium",
    patientGoal: "Retrouver un sommeil reparateur et reduire le stress au travail",
    fears: ["Dependance aux medicaments", "Echec du traitement"],
    emotionalTimeline: [
      { date: "2026-04-17", event: "Premier contact - Tres motivee", emotionalState: "positive", notes: "Cadre engagee, budget pour investissement sante" },
      { date: "2026-04-10", event: "Crise de stress majeure", emotionalState: "crisis", notes: "Raison du contact - Situation professionnelle difficile" },
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca", "marrakech", "kenitra", "tanger"],
    sessionHistory: []
  },
  {
    id: "p2",
    name: "Youssef Benali",
    email: "y.benali@enterprise.ma",
    phone: "+212 6 98 76 54 32",
    age: "child",
    persona: "adhd-learning",
    city: "marrakech",
    treatmentPhase: "discovery-consult",
    aiSummary: "Pere d'un garcon de 8 ans. Inquiet concernant le TDAH de son fils. Enseignant signale difficultes de concentration. Tres anxieux mais pret a s'engager dans un programme complet.",
    whatsappHistory: [
      { id: "w4", content: "Salam, mon fils a des problemes de concentration a l'ecole.", sender: "patient", timestamp: "2026-04-16T14:20:00Z", language: "fr" },
      { id: "w5", content: "Marhaba! Je comprends votre inquietude. Quel age a votre fils?", sender: "ai", timestamp: "2026-04-16T14:20:10Z", language: "fr" },
      { id: "w6", content: "Il a 8 ans. Son maitre dit qu'il n'arrive pas a rester concentre.", sender: "patient", timestamp: "2026-04-16T14:21:00Z", language: "fr" },
    ],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-04-16" },
    leadScore: 92,
    createdAt: "2026-04-16T14:20:00Z",
    lastContact: "2026-04-17T09:00:00Z",
    assignedPractitioner: "dr-chadia",
    nextAppointment: "2026-04-19T15:00:00Z",
    urgentFlag: true,
    emotionalDistressDetected: true,
    potentialValue: "premium",
    realizedValue: 0,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "high",
    patientGoal: "Aider son fils a reussir scolairement et developper sa confiance en lui",
    fears: ["Diagnostic de TDAH definitif", "Echec scolaire persistant", "Medicaments pour enfants"],
    emotionalTimeline: [
      { date: "2026-04-16", event: "Contact urgent du pere anxieux", emotionalState: "negative", notes: "Stress parental tres eleve, demande de aide immediate" },
      { date: "2026-04-19", event: "Consultation planifiee", emotionalState: "neutral", notes: "Espoir de solution pour son fils" },
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca", "marrakech", "kenitra", "tanger"],
    sessionHistory: []
  },
  {
    id: "p3",
    name: "Karim Tazi",
    email: "karim.tazi@ceo.ma",
    phone: "+212 6 55 44 33 22",
    age: "adult",
    persona: "executive-performance",
    city: "casablanca",
    treatmentPhase: "session-1",
    aiSummary: "PDG d'une startup tech. Recherche optimisation cognitive et peak performance. Budget eleve, demande une approche VIP personnalisee.",
    whatsappHistory: [
      { id: "w7", content: "Je cherche a optimiser mes performances cognitives. Qu'est-ce que vous proposez?", sender: "patient", timestamp: "2026-04-15T08:00:00Z", language: "fr" },
    ],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-04-15" },
    leadScore: 98,
    createdAt: "2026-04-15T08:00:00Z",
    lastContact: "2026-04-17T11:00:00Z",
    assignedPractitioner: "dr-hassan",
    nextAppointment: "2026-04-18T10:00:00Z",
    potentialValue: "premium",
    realizedValue: 15,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "medium",
    patientGoal: "Atteindre le peak performance et augmenter sa productivite de 30%",
    fears: ["Revelations sur son etat cognitif", "Temps investi sans resultat"],
    emotionalTimeline: [
      { date: "2026-04-15", event: "Contact proactif - Interet pour biohacking", emotionalState: "positive", notes: "PDG ambitieux, willing to invest" },
      { date: "2026-04-18", event: "Premiere seance qEEG", emotionalState: "positive", notes: "Curieux et engage" },
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca", "marrakech", "kenitra", "tanger"],
    sessionHistory: [
      { id: "s-karim-1", sessionNumber: 1, date: "2026-04-18", center: "casablanca" as City, practitionerName: "Dr. Hassan Alaoui", clinicalNotes: "Première cartographie qEEG. Profil optimal, amplitude alpha stable. Focus sur les fonctions exécutives du cortex préfrontal.", symptomSeverity: 4, alphaAmplitude: 6.2, thetaAmplitude: 5.1 }
    ]
  },
  {
    id: "p4",
    name: "Amina Chraibi",
    email: "amina.c@gmail.com",
    phone: "+212 6 77 88 99 00",
    age: "adult",
    persona: "stress-sleep",
    city: "kenitra",
    treatmentPhase: "active-program",
    aiSummary: "Professeure universitaire, 38 ans. Programme de 20 seances en cours. Amelioration notable du sommeil apres 8 seances. Tres satisfaite.",
    whatsappHistory: [],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-03-01" },
    leadScore: 75,
    createdAt: "2026-03-01T10:00:00Z",
    lastContact: "2026-04-16T16:00:00Z",
    assignedPractitioner: "tech-sara",
    potentialValue: "high",
    realizedValue: 65,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "high",
    patientGoal: "Recuperer un sommeil de qualite et garder les resultats apres le programme",
    fears: ["Rechute apres la fin du programme"],
    emotionalTimeline: [
      { date: "2026-03-01", event: "Demarrage du programme", emotionalState: "neutral", notes: "Stress du debut" },
      { date: "2026-04-01", event: "Amelioration visible du sommeil", emotionalState: "positive", notes: "Apres 8 seances, dormit 6h sans reveille" },
      { date: "2026-04-16", event: "Programme progresse bien", emotionalState: "positive", notes: "Tres satisfaite, demande suivi long terme" },
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca", "marrakech", "kenitra", "tanger"],
    intakeData: aminaIntake,
    sessionHistory: aminaSessions
  },
  {
    id: "p5",
    name: "Omar Fassi",
    email: "o.fassi@finance.ma",
    phone: "+212 6 11 22 33 44",
    age: "adult",
    persona: "executive-performance",
    city: "tanger",
    treatmentPhase: "completed",
    aiSummary: "Directeur financier. Programme termine avec succes. 5 etoiles sur Google Reviews. Candidat ideal pour programme de suivi.",
    whatsappHistory: [],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-01-15" },
    leadScore: 60,
    createdAt: "2026-01-15T10:00:00Z",
    lastContact: "2026-04-10T10:00:00Z",
    potentialValue: "premium",
    realizedValue: 100,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "high",
    patientGoal: "Maintenir les gains et continuer l'optimisation cognitive",
    fears: [],
    emotionalTimeline: [
      { date: "2026-01-15", event: "Debut du programme", emotionalState: "positive", notes: "Tres motive" },
      { date: "2026-04-10", event: "Programme termine avec succes", emotionalState: "positive", notes: "5 etoiles reviews, recommande a ses collegues" },
    ],
    dossierSynced: true,
    authorizedCenters: ["tanger", "casablanca"],
    sessionHistory: [
      { id: "s-omar-1", sessionNumber: 1, date: "2026-01-20", center: "tanger" as City, practitionerName: "Yasmine Fassi", clinicalNotes: "Cartographie initiale. Surcharge cognitive.", symptomSeverity: 7, alphaAmplitude: 5.0, thetaAmplitude: 6.8 },
      { id: "s-omar-2", sessionNumber: 10, date: "2026-03-02", center: "casablanca" as City, practitionerName: "Sara Idrissi", clinicalNotes: "Session de mi-parcours faite à Casa lors d'un voyage pro. Amélioration générale.", symptomSeverity: 4, alphaAmplitude: 5.8, thetaAmplitude: 5.5 },
      { id: "s-omar-20", sessionNumber: 20, date: "2026-04-10", center: "tanger" as City, practitionerName: "Yasmine Fassi", clinicalNotes: "Session finale. Cognition optimisée, sommeil stable. Rétroaction finale positive.", symptomSeverity: 1, alphaAmplitude: 6.5, thetaAmplitude: 4.8 }
    ]
  },
  {
    id: "p6",
    name: "Leila Mansouri",
    email: "leila.m@parent.ma",
    phone: "+212 6 44 55 66 77",
    age: "child",
    persona: "adhd-learning",
    city: "marrakech",
    treatmentPhase: "new-lead",
    aiSummary: "Mere inquiete pour sa fille de 10 ans. Difficultes scolaires et hyperactivite. Demande urgente - stress parental eleve detecte.",
    whatsappHistory: [
      { id: "w8", content: "Svp aidez-moi, ma fille n'arrive plus a suivre a l'ecole!", sender: "patient", timestamp: "2026-04-17T16:45:00Z", language: "fr" },
    ],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-04-17" },
    leadScore: 88,
    createdAt: "2026-04-17T16:45:00Z",
    lastContact: "2026-04-17T16:50:00Z",
    urgentFlag: true,
    emotionalDistressDetected: true,
    potentialValue: "high",
    realizedValue: 0,
    potentialAmbassador: false,
    motivationLevel: "high",
    familySupport: "high",
    patientGoal: "Aider sa fille a reussir scolairement et etre heureuse",
    fears: ["TDAH severe", "Redoublement scolaire", "Isolation sociale de sa fille"],
    emotionalTimeline: [
      { date: "2026-04-17", event: "Contact urgent en detresse", emotionalState: "crisis", notes: "Mere au bord de la crise - demande aide immediate" },
      { date: "2026-04-10", event: "Symptomes d'hyperactivite aggravation", emotionalState: "negative", notes: "Maitre a suggere diagnostic TDAH" },
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca", "marrakech", "kenitra", "tanger"],
    sessionHistory: []
  },
  {
    id: "p7",
    name: "Yassine Mansouri",
    email: "m.mansouri@premium.ma",
    phone: "+212 6 77 11 22 33",
    age: "child",
    persona: "parent-exigeant",
    city: "casablanca",
    treatmentPhase: "brain-boost",
    aiSummary: "Fils de 16 ans préparant le bac international. Objectif de performance cognitive et gestion du stress des examens (Programme Brain Boost™). Budget premium.",
    whatsappHistory: [
      { id: "w9", content: "Bonjour, je cherche un accompagnement de pointe pour aider mon fils à préparer son bac international et optimiser sa concentration.", sender: "patient", timestamp: "2026-04-18T09:00:00Z", language: "fr" },
    ],
    cndpConsent: { dataProcessing: true, healthDataCollection: true, automatedCommunication: true, consentDate: "2026-04-18" },
    leadScore: 95,
    createdAt: "2026-04-18T09:00:00Z",
    lastContact: "2026-04-18T09:15:00Z",
    potentialValue: "premium",
    realizedValue: 12000,
    potentialAmbassador: true,
    motivationLevel: "high",
    familySupport: "high",
    patientGoal: "Excellence aux examens et régulation émotionnelle sous pression",
    fears: ["Stress paralysant lors des épreuves", "Perte de moyens face aux examens"],
    emotionalTimeline: [
      { date: "2026-04-18", event: "Adhésion directe au programme Brain Boost™", emotionalState: "positive", notes: "Parent très engagé financièrement et scolairement" }
    ],
    dossierSynced: true,
    authorizedCenters: ["casablanca", "marrakech", "kenitra", "tanger"],
    sessionHistory: []
  },
]

export const practitioners: Practitioner[] = [
  {
    id: "dr-chadia",
    name: "Dr. Chadia Bennis",
    role: "clinical-psychologist",
    city: "marrakech",
    capacityUtilization: 92,
    specializations: ["adhd-learning", "stress-sleep"],
    weeklySlots: {
      "2026-04-18": [
        { id: "s1", startTime: "09:00", endTime: "10:00", isBooked: true, patientId: "p3", patientName: "Karim Tazi", appointmentType: "qeeg-mapping" },
        { id: "s2", startTime: "10:00", endTime: "11:00", isBooked: true, patientName: "Ahmed K.", appointmentType: "therapy-session" },
        { id: "s3", startTime: "11:00", endTime: "12:00", isBooked: true, patientName: "Sara M.", appointmentType: "therapy-session" },
        { id: "s4", startTime: "14:00", endTime: "15:00", isBooked: false },
        { id: "s5", startTime: "15:00", endTime: "16:00", isBooked: true, patientId: "p2", patientName: "Youssef Benali", appointmentType: "new-assessment" },
        { id: "s6", startTime: "16:00", endTime: "17:00", isBooked: true, patientName: "Nadia R.", appointmentType: "consultation" },
      ],
      "2026-04-19": [
        { id: "s7", startTime: "09:00", endTime: "10:00", isBooked: false },
        { id: "s8", startTime: "10:00", endTime: "11:00", isBooked: true, patientName: "Mohamed B.", appointmentType: "therapy-session" },
        { id: "s9", startTime: "11:00", endTime: "12:00", isBooked: false },
        { id: "s10", startTime: "14:00", endTime: "15:00", isBooked: true, patientName: "Fatima Z.", appointmentType: "qeeg-mapping" },
        { id: "s11", startTime: "15:00", endTime: "16:00", isBooked: false },
      ],
    },
  },
  {
    id: "dr-hassan",
    name: "Dr. Hassan Alaoui",
    role: "clinical-psychologist",
    city: "casablanca",
    capacityUtilization: 85,
    specializations: ["executive-performance", "stress-sleep"],
    weeklySlots: {
      "2026-04-18": [
        { id: "s12", startTime: "08:00", endTime: "09:00", isBooked: true, patientName: "Rachid T.", appointmentType: "consultation" },
        { id: "s13", startTime: "09:00", endTime: "10:00", isBooked: false },
        { id: "s14", startTime: "10:00", endTime: "11:00", isBooked: true, patientId: "p3", patientName: "Karim Tazi", appointmentType: "therapy-session" },
        { id: "s15", startTime: "11:00", endTime: "12:00", isBooked: true, patientName: "Laila H.", appointmentType: "therapy-session" },
        { id: "s16", startTime: "14:00", endTime: "15:00", isBooked: false },
        { id: "s17", startTime: "15:00", endTime: "16:00", isBooked: true, patientName: "Yassine M.", appointmentType: "qeeg-mapping" },
      ],
    },
  },
  {
    id: "tech-sara",
    name: "Sara Idrissi",
    role: "neurofeedback-technician",
    city: "casablanca",
    capacityUtilization: 70,
    specializations: ["stress-sleep", "adhd-learning", "executive-performance"],
    weeklySlots: {
      "2026-04-18": [
        { id: "s18", startTime: "09:00", endTime: "10:00", isBooked: true, patientName: "Ali K.", appointmentType: "therapy-session" },
        { id: "s19", startTime: "10:00", endTime: "11:00", isBooked: false },
        { id: "s20", startTime: "11:00", endTime: "12:00", isBooked: false },
        { id: "s21", startTime: "14:00", endTime: "15:00", isBooked: true, patientId: "p4", patientName: "Amina Chraibi", appointmentType: "therapy-session" },
        { id: "s22", startTime: "15:00", endTime: "16:00", isBooked: false },
        { id: "s23", startTime: "16:00", endTime: "17:00", isBooked: false },
      ],
    },
  },
  {
    id: "tech-mehdi",
    name: "Mehdi Bennani",
    role: "neurofeedback-technician",
    city: "kenitra",
    capacityUtilization: 65,
    specializations: ["stress-sleep", "adhd-learning"],
    weeklySlots: {
      "2026-04-18": [
        { id: "s24", startTime: "09:00", endTime: "10:00", isBooked: true, patientName: "Khadija L.", appointmentType: "therapy-session" },
        { id: "s25", startTime: "10:00", endTime: "11:00", isBooked: false },
        { id: "s26", startTime: "11:00", endTime: "12:00", isBooked: true, patientName: "Hassan R.", appointmentType: "therapy-session" },
        { id: "s27", startTime: "14:00", endTime: "15:00", isBooked: false },
        { id: "s28", startTime: "15:00", endTime: "16:00", isBooked: false },
      ],
    },
  },
  {
    id: "tech-yasmine",
    name: "Yasmine Fassi",
    role: "neurofeedback-technician",
    city: "tanger",
    capacityUtilization: 58,
    specializations: ["executive-performance", "stress-sleep"],
    weeklySlots: {
      "2026-04-18": [
        { id: "s29", startTime: "09:00", endTime: "10:00", isBooked: false },
        { id: "s30", startTime: "10:00", endTime: "11:00", isBooked: true, patientName: "Samir B.", appointmentType: "therapy-session" },
        { id: "s31", startTime: "11:00", endTime: "12:00", isBooked: false },
        { id: "s32", startTime: "14:00", endTime: "15:00", isBooked: false },
        { id: "s33", startTime: "15:00", endTime: "16:00", isBooked: true, patientName: "Zineb A.", appointmentType: "therapy-session" },
      ],
    },
  },
]

export const triagedLeads: TriagedLead[] = [
  {
    id: "t1",
    patientId: "p1",
    patientName: "Fatima El Amrani",
    phone: "+212 6 12 34 56 78",
    city: "casablanca",
    persona: "stress-sleep",
    age: "adult",
    aiSummary: "Cadre stresse avec insomnie chronique. Score eleve, prete a reserver.",
    leadScore: 85,
    urgentHandoff: false,
    emotionalDistressLevel: "medium",
    triageTimestamp: "2026-04-17T10:35:00Z",
    status: "pending",
    recommendedAction: "Contacter dans les 2h pour proposer bilan decouverte",
    whatsappPreview: "Je voudrais avoir des informations sur vos traitements pour le stress...",
  },
  {
    id: "t2",
    patientId: "p6",
    patientName: "Leila Mansouri",
    phone: "+212 6 44 55 66 77",
    city: "marrakech",
    persona: "adhd-learning",
    age: "child",
    aiSummary: "Mere tres anxieuse concernant sa fille de 10 ans. URGENT - Detresse emotionnelle elevee detectee.",
    leadScore: 88,
    urgentHandoff: true,
    emotionalDistressLevel: "high",
    triageTimestamp: "2026-04-17T16:50:00Z",
    status: "pending",
    recommendedAction: "TRANSFERT IMMEDIAT - Appel telephonique requis par un psychologue clinicien",
    whatsappPreview: "Svp aidez-moi, ma fille n'arrive plus a suivre a l'ecole!",
  },
  {
    id: "t3",
    patientId: "p2",
    patientName: "Youssef Benali",
    phone: "+212 6 98 76 54 32",
    city: "marrakech",
    persona: "adhd-learning",
    age: "child",
    aiSummary: "Pere d'un enfant de 8 ans avec TDAH. Consultation deja reservee.",
    leadScore: 92,
    urgentHandoff: false,
    emotionalDistressLevel: "medium",
    triageTimestamp: "2026-04-16T14:25:00Z",
    status: "booked",
    recommendedAction: "RDV confirme - Envoyer rappel 24h avant",
    whatsappPreview: "Mon fils a des problemes de concentration a l'ecole...",
  },
  {
    id: "t4",
    patientId: "new-1",
    patientName: "Rachid Amrani",
    phone: "+212 6 33 22 11 00",
    city: "kenitra",
    persona: "executive-performance",
    age: "adult",
    aiSummary: "Entrepreneur interesse par le biohacking et l'optimisation. Demande le tarif qEEG.",
    leadScore: 78,
    urgentHandoff: false,
    emotionalDistressLevel: "low",
    triageTimestamp: "2026-04-17T12:00:00Z",
    status: "contacted",
    recommendedAction: "Envoyer brochure executive et proposer appel de decouverte",
    whatsappPreview: "Je cherche a ameliorer ma concentration et mes performances...",
  },
]

export const dashboardStats: DashboardStats = {
  totalLeads: 47,
  qualifiedLeads: 38,
  bookedAppointments: 24,
  conversionRate: 12.5,
  avgLeadScore: 82,
  urgentCases: 2,
  cityBreakdown: [
    { city: "casablanca", leads: 18, bookings: 10 },
    { city: "marrakech", leads: 15, bookings: 8 },
    { city: "kenitra", leads: 8, bookings: 4 },
    { city: "tanger", leads: 6, bookings: 2 },
  ],
  personaBreakdown: [
    { persona: "stress-sleep", count: 22 },
    { persona: "adhd-learning", count: 15 },
    { persona: "executive-performance", count: 10 },
    { persona: "parent-exigeant", count: 8 },
    { persona: "senior-actif", count: 5 },
  ],
}

export const cityLabels: Record<City, string> = {
  casablanca: "Casablanca",
  marrakech: "Marrakech",
  kenitra: "Kenitra",
  tanger: "Tanger",
}

export const personaLabels: Record<Persona, string> = {
  "stress-sleep": "Stress / Sommeil",
  "adhd-learning": "TDA/H / Apprentissage",
  "executive-performance": "Performance Executive",
  "parent-exigeant": "Parent Exigeant",
  "senior-actif": "Senior Actif",
  "anxiety-emotional": "Anxiété / Émotions",
}

export const phaseLabels: Record<string, string> = {
  "new-lead": "Nouveau Lead",
  "discovery-consult": "Échange d'Orientation",
  "session-1": "Cartographie qEEG",
  "active-program": "Programme Actif",
  "brain-boost": "Brain Boost™",
  "completed": "Programme Terminé",
}

export const cityMetrics: CityMetrics[] = [
  {
    city: "casablanca" as City,
    totalPatients: 18,
    activePrograms: 12,
    completedPrograms: 4,
    conversionRate: 55.6,
    averageLeadScore: 84,
    premiumPercentage: 45,
    ambassadorCount: 7,
    growthTrendMoM: 12.5,
    franchiseReadiness: "ready" as const,
  },
  {
    city: "marrakech" as City,
    totalPatients: 15,
    activePrograms: 9,
    completedPrograms: 2,
    conversionRate: 53.3,
    averageLeadScore: 82,
    premiumPercentage: 35,
    ambassadorCount: 5,
    growthTrendMoM: 8.3,
    franchiseReadiness: "developing" as const,
  },
  {
    city: "kenitra" as City,
    totalPatients: 8,
    activePrograms: 5,
    completedPrograms: 1,
    conversionRate: 50.0,
    averageLeadScore: 78,
    premiumPercentage: 25,
    ambassadorCount: 2,
    growthTrendMoM: 5.0,
    franchiseReadiness: "emerging" as const,
  },
  {
    city: "tanger" as City,
    totalPatients: 6,
    activePrograms: 3,
    completedPrograms: 1,
    conversionRate: 33.3,
    averageLeadScore: 75,
    premiumPercentage: 20,
    ambassadorCount: 1,
    growthTrendMoM: 2.5,
    franchiseReadiness: "emerging" as const,
  },
]

export const personaMetrics = [
  {
    persona: "stress-sleep" as Persona,
    totalLeads: 22,
    conversionRate: 59.1,
    averageLeadScore: 80,
    averageSessionCount: 18,
    satisfactionLevel: 85,
    commonFears: ["Dependance aux medicaments", "Rechute apres traitement", "Effets secondaires"],
    topMotivations: ["Sommeil reparateur", "Moins de stress", "Mieux travailler"],
  },
  {
    persona: "adhd-learning" as Persona,
    totalLeads: 15,
    conversionRate: 60.0,
    averageLeadScore: 87,
    averageSessionCount: 24,
    satisfactionLevel: 82,
    commonFears: ["Diagnostic definitif", "Echec scolaire", "Stigmatisation"],
    topMotivations: ["Reussite scolaire", "Confiance en soi", "Independance"],
  },
  {
    persona: "executive-performance" as Persona,
    totalLeads: 10,
    conversionRate: 70.0,
    averageLeadScore: 89,
    averageSessionCount: 16,
    satisfactionLevel: 91,
    commonFears: ["Investissement temps non productif", "Donnees confidentielles"],
    topMotivations: ["Peak performance", "Leadership", "Avantage competitif"],
  },
  {
    persona: "parent-exigeant" as Persona,
    totalLeads: 12,
    conversionRate: 75.0,
    averageLeadScore: 93,
    averageSessionCount: 20,
    satisfactionLevel: 94,
    commonFears: ["Stress des examens", "Baisse des notes", "Choix d'orientation post-bac"],
    topMotivations: ["Excellence académique", "Gestion du stress", "Intégration grandes écoles"],
  },
  {
    persona: "senior-actif" as Persona,
    totalLeads: 8,
    conversionRate: 50.0,
    averageLeadScore: 82,
    averageSessionCount: 15,
    satisfactionLevel: 88,
    commonFears: ["Déclin cognitif", "Troubles de mémoire", "Perte de vitalité"],
    topMotivations: ["Préservation autonomie", "Clarté d'esprit", "Qualité du sommeil"],
  },
]

export const franchiseReadinessChecklists = [
  {
    city: "casablanca" as City,
    operationalStability: true,
    practitionerCapacity: true,
    patientSatisfaction: true,
    financialMetrics: true,
    marketPosition: true,
    systemsDocumentation: true,
    readinessScore: 95,
    nextSteps: ["Expansion vers nouvelle clinique", "Recrutement 2eme psychologue"],
  },
  {
    city: "marrakech" as City,
    operationalStability: true,
    practitionerCapacity: true,
    patientSatisfaction: true,
    financialMetrics: false,
    marketPosition: true,
    systemsDocumentation: true,
    readinessScore: 82,
    nextSteps: ["Stabiliser les revenus", "Augmenter le marketing local"],
  },
  {
    city: "kenitra" as City,
    operationalStability: true,
    practitionerCapacity: false,
    patientSatisfaction: true,
    financialMetrics: false,
    marketPosition: false,
    systemsDocumentation: true,
    readinessScore: 58,
    nextSteps: ["Recruter technicien supplementaire", "Campagne marketing", "Stabiliser operations"],
  },
  {
    city: "tanger" as City,
    operationalStability: false,
    practitionerCapacity: false,
    patientSatisfaction: true,
    financialMetrics: false,
    marketPosition: false,
    systemsDocumentation: false,
    readinessScore: 35,
    nextSteps: ["Documentation systemes", "Recruter staff", "Plan financier 3 ans", "Marketing local"],
  },
]

export const mockPayments: PaymentRecord[] = [
  { id: "pay-1", patientId: "p3", patientName: "Karim Tazi", date: "2026-04-18", amount: 1500, center: "casablanca", status: "paid", description: "Facture Bilan Initial qEEG + Consultation" },
  { id: "pay-2", patientId: "p4", patientName: "Amina Chraibi", date: "2026-04-16", amount: 6000, center: "kenitra", status: "paid", description: "Programme Régulation 10 séances Neurofeedback (Tranche 2)" },
  { id: "pay-3", patientId: "p1", patientName: "Fatima El Amrani", date: "2026-04-17", amount: 1200, center: "casablanca", status: "pending", description: "Acompte Cartographie qEEG planifiee" },
  { id: "pay-4", patientId: "p2", patientName: "Youssef Benali", date: "2026-04-19", amount: 1500, center: "marrakech", status: "pending", description: "Bilan Enfant qEEG" },
  { id: "pay-5", patientId: "p5", patientName: "Omar Fassi", date: "2026-04-05", amount: 12000, center: "tanger", status: "paid", description: "Programme Excellence 20 séances Neurofeedback Dynamique" }
]

export const mockExpenses: ExpenseRecord[] = [
  { id: "exp-1", date: "2026-04-01", amount: 4500, center: "casablanca", category: "rent", description: "Loyer mensuel Cabinet Gauthier" },
  { id: "exp-2", date: "2026-04-05", amount: 1200, center: "marrakech", category: "marketing", description: "Campagne Instagram/Facebook locale" },
  { id: "exp-3", date: "2026-04-10", amount: 8000, center: "casablanca", category: "staff", description: "Honoraires Praticiens (Dr. Hassan & Yasmine)" },
  { id: "exp-4", date: "2026-04-12", amount: 2500, center: "kenitra", category: "equipment", description: "Electrodes et gel conducteur de rechange qEEG" },
  { id: "exp-5", date: "2026-04-15", amount: 950, center: "tanger", category: "other", description: "Abonnement Internet fibre et charges cabinet" }
]

// Marketing mock data
export const initialMarketingAssets = [
  {
    id: "asset-1",
    name: "LinkedIn Post – Stress Management Tips",
    type: "copy",
    url: "https://example.com/assets/linkedin-post-1",
    createdAt: "2026-04-01",
    campaignId: "camp-1",
  },
  {
    id: "asset-2",
    name: "Facebook Carousel – Neurofeedback Benefits",
    type: "image",
    url: "https://example.com/assets/fb-carousel-1",
    createdAt: "2026-04-05",
    campaignId: "camp-2",
  },
];

export const channelPerformanceData = [
  { channel: "Facebook Ads", spend: 12000, clicks: 3500, impressions: 50000, cpc: 3.43, leads: 420, conversionRate: 12 },
  { channel: "Google Ads", spend: 15000, clicks: 4200, impressions: 60000, cpc: 3.57, leads: 540, conversionRate: 13 },
  { channel: "LinkedIn", spend: 8000, clicks: 1800, impressions: 20000, cpc: 4.44, leads: 210, conversionRate: 11 },
  { channel: "WhatsApp Direct", spend: 0, clicks: 0, impressions: 0, cpc: 0, leads: 150, conversionRate: 0 },
];

export const marketingReportSample = {
  period: "2024 Q4",
  totalBudget: 50000,
  totalSpend: 35000,
  totalLeads: 1320,
  totalClicks: 9500,
  totalImpressions: 130000,
  averageCPC: 3.68,
  channelPerformance: channelPerformanceData,
  whatsappMessages: 180,
  siteLeads: 560,
  topChannel: "Google Ads",
};

export const initialApprovalRequests = [
  {
    id: "app-1",
    title: "Guide Pratique : Neurofeedback et TDAH chez l'Enfant",
    type: "guide" as const,
    details: "E-book PDF de 15 pages destiné aux parents. Rédigé avec la validation scientifique du staff clinique. Format Canva prêt à exporter.",
    status: "pending" as const,
    submittedAt: "2026-05-18",
    driveUrl: "https://drive.google.com/drive/folders/1tdah_guide_mock_folder",
    mediaType: "none" as const,
    fullText: `📖 GUIDE PRATIQUE : NEUROFEEDBACK & TDAH CHEZ L'ENFANT
SOMMAIRE :
1. Introduction : Comprendre le TDAH sous l'angle neurologique.
2. Les limites des traitements classiques et l'alternative non-médicamenteuse.
3. Qu'est-ce que le Neurofeedback ? Entraîner son cerveau comme un muscle.
4. Le rôle du qEEG (Electroencéphalogramme Quantitatif) dans le ciblage des zones.
5. À quoi ressemble une séance type chez INFC ?
6. Témoignages de parents et résultats cliniques mesurés.

EXTRAIT D'INTRODUCTION :
Le trouble du déficit de l'attention avec ou sans hyperactivité (TDAH) est l'un des troubles neurodéveloppementaux les plus fréquents chez l'enfant. Trop souvent, la réponse médicale se résume à une prescription médicamenteuse. Pourtant, la plasticité cérébrale offre une alternative naturelle et durable : le Neurofeedback. En apprenant à réguler ses propres ondes cérébrales (notamment le ratio thêta/bêta), votre enfant peut améliorer sa concentration de manière pérenne et sans effets secondaires...`
  },
  {
    id: "app-2",
    title: "Campagne Facebook & Instagram - Offre Bilan Initial Casablanca",
    type: "campaign" as const,
    details: "Campagne de conversion ciblant les parents 30-55 ans à Casablanca (Gauthier/Anfa). Budget global estimé : 5 000 MAD.",
    budget: 5000,
    status: "pending" as const,
    submittedAt: "2026-05-19",
    driveUrl: "https://drive.google.com/drive/folders/1casablanca_qeeg_campaign_folder",
    mediaUrl: "/qeeg_campaign.png",
    mediaType: "image" as const,
    fullText: `📣 CAMPAGNE PUBLICITAIRE : BILAN qEEG INITIAL CASABLANCA

TEXTE DE L'ANNONCE (COPYWRITING) :
🧠 Votre enfant a du mal à se concentrer en classe ? Il est agité ou souffre de troubles du sommeil ?
Ne devinez plus ce qui se passe dans son cerveau, cartographiez-le !

Le Centre International de Neurofeedback à Casablanca vous propose un bilan qEEG complet :
✅ Cartographie cérébrale haute précision (20 canaux).
✅ Analyse par notre équipe de psychologues et cliniciens.
✅ Identification des anomalies de rythme cérébral (ondes lentes excessives).
✅ Protocole d'entraînement personnalisé sur-mesure.

👉 Réservez votre consultation initiale dès aujourd'hui et offrez à votre enfant les clés de sa réussite scolaire et de son apaisement émotionnel.

[Bouton : Réserver ma consultation]`
  },
  {
    id: "app-3",
    title: "Article de Blog - Pourquoi le qEEG est essentiel avant de commencer le Neurofeedback",
    type: "blog" as const,
    details: "Article rédigé de 1200 mots optimisé pour le référencement (SEO). Contient des explications sur la cartographie cérébrale.",
    status: "approved" as const,
    submittedAt: "2026-05-15",
    feedback: "Très bon article, bien vulgarisé pour le grand public. Approuvé.",
    driveUrl: "https://drive.google.com/drive/folders/1qeeg_blog_post_folder",
    mediaType: "none" as const,
    fullText: `🌐 ARTICLE DE BLOG : POURQUOI LE qEEG EST ESSENTIEL AVANT LE NEUROFEEDBACK
Rédacteur : Equipe Acquisition
Mots-clés : qEEG Casablanca, Neurofeedback Maroc, cartographie cérébrale, ondes cérébrales

Le Neurofeedback connaît un essor retentissant à travers le monde pour le traitement de l'anxiété, du TDAH et de l'insomnie. Cependant, entamer un protocole d'entraînement cérébral sans faire de qEEG (Électroencéphalographie Quantitative) préalable reviendrait à conduire les yeux fermés.

Pourquoi le qEEG est-il indispensable ?
Chaque cerveau est unique, comme une empreinte digitale. Deux personnes souffrant d'anxiété peuvent présenter des profils neurologiques diamétralement opposés. L'une peut souffrir d'un excès d'ondes bêta rapides dans les lobes frontaux, tandis que l'autre peut présenter un déficit d'ondes alpha régulatrices à l'arrière du crâne. 

Le qEEG permet de :
1. Mesurer l'activité électrique cérébrale en microvolts sur 19 à 20 points stratégiques du cortex.
2. Comparer ces mesures à une base de données normative pour détecter les anomalies statistiques.
3. Modéliser en 3D la cohérence et la connectivité neuronale.

Grâce à cette cartographie initiale, nos cliniciens ciblent précisément les zones à entraîner, garantissant une efficacité optimale dès la première séance.`
  },
  {
    id: "app-4",
    title: "Post LinkedIn - Retour d'expérience Executive Performance",
    type: "linkedin" as const,
    details: "Texte et visuel illustrant l'amélioration de 40% des scores d'attention chez les cadres dirigeants accompagnés.",
    status: "pending" as const,
    submittedAt: "2026-05-20",
    driveUrl: "https://drive.google.com/drive/folders/1executive_performance_linkedin",
    mediaUrl: "/linkedin_post.png",
    mediaType: "image" as const,
    fullText: `💼 POST LINKEDIN : EXECUTIVE BRAIN PERFORMANCE +40%

COPYWRITING DU POST :
La clarté mentale et la prise de décision rapide sont les ressources les plus précieuses d'un dirigeant. Pourtant, avec la surcharge d'informations constante, la fatigue décisionnelle et le stress chronique altèrent nos fonctions cognitives.

Au cours des 6 derniers mois, nous avons accompagné 15 cadres dirigeants et directeurs généraux au sein de notre centre de Casablanca. Après un protocole personnalisé de 20 séances de Neurofeedback guidé par qEEG, les résultats parlent d'eux-mêmes :

📈 +40% d'amélioration mesurée sur les scores d'attention soutenue et de focus.
📉 -35% de réduction des biomarqueurs de stress psychologique.
💤 87% des participants rapportent une qualité de sommeil grandement améliorée.

Le Neurofeedback n'est pas seulement thérapeutique : c'est un outil d'optimisation de haut niveau utilisé par les athlètes de la NFL, les pilotes de chasse et désormais les leaders d'entreprise au Maroc.

Prêt à libérer votre plein potentiel cognitif ? Discutons-en en message privé.
#Neurofeedback #ExecutivePerformance #Productivity #Leadership #Casablanca`
  },
  {
    id: "app-5",
    title: "Vidéo Réel / TikTok - Le qEEG expliqué en 60 secondes",
    type: "creative" as const,
    details: "Vidéo courte explicative au format vertical. Dr. Chadia présente le casque qEEG et explique les tracés. Voix off professionnelle en arabe marocain et sous-titres en français.",
    status: "rejected" as const,
    submittedAt: "2026-05-14",
    feedback: "Le rythme de la voix off est un peu trop rapide sur les 15 premières secondes. Merci de ralentir et de ré-enregistrer cette partie.",
    driveUrl: "https://drive.google.com/drive/folders/1video_reels_qeeg_60s",
    mediaUrl: "/reels_video.png",
    mediaType: "video" as const,
    fullText: `🎬 VIDEO REELS / TIKTOK : LE qEEG EN 60 SECONDES

SCRIPT DÉTAILLÉ (AUDIO & VISUEL) :

[0:00 - 0:10] Visuel : Plan serré sur le casque qEEG et ses électrodes dorées en cours de pose. 
Audio (Voix Off) : "Qu'est-ce que la cartographie cérébrale qEEG et pourquoi en avez-vous besoin avant de faire du Neurofeedback ?"

[0:10 - 0:25] Visuel : Dr. Chadia montre l'écran d'ordinateur où les ondes cérébrales défilent en temps réel, puis montre une carte de lobes colorés en rouge et bleu.
Audio (Voix Off) : "C'est simple. Le qEEG est comme un scanner météo de votre cerveau. Il mesure vos ondes cérébrales à la microseconde près pour détecter où se logent le stress, le manque d'attention ou la fatigue."

[0:25 - 0:45] Visuel : Gros plan sur un patient souriant pendant la pose du bonnet, puis plan large du bureau de consultation moderne et épuré.
Audio (Voix Off) : "Totalement indolore et sans effets secondaires, cet examen de 20 minutes permet de créer votre programme d'entraînement cérébral sur-mesure."

[0:45 - 1:00] Visuel : Apparition du logo INFC et de l'adresse des centres de Casablanca, Marrakech et Tanger.
Audio (Voix Off) : "Envie d'optimiser votre concentration ? Prenez rendez-vous dans l'un de nos centres !"

[SOUS-TITRES INTEGRÉS] : Français (couleur blanc et jaune pour les mots clés).`
  }
];

export const mockPacks: Pack[] = [
  { id: "consult-session", name: "CONSULTATION + Seance", price: 0, sessionsCount: 1, durationMinutes: 33 },
  { id: "pack-10", name: "PACK 10", price: 5000, sessionsCount: 10, durationMinutes: 40 },
  { id: "pack-20", name: "PACK 20", price: 8000, sessionsCount: 20, durationMinutes: 40 },
  { id: "pack-brain-boost", name: "PACK BRAIN BOOST", price: 3800, sessionsCount: 8, durationMinutes: 60 },
  { id: "pack-offert", name: "Pack d'orientation (inclus)", price: 0, sessionsCount: 10, durationMinutes: 40 },
  { id: "pack-promo-10", name: "PACK PROMOTION 10", price: 0, sessionsCount: 10, durationMinutes: 40 },
  { id: "pack-promo-20", name: "PACK PROMOTION 20", price: 0, sessionsCount: 20, durationMinutes: 40 },
  { id: "pack-summer-20", name: "PACK SUMMER RESET 20sc", price: 5600, sessionsCount: 20, durationMinutes: 40, discountLabel: "-30%" },
  { id: "pack-summer-10", name: "PACK SUMMER RESET 10sc", price: 4000, sessionsCount: 10, durationMinutes: 40, discountLabel: "-20%" },
  { id: "control-session", name: "SEANCE DE CONTRÔLE", price: 0, sessionsCount: 1, durationMinutes: 33 },
  { id: "extra-session-20", name: "Seance en plus du pack de 20", price: 400, sessionsCount: 1, durationMinutes: 40 },
  { id: "session-offerte", name: "Séance d'orientation (incluse)", price: 0, sessionsCount: 1, durationMinutes: 60 }
];


