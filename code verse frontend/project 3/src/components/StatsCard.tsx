"use client"
import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  change: string
  icon: LucideIcon
  color: "blue" | "green" | "purple" | "orange"
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, icon: Icon, color }) => {
  const colors = {
    blue: { bg: "bg-blue-500/10", icon: "text-blue-500" },
    green: { bg: "bg-green-500/10", icon: "text-green-500" },
    purple: { bg: "bg-purple-500/10", icon: "text-purple-500" },
    orange: { bg: "bg-orange-500/10", icon: "text-orange-500" },
  }

  const trend = change.startsWith("+") ? "up" : "down"
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown
  const trendColor = trend === "up" ? "text-green-500" : "text-red-500"

  return (
    <Card className="hover:bg-card/80 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={`p-2 rounded-lg ${colors[color].bg}`}>
          <Icon className={`w-4 h-4 ${colors[color].icon}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="flex items-center space-x-2 mt-1">
          <div className={`flex items-center space-x-1 ${trendColor}`}>
            <TrendIcon className="w-3 h-3" />
            <span className="text-xs font-medium">{change}</span>
          </div>
          <span className="text-xs text-muted-foreground">vs last session</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default StatsCard
