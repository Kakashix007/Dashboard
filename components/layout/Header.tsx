"use client";

import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Brain, 
  Building2, 
  Crown, 
  Calendar, 
  MessageSquare, 
  TrendingUp, 
  User, 
  Shield, 
  Bell 
} from "lucide-react"

interface HeaderProps {
  activeRole: string;
  setActiveRole: (role: string) => void;
}

export default function Header({ activeRole, setActiveRole }: HeaderProps) {
  const t = useTranslations('common');

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 dark:bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-slate-950/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0A192F] to-[#172A45] flex items-center justify-center border border-gold/20">
                <Brain className="h-6 w-6 text-gold animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-950" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-navy dark:text-white tracking-wider flex items-center gap-1">
                INFC
              </h1>
              <p className="text-[9px] font-semibold text-muted-foreground uppercase tracking-widest">
                International Neurofeedback Center
              </p>
            </div>
          </div>
          
          {/* Location Badges */}
          <div className="hidden lg:flex items-center gap-2 ml-4 pl-4 border-l border-border">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-1">
              {["Casablanca", "Marrakech", "Kenitra", "Tanger"].map(city => (
                <Badge 
                  key={city} 
                  variant="secondary" 
                  className="text-[10px] bg-muted/60 text-muted-foreground font-semibold px-2 py-0 border-none"
                >
                  {city}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Middle/Right Actions */}
        <div className="flex items-center gap-3">
          
          {/* Role Switching Selector */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-full border border-border">
            <span className="text-[10px] font-bold text-slate-500 uppercase hidden sm:inline">Vision Active:</span>
            <Select value={activeRole} onValueChange={setActiveRole}>
              <SelectTrigger className="h-7 text-xs bg-transparent border-0 focus:ring-0 w-[180px] sm:w-[210px] font-bold text-[#0A192F] dark:text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-border shadow-lg">
                <SelectItem value="franchise">
                  <span className="flex items-center gap-1.5">
                    <Crown className="h-3.5 w-3.5 text-gold" />
                    Doc Chadia (Franchise)
                  </span>
                </SelectItem>
                <SelectItem value="psychiatre">
                  <span className="flex items-center gap-1.5">
                    <Brain className="h-3.5 w-3.5 text-indigo-500" />
                    Psychiatre (Staff Clinique)
                  </span>
                </SelectItem>
                <SelectItem value="commercial">
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="h-3.5 w-3.5 text-emerald-500" />
                    Commercial (Triage Lead)
                  </span>
                </SelectItem>
                <SelectItem value="accueil">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-amber-500" />
                    Agent Accueil (Planning)
                  </span>
                </SelectItem>
                <SelectItem value="marketing">
                  <span className="flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-pink-500" />
                    Digital Marketer (Acquisition)
                  </span>
                </SelectItem>
                <SelectItem value="patient">
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-blue-500" />
                    Patient Portal (Parcours)
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* CNDP & Notifications */}
          <div className="hidden md:flex items-center gap-2 border-l border-border pl-3">
            <Badge variant="outline" className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50 text-[10px]">
              <Shield className="h-3 w-3" />
              <span>CNDP Conforme</span>
            </Badge>
            <Button variant="ghost" size="icon" className="relative h-8 w-8">
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
