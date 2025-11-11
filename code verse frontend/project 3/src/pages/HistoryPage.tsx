"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { CalendarClock, Camera, Shield, X } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import axios from "axios"

interface HistoryItem {
  _id: string
  camera: string
  weapon?: string
  image: string
  metadata?: string
  createdAt: string
}

const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [selected, setSelected] = useState<HistoryItem | null>(null)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          "https://lh6zvgwv-3000.inc1.devtunnels.ms/api/weapondetect/history"
        )
        setHistory(res.data.data.reverse())
      } catch (error) {
        console.error("Error fetching history:", error)
      }
    }
    fetchHistory()
  }, [])

  return (
    <main className="container mx-auto px-4 py-6 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Detection History</h1>

      {/* Grid of history cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {history.map((item) => (
          <motion.div
            key={item._id}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            onClick={() => setSelected(item)}
            className="cursor-pointer"
          >
            <Card className="overflow-hidden hover:shadow-xl transition-all">
              {/* Image Preview */}
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.weapon || "Detection"}
                  className="h-full w-full object-cover hover:scale-105 transition-transform"
                />
              </div>

              {/* Details */}
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-4 w-4 text-primary" />
                  {item.weapon ? item.weapon : "Unknown Object"}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Camera className="h-4 w-4" />
                  <span>{item.camera}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarClock className="h-4 w-4" />
                  <span>
                    {formatDistanceToNow(new Date(item.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                </div>

                {item.weapon && (
                  <Badge variant="destructive" className="mt-2">
                    {item.weapon}
                  </Badge>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Expanded View (Overlay) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              layoutId={selected._id}
              className="bg-white dark:bg-gray-900 max-w-2xl w-[90%] rounded-2xl shadow-2xl overflow-hidden relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 rounded-full p-1 text-white transition"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Full Image */}
              <div className="aspect-video">
                <img
                  src={selected.image}
                  alt={selected.weapon || "Detection"}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Full Details */}
              <div className="p-5 space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  {selected.weapon || "Unknown Object"}
                </h2>

                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Camera className="h-4 w-4" />
                  <span>Camera: {selected.camera}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CalendarClock className="h-4 w-4" />
                  <span>
                    Detected {formatDistanceToNow(new Date(selected.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                </div>

                {selected.metadata && (
                  <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg text-sm">
                    <p>{selected.metadata}</p>
                  </div>
                )}

                {selected.weapon && (
                  <Badge variant="destructive" className="text-base px-3 py-1">
                    {selected.weapon}
                  </Badge>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default HistoryPage
