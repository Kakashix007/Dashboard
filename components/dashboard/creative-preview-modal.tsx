'use client'

import { useState } from 'react'
import { X, Play, Pause, ExternalLink, Check, XCircle, Clock } from 'lucide-react'
import type { ApprovalRequest } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

interface CreativePreviewModalProps {
  isOpen: boolean
  onClose: () => void
  req: ApprovalRequest | null
  onApprove?: (feedback?: string) => void
  onReject?: (feedback: string) => void
}

export function CreativePreviewModal({
  isOpen,
  onClose,
  req,
  onApprove,
  onReject
}: CreativePreviewModalProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [showRejectForm, setShowRejectForm] = useState(false)

  if (!isOpen || !req) return null

  const getAssetLabel = (type: ApprovalRequest['type']) => {
    switch (type) {
      case 'guide': return '📚 Guide Scientifique'
      case 'campaign': return '📣 Campagne Pub'
      case 'linkedin': return '💼 Post LinkedIn'
      case 'blog': return '🌐 Article Blog'
      case 'creative': return '🎨 Visuel Réseaux Sociaux'
    }
  }

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!feedback.trim()) return
    onReject?.(feedback)
    setShowRejectForm(false)
    setFeedback("")
    onClose()
  }

  const handleApproveSubmit = () => {
    onApprove?.(feedback || undefined)
    setFeedback("")
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-white dark:bg-slate-900 border border-border shadow-2xl rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white border border-border transition-all"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Side: Creative Visual (Image/Video) */}
        <div className="w-full md:w-1/2 bg-slate-950 flex items-center justify-center p-6 border-r border-border min-h-[300px] md:min-h-0 relative overflow-hidden">
          {req.mediaType === 'image' && req.mediaUrl ? (
            <div className="relative group max-w-full max-h-[450px]">
              <img 
                src={req.mediaUrl} 
                alt={req.title} 
                className="rounded-lg object-contain shadow-2xl max-w-full max-h-[400px] border border-white/10"
              />
              <div className="absolute inset-0 bg-black/10 rounded-lg group-hover:bg-black/0 transition-all" />
            </div>
          ) : req.mediaType === 'video' && req.mediaUrl ? (
            <div 
              onClick={() => setIsPlaying(!isPlaying)}
              className="relative w-full max-w-[280px] aspect-[9/16] rounded-xl overflow-hidden shadow-2xl border border-white/10 cursor-pointer group bg-black"
            >
              {/* Media poster */}
              <img 
                src={req.mediaUrl} 
                alt={req.title} 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-80' : 'opacity-90'}`}
              />

              {/* Simulated Video Player overlay */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/80 via-black/20 to-black/40">
                <div className="flex justify-between items-start">
                  <Badge className="bg-black/50 text-[9px] text-white border-none py-0.5">
                    {isPlaying ? "⏺ En cours" : "⏸ Suspendu"}
                  </Badge>
                  <span className="text-[9px] text-white/80 font-mono">1080x1920 HD</span>
                </div>

                {/* Big central Play Button */}
                <div className="flex items-center justify-center self-center w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 shadow-lg text-white group-hover:scale-110 transition-all">
                  {isPlaying ? (
                    <Pause className="h-6 w-6 fill-white text-white" />
                  ) : (
                    <Play className="h-6 w-6 fill-white text-white translate-x-0.5" />
                  )}
                </div>

                {/* Video controls */}
                <div className="space-y-1 w-full text-white text-[10px]">
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gold transition-all duration-1000" 
                      style={{ width: isPlaying ? '65%' : '20%' }}
                    />
                  </div>
                  <div className="flex justify-between font-mono text-[9px] text-white/90">
                    <span>{isPlaying ? "0:39" : "0:12"}</span>
                    <span>0:60</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Document/Text fallbacks */
            <div className="text-center p-8 space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
                <span>📄</span>
              </div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Aucun fichier média requis</p>
              <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto">
                Ce contenu est exclusivement textuel ou structuré au format document.
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Approval Information & Feedback Actions */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-none">
          
          <div className="space-y-4">
            
            {/* Header info */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-[10px] font-bold bg-slate-50 dark:bg-slate-800">
                  {getAssetLabel(req.type)}
                </Badge>
                {req.budget && (
                  <Badge className="bg-emerald-100 text-emerald-800 border-none text-[10px] font-black">
                    Budget : {req.budget.toLocaleString()} MAD
                  </Badge>
                )}
              </div>
              <h3 className="text-lg font-black text-slate-800 dark:text-white leading-tight">
                {req.title}
              </h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Soumis le {req.submittedAt} par le pôle acquisition
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Objectif & Contexte</span>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                {req.details}
              </p>
            </div>

            {/* Google Drive Link (Mandatory user requirement) */}
            {req.driveUrl && (
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Source Drive</span>
                <a 
                  href={req.driveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-between p-3 bg-emerald-50/50 dark:bg-emerald-950/20 hover:bg-emerald-100/50 dark:hover:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-950/50 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 transition-all shadow-sm group"
                >
                  <span className="flex items-center gap-2">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7.06 3L2 11.83L4.84 16.83L9.9 8L7.06 3Z" fill="#0066DA"/>
                      <path d="M16.94 3L11.88 11.83L14.72 16.83L19.78 8L16.94 3Z" fill="#00A25B"/>
                      <path d="M12 11.83L7.06 20.33L16.94 20.33L21.88 11.83L12 11.83Z" fill="#FFC400"/>
                    </svg>
                    Dossier Google Drive de la campagne
                  </span>
                  <ExternalLink className="h-4 w-4 text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            )}

            {/* Full text copy editor display */}
            {req.fullText && (
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Contenu Rédigé / Script</span>
                <div className="bg-slate-50 dark:bg-slate-950 border border-border p-3 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap max-h-[180px] overflow-y-auto leading-relaxed">
                  {req.fullText}
                </div>
              </div>
            )}

            {/* Current feedback if approved/rejected */}
            {req.feedback && (
              <div className={`p-3 rounded-lg border text-xs italic ${
                req.status === 'approved' ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200' : 'bg-red-50/50 dark:bg-red-950/10 border-red-200'
              }`}>
                <strong className={`not-italic font-bold block mb-1 ${
                  req.status === 'approved' ? 'text-emerald-800 dark:text-emerald-400' : 'text-red-800 dark:text-red-400'
                }`}>
                  Avis de validation :
                </strong>
                &ldquo;{req.feedback}&rdquo;
              </div>
            )}

          </div>

          {/* Action Row / Validation buttons */}
          <div className="pt-4 mt-4 border-t border-border space-y-3">
            
            {/* If in franchise view (onApprove exists) and request is pending, show decision form */}
            {req.status === 'pending' && onApprove && onReject ? (
              <div className="space-y-3">
                {!showRejectForm ? (
                  <div className="flex flex-col gap-2">
                    <Input 
                      value={feedback} 
                      onChange={e => setFeedback(e.target.value)} 
                      placeholder="Commentaire ou consigne optionnelle..." 
                      className="text-xs bg-slate-50 dark:bg-slate-950"
                    />
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleApproveSubmit}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs h-9 gap-1.5"
                      >
                        <Check className="h-4 w-4" />
                        Valider et Approuver
                      </Button>
                      <Button 
                        onClick={() => setShowRejectForm(true)}
                        variant="outline"
                        className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold text-xs h-9"
                      >
                        Refuser
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRejectSubmit} className="space-y-2">
                    <Input 
                      value={feedback} 
                      onChange={e => setFeedback(e.target.value)} 
                      placeholder="Pourquoi refusez-vous cet asset ? (Obligatoire)" 
                      required
                      className="text-xs border-red-300 focus-visible:ring-red-400"
                    />
                    <div className="flex gap-2 justify-end">
                      <Button 
                        type="button" 
                        onClick={() => setShowRejectForm(false)}
                        variant="ghost" 
                        className="h-8 px-3 text-xs"
                      >
                        Annuler
                      </Button>
                      <Button 
                        type="submit" 
                        className="bg-red-600 hover:bg-red-700 text-white font-bold h-8 px-4 text-xs"
                      >
                        Confirmer le Refus
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            ) : (
              /* Simple Status indicator for general view */
              <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-border/80 text-xs">
                <span className="font-bold text-slate-500 uppercase text-[10px]">Statut de la demande</span>
                <span className="flex items-center gap-1.5">
                  {req.status === 'approved' && (
                    <Badge className="bg-emerald-100 text-emerald-800 border-none font-black flex items-center gap-1">
                      <Check className="h-3 w-3" /> APPROUVÉ & PRÊT
                    </Badge>
                  )}
                  {req.status === 'rejected' && (
                    <Badge className="bg-red-100 text-red-800 border-none font-black flex items-center gap-1">
                      <XCircle className="h-3 w-3" /> REJETÉ (À REVOIR)
                    </Badge>
                  )}
                  {req.status === 'pending' && (
                    <Badge className="bg-amber-100 text-amber-800 border-none font-black flex items-center gap-1">
                      <Clock className="h-3 w-3 animate-spin" /> EN ATTENTE DE DR. CHADIA
                    </Badge>
                  )}
                </span>
              </div>
            )}

            <Button 
              onClick={onClose}
              variant="secondary" 
              className="w-full text-xs h-9 font-semibold"
            >
              Fermer l'aperçu
            </Button>

          </div>

        </div>

      </div>
    </div>
  )
}
