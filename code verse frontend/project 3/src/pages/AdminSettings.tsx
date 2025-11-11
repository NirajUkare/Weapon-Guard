"use client"

import { NotificationSettings } from "../components/NotificationSettings"
import { DetectionSettings } from "../components/DetectionSettings"
import { CameraManagement } from "../components/CameraManagement"
import { SystemSettings } from "../components/SystemSettings"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* <DashboardHeader /> */}

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Settings</h1>
          <p className="text-muted-foreground mt-1">Configure system preferences and security parameters</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NotificationSettings />
          <DetectionSettings />
        </div>

        <CameraManagement />
        <SystemSettings />
      </main>
    </div>
  )
}