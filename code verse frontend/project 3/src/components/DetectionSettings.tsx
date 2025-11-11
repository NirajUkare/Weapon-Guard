"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Slider } from "../components/ui/slider"
import { Switch } from "../components/ui/switch"
import { Button } from "../components/ui/button"
import { Label } from "../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Shield, Target, Zap } from "lucide-react"

export function DetectionSettings() {
  const [settings, setSettings] = useState({
    sensitivity: [75],
    autoLockdown: false,
    falsePositiveReduction: true,
    detectionMode: "standard",
    minimumConfidence: [70],
  })

  const handleSliderChange = (key: keyof typeof settings, value: number[]) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleSelectChange = (key: keyof typeof settings, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleSave = () => {
    
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Target className="w-5 h-5" />
          <span>Detection Settings</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Detection Sensitivity */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="sensitivity">Detection Sensitivity</Label>
            <span className="text-sm text-muted-foreground">{settings.sensitivity[0]}%</span>
          </div>
          <Slider
            id="sensitivity"
            min={0}
            max={100}
            step={5}
            value={settings.sensitivity}
            onValueChange={(value) => handleSliderChange("sensitivity", value)}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">
            Higher sensitivity detects more threats but may increase false positives
          </p>
        </div>

        {/* Minimum Confidence */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="confidence">Minimum Confidence Threshold</Label>
            <span className="text-sm text-muted-foreground">{settings.minimumConfidence[0]}%</span>
          </div>
          <Slider
            id="confidence"
            min={50}
            max={95}
            step={5}
            value={settings.minimumConfidence}
            onValueChange={(value) => handleSliderChange("minimumConfidence", value)}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">
            Only trigger alerts for detections above this confidence level
          </p>
        </div>

        {/* Detection Mode */}
        <div className="space-y-3">
          <Label htmlFor="detection-mode">Detection Mode</Label>
          <Select value={settings.detectionMode} onValueChange={(value) => handleSelectChange("detectionMode", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="conservative">Conservative - Fewer false positives</SelectItem>
              <SelectItem value="standard">Standard - Balanced detection</SelectItem>
              <SelectItem value="aggressive">Aggressive - Maximum detection</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Options */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Advanced Options</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="auto-lockdown">Automatic Lockdown</Label>
                  <p className="text-xs text-muted-foreground">Trigger lockdown on high-confidence detections</p>
                </div>
              </div>
              <Switch
                id="auto-lockdown"
                checked={settings.autoLockdown}
                onCheckedChange={() => handleToggle("autoLockdown")}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Zap className="w-4 h-4 text-muted-foreground" />
                <div>
                  <Label htmlFor="false-positive-reduction">AI False Positive Reduction</Label>
                  <p className="text-xs text-muted-foreground">Use advanced AI to reduce false alerts</p>
                </div>
              </div>
              <Switch
                id="false-positive-reduction"
                checked={settings.falsePositiveReduction}
                onCheckedChange={() => handleToggle("falsePositiveReduction")}
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end space-x-2">
          <Button
            variant="outline"
            onClick={() =>
              setSettings({
                sensitivity: [75],
                autoLockdown: false,
                falsePositiveReduction: true,
                detectionMode: "standard",
                minimumConfidence: [70],
              })
            }
          >
            Reset
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </CardContent>
    </Card>
  )
}
