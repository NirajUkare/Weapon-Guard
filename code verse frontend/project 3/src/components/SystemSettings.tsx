"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Switch } from "../components/ui/switch"
import { Label } from "../components/ui/label"
import { Progress } from "../components/ui/progress"

import { Settings, Database, Shield, Download, Upload, RefreshCw } from "lucide-react"

export function SystemSettings() {
  const [settings, setSettings] = useState({
    autoUpdates: true,
    dataRetention: true,
    debugMode: false,
    maintenanceMode: false,
  })

  const [systemStats] = useState({
    uptime: "15 days, 4 hours",
    cpuUsage: 45,
    memoryUsage: 62,
    diskUsage: 38,
    version: "v2.1.4",
  })



  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleBackup = () => {

  }

  const handleRestore = () => {

  }

  const handleUpdate = () => {

  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="w-5 h-5" />
          <span>System Settings</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* System Status */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">System Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CPU Usage</span>
                <span>{systemStats.cpuUsage}%</span>
              </div>
              <Progress value={systemStats.cpuUsage} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Memory Usage</span>
                <span>{systemStats.memoryUsage}%</span>
              </div>
              <Progress value={systemStats.memoryUsage} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Disk Usage</span>
                <span>{systemStats.diskUsage}%</span>
              </div>
              <Progress value={systemStats.diskUsage} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">System Uptime</span>
                <span>{systemStats.uptime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Version</span>
                <span>{systemStats.version}</span>
              </div>
            </div>
          </div>
        </div>

        {/* System Preferences */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">System Preferences</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <RefreshCw className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="auto-updates">Automatic Updates</Label>
                  <p className="text-xs text-muted-foreground">Install security updates automatically</p>
                </div>
              </div>
              <Switch
                id="auto-updates"
                checked={settings.autoUpdates}
                onCheckedChange={() => handleToggle("autoUpdates")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Database className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="data-retention">Data Retention</Label>
                  <p className="text-xs text-muted-foreground">Keep detection logs for 90 days</p>
                </div>
              </div>
              <Switch
                id="data-retention"
                checked={settings.dataRetention}
                onCheckedChange={() => handleToggle("dataRetention")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="debug-mode">Debug Mode</Label>
                  <p className="text-xs text-muted-foreground">Enable detailed logging for troubleshooting</p>
                </div>
              </div>
              <Switch id="debug-mode" checked={settings.debugMode} onCheckedChange={() => handleToggle("debugMode")} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Settings className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                  <p className="text-xs text-muted-foreground">Disable detection during maintenance</p>
                </div>
              </div>
              <Switch
                id="maintenance-mode"
                checked={settings.maintenanceMode}
                onCheckedChange={() => handleToggle("maintenanceMode")}
              />
            </div>
          </div>
        </div>

        {/* System Actions */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">System Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Button variant="outline" onClick={handleBackup}>
              <Download className="w-4 h-4 mr-2" />
              Backup System
            </Button>
            <Button variant="outline" onClick={handleRestore}>
              <Upload className="w-4 h-4 mr-2" />
              Restore Backup
            </Button>
            <Button variant="outline" onClick={handleUpdate}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Check Updates
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
