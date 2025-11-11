"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { hour: "00:00", detections: 2 },
  { hour: "02:00", detections: 1 },
  { hour: "04:00", detections: 0 },
  { hour: "06:00", detections: 3 },
  { hour: "08:00", detections: 8 },
  { hour: "10:00", detections: 12 },
  { hour: "12:00", detections: 15 },
  { hour: "14:00", detections: 18 },
  { hour: "16:00", detections: 22 },
  { hour: "18:00", detections: 16 },
  { hour: "20:00", detections: 9 },
  { hour: "22:00", detections: 5 },
]

export function DetectionTrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Detections Per Hour</CardTitle>
        <p className="text-sm text-muted-foreground">24-hour detection activity pattern</p>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="hour"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Bar dataKey="detections" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
