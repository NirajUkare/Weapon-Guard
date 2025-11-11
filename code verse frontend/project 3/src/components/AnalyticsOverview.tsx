"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { TrendingUp, TrendingDown, Activity, Shield, Clock, AlertTriangle } from "lucide-react"

export function AnalyticsOverview() {
  const metrics = [
    {
      title: "Total Detections",
      value: "247",
      change: "+12%",
      trend: "up",
      period: "vs last month",
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Accuracy Rate",
      value: "98.2%",
      change: "+0.8%",
      trend: "up",
      period: "vs last month",
      icon: Shield,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Avg Response Time",
      value: "42s",
      change: "-8s",
      trend: "up",
      period: "vs last month",
      icon: Clock,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "False Positives",
      value: "4",
      change: "-67%",
      trend: "up",
      period: "vs last month",
      icon: AlertTriangle,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown
        const trendColor = metric.trend === "up" ? "text-green-400" : "text-red-400"

        return (
          <Card key={index} className="hover:bg-card/80 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <Icon className={`w-4 h-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{metric.value}</div>
              <div className="flex items-center space-x-2 mt-1">
                <div className={`flex items-center space-x-1 ${trendColor}`}>
                  <TrendIcon className="w-3 h-3" />
                  <span className="text-xs font-medium">{metric.change}</span>
                </div>
                <span className="text-xs text-muted-foreground">{metric.period}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
