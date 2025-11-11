"use client"

import React, { useState, useEffect, useMemo, useRef } from "react"
import { motion } from "framer-motion"
import { Target, Camera, Clock, Shield } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import LiveVideoFeed from "../components/LiveVideoFeed"



// ---------------- Stats Grid ----------------
// const AnalyticsStyleStats = ({ stats }: { stats: any[] }) => (
//   <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//     {stats.map((stat, index) => (
//       <StatsCard key={index} {...stat} />
//     ))}
//   </div>
// )


import { Button } from "../components/ui/button";
import { RefreshCw, AlertCircle } from "lucide-react";

const Dashboard: React.FC = () => {
  // Example camera IPs (replace with your actual list)
  const [ips, setIps] = useState<string[]>([
    import.meta.env.VITE_IP1,
    import.meta.env.VITE_IP2,
    import.meta.env.VITE_IP3,
    import.meta.env.VITE_IP4,
  ]);

  const [mainCamera, setMainCamera] = useState<number>(0);
  const [showAlert, setShowAlert] = useState<boolean>(true);

  const swapCamera = (index: number) => {
    setMainCamera(index);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Surveillance Dashboard
        </h1>
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.reload()}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button
            variant={showAlert ? "destructive" : "default"}
            size="sm"
            onClick={() => setShowAlert((prev) => !prev)}
            className="flex items-center gap-2"
          >
            <AlertCircle className="h-4 w-4" />
            {showAlert ? "Disable Alerts" : "Enable Alerts"}
          </Button>
        </div>
      </div>

      {/* Main Card */}
      <Card className="shadow-lg border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            Live Camera Feed
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-4 items-start">
            {/* Main Camera */}
            <div className="bg-black rounded-lg overflow-hidden">
              <LiveVideoFeed ip={ips[mainCamera]} hasDetection={showAlert} />
            </div>

            {/* Side Cameras (Stacked + Scrollable) */}
            <div className="flex flex-col gap-3 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
              {ips
                .map((ip, index) => ({ ip, index }))
                .filter((cam) => cam.index !== mainCamera)
                .map((cam) => (
                  <motion.div
                    key={cam.ip}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => swapCamera(cam.index)}
                    className="cursor-pointer hover:ring-2 hover:ring-primary transition rounded-lg overflow-hidden"
                  >
                    <LiveVideoFeed ip={cam.ip} small />
                  </motion.div>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logger Section */}
      <Card className="mt-6 shadow-md border border-gray-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">System Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-900 text-gray-100 text-sm rounded-md p-3 font-mono h-40 overflow-y-auto">
            <p>[10:20:31] Connected to main camera ({ips[mainCamera]})</p>
            <p>[10:21:05] Motion detected on camera {ips[1]}</p>
            <p>[10:22:10] Alert triggered – Intrusion detected</p>
            <p>[10:22:45] Connection stable – all feeds online</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};



export default Dashboard


/**
 * Dashboard
 *
 * - Manages persistent WebRTC connections for each IP
 * - Stores remote MediaStreams in state so LiveVideoFeed can render them
 * - Listens to per-IP websocket alerts and auto-swaps mainCamera on alerts
 * - Plays a single alert sound + throttled speech announcements
 */

// type AlertData = {
//   type?: string;
//   confidence?: number;
//   known_detected?: boolean;
//   camera?: string;
// };

// const OFFER_PATH = "/offer"; // appended to http://<ip>:8000
// const WS_PATH = "/alerts"; // ws://<ip>:8000/alerts

// const AnalyticsStyleStats = ({ stats }: { stats: any[] }) => (
//   <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//     {stats.map((stat: any, i: number) => (
//       <div key={i} className="p-4 bg-white rounded-lg shadow-sm">
//         <div className="text-sm text-muted-foreground">{stat.title}</div>
//         <div className="mt-2 text-2xl font-semibold">{stat.value}</div>
//         <div className="text-xs text-muted-foreground mt-1">{stat.change}</div>
//       </div>
//     ))}
//   </div>
// );

// const Dashboard: React.FC = () => {
//   const [ips] = useState<string[]>([
//     import.meta.env.VITE_IP1,
//     import.meta.env.VITE_IP2,
//     import.meta.env.VITE_IP3,
//     import.meta.env.VITE_IP4,
//   ])

//   const [mainCamera, setMainCamera] = useState<number>(0)
//   const [showAlert, setShowAlert] = useState<boolean>(true)

//   const swapCamera = (index: number) => {
//     if (index !== mainCamera) setMainCamera(index)
//   }

//   const handleAlert = (alert: AlertData, cameraIndex: number) => {
//     if (!showAlert) return
//     // Swap camera to main if weapon or thief detected
//     if ((alert.known_detected || alert.type) && cameraIndex !== mainCamera) {
//       setMainCamera(cameraIndex)
//     }
//   }

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
//         <h1 className="text-3xl font-bold tracking-tight text-gray-900">
//           Surveillance Dashboard
//         </h1>
//         <div className="flex gap-3">
//           <Button
//             variant="outline"
//             size="sm"
//             onClick={() => window.location.reload()}
//             className="flex items-center gap-2"
//           >
//             <RefreshCw className="h-4 w-4" /> Refresh
//           </Button>
//           <Button
//             variant={showAlert ? "destructive" : "default"}
//             size="sm"
//             onClick={() => setShowAlert((prev) => !prev)}
//             className="flex items-center gap-2"
//           >
//             <AlertCircle className="h-4 w-4" /> {showAlert ? "Disable Alerts" : "Enable Alerts"}
//           </Button>
//         </div>
//       </div>

//       {/* Cameras */}
//       <Card className="shadow-lg border border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg font-semibold">Live Camera Feed</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-4 items-start">
//             {/* Main Camera */}
//             <div className="bg-black rounded-lg overflow-hidden">
//               <LiveVideoFeed
//                 ip={ips[mainCamera]}
//                 onAlert={(alert) => handleAlert(alert, mainCamera)}
//               />
//             </div>

//             {/* Side Cameras */}
//             <div className="flex flex-col gap-3 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
//               {ips
//                 .map((ip, idx) => ({ ip, idx }))
//                 .filter((cam) => cam.idx !== mainCamera)
//                 .map((cam) => (
//                   <div
//                     key={cam.ip}
//                     onClick={() => swapCamera(cam.idx)}
//                     className="cursor-pointer hover:ring-2 hover:ring-primary transition rounded-lg overflow-hidden"
//                   >
//                     <LiveVideoFeed
//                       ip={cam.ip}
//                       small
//                       onAlert={(alert) => handleAlert(alert, cam.idx)}
//                     />
//                   </div>
//                 ))}
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Logger */}
//       <Card className="mt-6 shadow-md border border-gray-200">
//         <CardHeader>
//           <CardTitle className="text-lg font-semibold">System Log</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="bg-gray-900 text-gray-100 text-sm rounded-md p-3 font-mono h-40 overflow-y-auto">
//             <p>[10:20:31] Connected to main camera ({ips[mainCamera]})</p>
//             <p>[10:21:05] Motion detected on camera {ips[1]}</p>
//             <p>[10:22:10] Alert triggered – Intrusion detected</p>
//             <p>[10:22:45] Connection stable – all feeds online</p>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

// export default Dashboard
