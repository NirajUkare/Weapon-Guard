"use client"
import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { AlertTriangle, ShieldCheck, AlertCircle } from "lucide-react"

interface ThreatLevelBannerProps {
  level: "low" | "medium" | "high"
}

const ThreatLevelBanner: React.FC<ThreatLevelBannerProps> = ({ level }) => {
  const config = {
    low: {
      icon: ShieldCheck,
      bg: "bg-green-500/10",
      color: "text-green-600",
      label: "Low Threat Level",
      desc: "All systems are secure. No active threats detected.",
    },
    medium: {
      icon: AlertTriangle,
      bg: "bg-yellow-500/10",
      color: "text-yellow-600",
      label: "Medium Threat Level",
      desc: "Suspicious activity detected. Monitoring closely.",
    },
    high: {
      icon: AlertCircle,
      bg: "bg-red-500/10",
      color: "text-red-600",
      label: "High Threat Level",
      desc: "Immediate action required. Active threat in progress.",
    },
  }[level]

  const Icon = config.icon

  return (
    <Card className="border-2">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${config.bg}`}>
            <Icon className={`w-5 h-5 ${config.color}`} />
          </div>
          <CardTitle className="text-lg font-semibold">{config.label}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{config.desc}</p>
      </CardContent>
    </Card>
  )
}

export default ThreatLevelBanner
