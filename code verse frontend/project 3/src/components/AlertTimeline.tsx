"use client"
import React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card"
import { AlertCircle, Shield, Video, Bell } from "lucide-react"

interface TimelineEvent {
  id: number
  time: string
  type: "intrusion" | "camera" | "system" | "alert"
  description: string
}

const events: TimelineEvent[] = [
  { id: 1, time: "10:45 AM", type: "intrusion", description: "Intruder detected near north gate" },
  { id: 2, time: "10:30 AM", type: "camera", description: "Camera 4 went offline" },
  { id: 3, time: "9:55 AM", type: "system", description: "System health check completed" },
  { id: 4, time: "9:40 AM", type: "alert", description: "Suspicious motion detected at parking lot" },
]

const iconMap = {
  intrusion: { icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" },
  camera: { icon: Video, color: "text-blue-500", bg: "bg-blue-500/10" },
  system: { icon: Shield, color: "text-green-500", bg: "bg-green-500/10" },
  alert: { icon: Bell, color: "text-yellow-500", bg: "bg-yellow-500/10" },
}

const AlertTimeline: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Alert Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative pl-4">
          {events.map((event, idx) => {
            const { icon: Icon, color, bg } = iconMap[event.type]

            return (
              <div key={event.id} className="relative flex items-start pb-6 last:pb-0">
                {/* Timeline connector line */}
                {idx !== events.length - 1 && (
                  <span className="absolute left-1 top-6 h-full w-px bg-border" />
                )}

                {/* Dot with icon */}
                <span className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full ${bg}`}>
                  <Icon className={`h-4 w-4 ${color}`} />
                </span>

                {/* Event content */}
                <div className="ml-4">
                  <p className="text-sm font-medium text-foreground">{event.description}</p>
                  <p className="text-xs text-muted-foreground">{event.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export default AlertTimeline
