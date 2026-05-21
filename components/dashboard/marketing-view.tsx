'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts'
import { 
  TrendingUp, 
  BarChart3, 
  DollarSign, 
  Users, 
  MessageSquare, 
  Globe, 
  Linkedin, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  AlertCircle, 
  Clock, 
  ArrowUpRight, 
  Share2, 
  Send, 
  Check,
  PlusCircle,
  Megaphone,
  BookOpen,
  Image as ImageIcon
} from 'lucide-react'
import type { MarketingReport, ChannelPerformance, ApprovalRequest } from '@/lib/types'
import { marketingReportSample, channelPerformanceData } from '@/lib/mock-data'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/components/ui/use-toast'

interface MarketingViewProps {
  approvals: ApprovalRequest[]
  onSubmitApproval: (request: {
    title: string
    type: "guide" | "linkedin" | "blog" | "creative" | "campaign"
    details: string
    budget?: number
  }) => void
}

export function MarketingView({ approvals, onSubmitApproval }: MarketingViewProps) {
  const { toast } = useToast()
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const report = marketingReportSample as MarketingReport
  
  // Local state for the approval request form
  const [newTitle, setNewTitle] = useState("")
  const [newType, setNewType] = useState<"guide" | "linkedin" | "blog" | "creative" | "campaign">("linkedin")
  const [newDetails, setNewDetails] = useState("")
  const [newBudget, setNewBudget] = useState("")
  const [sharingAssetId, setSharingAssetId] = useState<string | null>(null)
  const [sharedAssets, setSharedAssets] = useState<string[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newDetails.trim()) {
      toast({
        title: "Champs requis",
        description: "Veuillez remplir le titre et la description de votre demande.",
        variant: "destructive"
      })
      return
    }

    onSubmitApproval({
      title: newTitle,
      type: newType,
      details: newDetails,
      budget: newType === 'campaign' && newBudget ? parseFloat(newBudget) : undefined
    })

    toast({
      title: "Demande envoyée",
      description: "Votre demande d'approbation a été soumise à Dr. Chadia.",
    })

    // Reset form
    setNewTitle("")
    setNewDetails("")
    setNewBudget("")
  }

  // Simulate publication/sharing
  const handlePublish = (id: string, title: string) => {
    setSharingAssetId(id)
    setTimeout(() => {
      setSharingAssetId(null)
      setSharedAssets(prev => [...prev, id])
      toast({
        title: "Publication réussie !",
        description: `"${title}" a été diffusé sur les canaux de communication.`,
      })
    }, 1500)
  }

  const getAssetIcon = (type: ApprovalRequest['type']) => {
    switch (type) {
      case 'guide':
        return <BookOpen className="h-4 w-4 text-emerald-500" />
      case 'campaign':
        return <Megaphone className="h-4 w-4 text-pink-500" />
      case 'linkedin':
        return <Linkedin className="h-4 w-4 text-blue-500" />
      case 'blog':
        return <Globe className="h-4 w-4 text-amber-500" />
      case 'creative':
        return <ImageIcon className="h-4 w-4 text-indigo-500" />
    }
  }

  const getAssetLabel = (type: ApprovalRequest['type']) => {
    switch (type) {
      case 'guide': return 'Guide Scientifique'
      case 'campaign': return 'Campagne Pub'
      case 'linkedin': return 'Post LinkedIn'
      case 'blog': return 'Article Blog Web'
      case 'creative': return 'Visuel RS'
    }
  }

  // Formatting chart data
  const chartData = channelPerformanceData.map(ch => ({
    name: ch.channel,
    'Budget (MAD)': ch.spend,
    'Leads': ch.leads
  }))

  return (
    <div className="space-y-6">
      
      {/* 1. Marketing Performance Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Budget Tracker */}
        <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm">
          <CardContent className="p-4 flex flex-col justify-between h-full space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-semibold">Budget Trimestriel Q2</span>
              <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 rounded">
                <DollarSign className="h-4 w-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800 dark:text-white">
                {report.totalSpend.toLocaleString()} MAD
              </p>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                sur {report.totalBudget.toLocaleString()} MAD alloués
              </p>
            </div>
            <div className="space-y-1">
              <Progress value={(report.totalSpend / report.totalBudget) * 100} className="h-1.5" />
              <div className="flex justify-between text-[9px] text-muted-foreground font-medium">
                <span>{((report.totalSpend / report.totalBudget) * 100).toFixed(0)}% consommé</span>
                <span>{(report.totalBudget - report.totalSpend).toLocaleString()} MAD restants</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lead Score & Conversion */}
        <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm">
          <CardContent className="p-4 flex flex-col justify-between h-full space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-semibold">Leads Totaux Générés</span>
              <div className="p-1.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 rounded">
                <Users className="h-4 w-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800 dark:text-white">
                {report.totalLeads.toLocaleString()}
              </p>
              <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5 mt-0.5">
                <TrendingUp className="h-3 w-3" />
                +12.4% vs mois dernier
              </p>
            </div>
            <p className="text-[9px] text-muted-foreground font-medium">
              Conversion lead-to-consultation moyenne : <strong>48.9%</strong>
            </p>
          </CardContent>
        </Card>

        {/* CPC Average */}
        <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm">
          <CardContent className="p-4 flex flex-col justify-between h-full space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-semibold">Coût Moyen par Clic (CPC)</span>
              <div className="p-1.5 bg-pink-50 dark:bg-pink-950/20 text-pink-600 rounded">
                <BarChart3 className="h-4 w-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800 dark:text-white">
                {report.averageCPC.toFixed(2)} MAD
              </p>
              <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5 mt-0.5">
                <TrendingUp className="h-3 w-3 rotate-180" />
                -8.4% d&apos;économie de coût
              </p>
            </div>
            <p className="text-[9px] text-muted-foreground font-medium">
              Budget optimisé via scores de pertinence élevés.
            </p>
          </CardContent>
        </Card>

        {/* Messaging Acquisition */}
        <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm">
          <CardContent className="p-4 flex flex-col justify-between h-full space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-semibold">Canaux d&apos;Acquisition</span>
              <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 rounded">
                <MessageSquare className="h-4 w-4" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Bot WhatsApp
                </span>
                <span className="font-bold text-slate-800 dark:text-white">{report.whatsappMessages}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  Formulaires Web
                </span>
                <span className="font-bold text-slate-800 dark:text-white">{report.siteLeads}</span>
              </div>
            </div>
            <p className="text-[9px] text-muted-foreground border-t border-border/50 pt-2 font-medium">
              WhatsApp génère <strong>68%</strong> des fiches de renseignement initiales.
            </p>
          </CardContent>
        </Card>

      </div>

      {/* 2. Analytical Channel Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recharts Bar Chart (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm h-full flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-gold" />
                Distribution des Budgets et Acquisition de Leads
              </CardTitle>
              <CardDescription>Comparaison directe du coût engagé face au nombre de prospects qualifiés générés.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-[280px]">
              {isMounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11 }} label={{ value: 'Budget (MAD)', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} label={{ value: 'Leads', angle: 90, position: 'insideRight', style: { fontSize: 10 } }} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar yAxisId="left" dataKey="Budget (MAD)" fill="var(--navy)" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="Leads" fill="var(--gold)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full bg-slate-100 dark:bg-slate-800/50 animate-pulse rounded-lg min-h-[240px]" />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Channel Table / ROI breakdown (5 cols) */}
        <div className="lg:col-span-5">
          <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm h-full flex flex-col justify-between">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                Rentabilité par Canal d&apos;Acquisition
              </CardTitle>
              <CardDescription>Quel canal apporte les prospects les moins chers ? (Coût Par Lead / CPL)</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="divide-y divide-border/50">
                {channelPerformanceData.map((ch, idx) => {
                  const cpl = ch.leads > 0 ? (ch.spend / ch.leads) : 0
                  return (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white capitalize flex items-center gap-1">
                          {ch.channel === "LinkedIn" && <span className="text-blue-600">in</span>}
                          {ch.channel === "Facebook Ads" && <span className="text-blue-500">f</span>}
                          {ch.channel === "Google Ads" && <span className="text-red-500">G</span>}
                          {ch.channel === "WhatsApp Direct" && <span className="text-emerald-500">w</span>}
                          {ch.channel}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {ch.spend > 0 ? `${ch.spend.toLocaleString()} MAD` : "Organique / Sans frais"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-slate-800 dark:text-white">
                          {ch.leads} leads
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          CPL : <strong className={cpl > 35 ? "text-amber-500" : "text-emerald-500"}>{cpl > 0 ? `${cpl.toFixed(1)} MAD` : "0 MAD"}</strong>
                        </p>
                      </div>
                      <div>
                        {ch.channel === "WhatsApp Direct" && <Badge className="text-[8px] bg-emerald-100 text-emerald-800 border-none font-extrabold uppercase">Top ROI</Badge>}
                        {ch.channel === "Google Ads" && <Badge className="text-[8px] bg-blue-100 text-blue-800 border-none font-extrabold uppercase">Vol. Max</Badge>}
                        {ch.channel === "Facebook Ads" && <Badge className="text-[8px] bg-slate-100 text-slate-800 border-none font-medium uppercase">Stable</Badge>}
                        {ch.channel === "LinkedIn" && <Badge className="text-[8px] bg-amber-100 text-amber-800 border-none font-medium uppercase">Premium</Badge>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

      {/* 3. Approval Pipeline Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form to submit new asset (5 cols) */}
        <div className="lg:col-span-5">
          <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm h-full">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <PlusCircle className="h-4.5 w-4.5 text-navy dark:text-gold" />
                Soumettre un Nouvel Asset
              </CardTitle>
              <CardDescription>Envoyez une demande d&apos;approbation directe à Dr. Chadia pour éviter les délais.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Titre du Projet / Asset</label>
                  <Input 
                    value={newTitle} 
                    onChange={e => setNewTitle(e.target.value)} 
                    placeholder="Ex: E-book de gestion du stress ou Budget FB Ads..."
                    className="h-9 text-xs"
                  />
                </div>

                {/* Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Type de Contenu</label>
                    <Select value={newType} onValueChange={(val: any) => setNewType(val)}>
                      <SelectTrigger className="h-9 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="text-xs">
                        <SelectItem value="guide">Guide Scientifique</SelectItem>
                        <SelectItem value="linkedin">Post LinkedIn</SelectItem>
                        <SelectItem value="blog">Article de Blog</SelectItem>
                        <SelectItem value="creative">Visuel Réseau Social</SelectItem>
                        <SelectItem value="campaign">Campagne Pub / Budget</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Budget (Only for Campaigns) */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">
                      Budget Estimé {newType === 'campaign' ? '(MAD) *' : '(Optionnel)'}
                    </label>
                    <Input 
                      value={newBudget} 
                      onChange={e => setNewBudget(e.target.value)} 
                      type="number"
                      placeholder="Ex: 5000"
                      disabled={newType !== 'campaign'}
                      className="h-9 text-xs"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-500 uppercase">Détails, Lien Canva ou Contenu rédigé</label>
                  <Textarea 
                    value={newDetails} 
                    onChange={e => setNewDetails(e.target.value)} 
                    placeholder="Saisissez ici le texte du post, le lien du guide Canva, les audiences cibles, ou le plan d'action..."
                    className="min-h-[100px] text-xs resize-none"
                  />
                </div>

                {/* Submit button */}
                <Button type="submit" className="w-full bg-navy hover:bg-navy-light text-white font-bold text-xs h-9 gap-1.5">
                  <Send className="h-3.5 w-3.5 text-gold" />
                  Soumettre pour validation immédiate
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Submission list / approvals status tracker (7 cols) */}
        <div className="lg:col-span-7">
          <Card className="border-border/50 bg-white dark:bg-slate-900 shadow-sm h-full flex flex-col justify-between">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Clock className="h-4.5 w-4.5 text-gold" />
                  Suivi du Pipeline d&apos;Approbations
                </span>
                <Badge variant="outline" className="text-[9px] font-semibold">
                  {approvals.filter(a => a.status === 'pending').length} En Attente
                </Badge>
              </CardTitle>
              <CardDescription>Statut en temps réel des validations de Dr. Chadia. Les éléments approuvés peuvent être diffusés instantanément.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                {approvals.map((req) => (
                  <div 
                    key={req.id} 
                    className={`p-3 border rounded-lg text-xs space-y-2 transition-all hover:bg-slate-50/50 dark:hover:bg-slate-900/50 ${
                      req.status === 'approved' ? 'border-emerald-200 bg-emerald-50/10 dark:border-emerald-950/20' :
                      req.status === 'rejected' ? 'border-red-200 bg-red-50/10 dark:border-red-950/20' :
                      'border-border bg-white dark:bg-slate-900'
                    }`}
                  >
                    
                    {/* Upper row: type badge, title, status */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1 bg-muted rounded flex items-center justify-center">
                          {getAssetIcon(req.type)}
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-800 dark:text-white text-xs">{req.title}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">
                            {getAssetLabel(req.type)} • Soumis le {req.submittedAt}
                            {req.budget && ` • Budget: ${req.budget.toLocaleString()} MAD`}
                          </p>
                        </div>
                      </div>

                      <div>
                        {req.status === 'approved' && (
                          <Badge className="bg-emerald-100 text-emerald-800 border-none text-[9px] font-extrabold flex items-center gap-1">
                            <Check className="h-3 w-3" />
                            APPROUVÉ
                          </Badge>
                        )}
                        {req.status === 'rejected' && (
                          <Badge className="bg-red-100 text-red-800 border-none text-[9px] font-extrabold flex items-center gap-1">
                            <XCircle className="h-3 w-3" />
                            REFUSÉ
                          </Badge>
                        )}
                        {req.status === 'pending' && (
                          <Badge className="bg-amber-100 text-amber-800 border-none text-[9px] font-extrabold flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            EN ATTENTE
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Details content */}
                    <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed bg-muted/20 p-2 rounded">
                      {req.details}
                    </p>

                    {/* Feedback if any */}
                    {req.feedback && (
                      <div className="p-2 rounded bg-amber-50 dark:bg-amber-950/20 border-l-2 border-amber-500 text-[10px] text-slate-700 dark:text-slate-300 italic flex gap-1.5 items-start">
                        <AlertCircle className="h-3.5 w-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="not-italic text-amber-800 dark:text-amber-400 block font-bold mb-0.5">Commentaire de Dr. Chadia :</strong>
                          {req.feedback}
                        </div>
                      </div>
                    )}

                    {/* Publication actions (Only if approved) */}
                    {req.status === 'approved' && (
                      <div className="pt-2 border-t border-border/50 flex justify-end">
                        {sharedAssets.includes(req.id) ? (
                          <Badge variant="outline" className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-slate-900 border-emerald-300 py-1 px-2.5 flex items-center gap-1">
                            <Check className="h-3.5 w-3.5" />
                            Diffusé avec Succès !
                          </Badge>
                        ) : (
                          <Button 
                            onClick={() => handlePublish(req.id, req.title)} 
                            disabled={sharingAssetId === req.id}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] h-7 px-3 flex items-center gap-1"
                          >
                            <Share2 className="h-3 w-3" />
                            {sharingAssetId === req.id ? "Diffusion..." : "Diffuser sur les canaux"}
                          </Button>
                        )}
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  )
}
