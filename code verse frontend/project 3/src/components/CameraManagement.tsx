"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Badge } from "../components/ui/badge"
import { Camera, Plus, Trash2, Edit, Wifi, WifiOff } from "lucide-react"

interface CameraConfig {
  id: string
  name: string
  location: string
  rtspUrl: string
  status: "online" | "offline"
}

export function CameraManagement() {
  const [cameras, setCameras] = useState<CameraConfig[]>([
    {
      id: "cam-01",
      name: "Main Entrance",
      location: "Building A - Front",
      rtspUrl: "rtsp://192.168.1.100:554/stream1",
      status: "online",
    },
    {
      id: "cam-02",
      name: "Parking Lot",
      location: "Exterior - North",
      rtspUrl: "rtsp://192.168.1.101:554/stream1",
      status: "online",
    },
    {
      id: "cam-03",
      name: "Loading Dock",
      location: "Building B - Rear",
      rtspUrl: "rtsp://192.168.1.102:554/stream1",
      status: "offline",
    },
  ])

  const [newCamera, setNewCamera] = useState({
    name: "",
    location: "",
    rtspUrl: "",
  })

  const [showAddForm, setShowAddForm] = useState(false)

  const handleAddCamera = () => {
    if (!newCamera.name || !newCamera.location || !newCamera.rtspUrl) {
    //   toast({
    //     title: "Error",
    //     description: "Please fill in all required fields.",
    //     variant: "destructive",
    //   })
      return
    }

    const camera: CameraConfig = {
      id: `cam-${Date.now()}`,
      ...newCamera,
      status: "offline",
    }

    setCameras((prev) => [...prev, camera])
    setNewCamera({ name: "", location: "", rtspUrl: "" })
    setShowAddForm(false)

    // toast({
    //   title: "Camera Added",
    //   description: `${newCamera.name} has been added to the system.`,
    // })
  }

  const handleDeleteCamera = (id: string) => {
    setCameras((prev) => prev.filter((cam) => cam.id !== id))
    // toast({
    //   title: "Camera Removed",
    //   description: "Camera has been removed from the system.",
    // })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Camera className="w-5 h-5" />
            <span>Camera Management</span>
          </CardTitle>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Camera
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Camera Form */}
        {showAddForm && (
          <div className="p-4 border border-border rounded-lg bg-muted/30">
            <h3 className="text-sm font-medium mb-4">Add New Camera</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="camera-name">Camera Name</Label>
                <Input
                  id="camera-name"
                  value={newCamera.name}
                  onChange={(e) => setNewCamera((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Side Entrance"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="camera-location">Location</Label>
                <Input
                  id="camera-location"
                  value={newCamera.location}
                  onChange={(e) => setNewCamera((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="e.g., Building A - East"
                  className="mt-1"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="rtsp-url">RTSP URL</Label>
                <Input
                  id="rtsp-url"
                  value={newCamera.rtspUrl}
                  onChange={(e) => setNewCamera((prev) => ({ ...prev, rtspUrl: e.target.value }))}
                  placeholder="rtsp://192.168.1.xxx:554/stream1"
                  className="mt-1"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddCamera}>Add Camera</Button>
            </div>
          </div>
        )}

        {/* Camera List */}
        <div className="space-y-3">
          {cameras.map((camera) => (
            <div key={camera.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
                  <Camera className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium">{camera.name}</h4>
                    <Badge
                      variant="outline"
                      className={
                        camera.status === "online"
                          ? "bg-green-500/10 text-green-400 border-green-500/20"
                          : "bg-red-500/10 text-red-400 border-red-500/20"
                      }
                    >
                      {camera.status === "online" ? (
                        <Wifi className="w-3 h-3 mr-1" />
                      ) : (
                        <WifiOff className="w-3 h-3 mr-1" />
                      )}
                      {camera.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{camera.location}</p>
                  <p className="text-xs text-muted-foreground font-mono">{camera.rtspUrl}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteCamera(camera.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
