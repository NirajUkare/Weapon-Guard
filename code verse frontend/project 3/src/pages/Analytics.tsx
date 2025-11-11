"use client"
import { AnalyticsOverview } from "../components/AnalyticsOverview"
import { WeaponTypeChart } from "../components/WeaponTypeCharts"
import { DetectionTrendChart } from "../components/DetectionTrendChart"
import { ResponseTimeChart } from "../components/ResponseTimeChart"
import { AnalyticsFilters } from "../components/AnalyticsFilter"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* <DashboardHeader /> */}

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
            <p className="text-muted-foreground mt-1">Security insights and performance metrics</p>
          </div>
          <AnalyticsFilters />
        </div>

        <AnalyticsOverview />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeaponTypeChart />
          <DetectionTrendChart />
        </div>

        <ResponseTimeChart />
      </main>
    </div>
  )
}