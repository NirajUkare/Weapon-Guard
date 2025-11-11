"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { date: "Jan 1", responseTime: 52 },
  { date: "Jan 2", responseTime: 48 },
  { date: "Jan 3", responseTime: 45 },
  { date: "Jan 4", responseTime: 51 },
  { date: "Jan 5", responseTime: 43 },
  { date: "Jan 6", responseTime: 39 },
  { date: "Jan 7", responseTime: 42 },
  { date: "Jan 8", responseTime: 38 },
  { date: "Jan 9", responseTime: 41 },
  { date: "Jan 10", responseTime: 37 },
  { date: "Jan 11", responseTime: 35 },
  { date: "Jan 12", responseTime: 40 },
  { date: "Jan 13", responseTime: 36 },
  { date: "Jan 14", responseTime: 42 },
]

export function ResponseTimeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Response Time Trend</CardTitle>
        <p className="text-sm text-muted-foreground">Security team response time over the last 14 days</p>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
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
                tickFormatter={(value) => `${value}s`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
                formatter={(value) => [`${value}s`, "Response Time"]}
              />
              <Line
                type="monotone"
                dataKey="responseTime"
                stroke="hsl(var(--chart-2))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "hsl(var(--chart-2))", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
