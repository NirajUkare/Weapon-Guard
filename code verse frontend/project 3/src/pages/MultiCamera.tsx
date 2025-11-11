import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Wifi, WifiOff, AlertCircle, Search, RefreshCw } from 'lucide-react';

interface CameraConfig {
  id: number;
  name: string;
  status: 'online' | 'offline' | 'connecting';
  hasDetection: boolean;
  location: string;
  serverUrl: string;
}

interface CameraFeedProps {
  camera: CameraConfig;
  onStatusChange: (id: number, status: 'online' | 'offline' | 'connecting') => void;
}

const CameraFeed: React.FC<CameraFeedProps> = ({ camera, onStatusChange }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const [connectionState, setConnectionState] = useState<string>('new');
  const mountedRef = useRef(true);
  const isConnectingRef = useRef(false);


  useEffect(() => {
    mountedRef.current = true;
    let reconnectTimeout: NodeJS.Timeout;

    const startStream = async () => {
      if (!mountedRef.current || isConnectingRef.current) return;
      
      try {
        isConnectingRef.current = true;
        console.log(`Starting stream for camera ${camera.id}`);
        onStatusChange(camera.id, 'connecting');

        // Clean up any existing connection
        if (pcRef.current) {
          pcRef.current.close();
          pcRef.current = null;
        }

        const pc = new RTCPeerConnection({
          iceServers: [
            { urls: "stun:stun.l.google.com:19302" },
          ],
        });
        pcRef.current = pc;

        // Tell browser we expect a video track
        pc.addTransceiver("video", { direction: "recvonly" });

        // Monitor connection state
        pc.onconnectionstatechange = () => {
          if (!mountedRef.current) return;
          
          console.log(`Camera ${camera.id} connection state:`, pc.connectionState);
          setConnectionState(pc.connectionState);
          
          if (pc.connectionState === 'connected') {
            onStatusChange(camera.id, 'online');
            isConnectingRef.current = false;
          } else if (pc.connectionState === 'failed') {
            console.log(`Camera ${camera.id} connection failed, will retry in 5s`);
            onStatusChange(camera.id, 'offline');
            isConnectingRef.current = false;
            
            // Auto-reconnect after 5 seconds
            if (mountedRef.current) {
              reconnectTimeout = setTimeout(() => {
                if (mountedRef.current) startStream();
              }, 5000);
            }
          } else if (pc.connectionState === 'disconnected') {
            isConnectingRef.current = false;
          }
        };

        // Attach remote stream to video element
        pc.ontrack = (event) => {
          console.log(`Camera ${camera.id} received track`);
          if (videoRef.current && mountedRef.current) {
            const stream = event.streams[0];
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(e => {
              console.error(`Error playing video for camera ${camera.id}:`, e);
            });
          }
        };

        // Create offer
        const offer = await pc.createOffer({
          offerToReceiveVideo: true,
          offerToReceiveAudio: false
        });
        await pc.setLocalDescription(offer);

        console.log(`Sending offer to ${camera.serverUrl} for camera ${camera.id}`);

        // Send offer to FastAPI backend
        const response = await fetch(`${camera.serverUrl}/offer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sdp: offer.sdp,
            type: offer.type
          }),
        });

        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}`);
        }

        const answer = await response.json();

        if (mountedRef.current && pcRef.current && pcRef.current.connectionState !== 'closed') {
          await pc.setRemoteDescription(new RTCSessionDescription(answer));
          console.log(`Setup complete for camera ${camera.id}`);
        }

      } catch (err) {
        console.error(`Error starting stream for camera ${camera.id}:`, err);
        if (mountedRef.current) {
          onStatusChange(camera.id, 'offline');
        }
        isConnectingRef.current = false;
        
        // Auto-reconnect after 5 seconds on error
        if (mountedRef.current) {
          reconnectTimeout = setTimeout(() => {
            if (mountedRef.current) startStream();
          }, 5000);
        }
      }
    };

    // Start stream when component mounts
    startStream();

    // Cleanup function
    return () => {
      console.log(`Cleaning up camera ${camera.id}`);
      mountedRef.current = false;
      isConnectingRef.current = false;
      
      if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
      }
      
      if (pcRef.current) {
        pcRef.current.close();
        pcRef.current = null;
      }
    };
  }, [camera.id]); // Only depend on camera.id

  return (
    <div className="aspect-video bg-black relative">
      {camera.status === 'online' || camera.status === 'connecting' ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            onLoadedMetadata={() => console.log(`Video metadata loaded for camera ${camera.id}`)}
          />
          
          {/* Weapon detection overlay */}
          {camera.hasDetection && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-4 border-2 border-red-500 bg-red-500/10 rounded"
            >
              <div className="absolute -top-6 left-0 bg-red-500 text-white px-2 py-3 text-xs rounded">
                Weapon Detected (94.2%)
              </div>
            </motion.div>
          )}
          
          {/* Live indicator */}
          <div className="absolute top-3 right-3">
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
              camera.hasDetection ? 'bg-red-500 text-white' : 
              camera.status === 'connecting' ? 'bg-yellow-500 text-white' :
              'bg-green-500 text-white'
            }`}>
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>{camera.status === 'connecting' ? 'CONNECTING' : 'LIVE'}</span>
            </div>
          </div>

          {/* Connection state debug info (remove in production) */}
          <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-1 rounded">
            {connectionState}
          </div>
        </>
      ) : (
        <div className="flex items-center justify-center h-full text-center text-gray-400">
          <div>
            <WifiOff className="w-16 h-16 mx-auto mb-2" />
            <span className="text-sm">Camera Offline</span>
          </div>
        </div>
      )}
    </div>
  );
};

const MultiCamera: React.FC = () => {

  const ip1 = import.meta.env.VITE_IP1;
  const ip2 = import.meta.env.VITE_IP2;
  const ip3 = import.meta.env.VITE_IP3;
  const ip4 = import.meta.env.VITE_IP4;

  const [cameras, setCameras] = useState<CameraConfig[]>([
    { id: 1, name: "Main Entrance", status: "online", hasDetection: false, location: "Building A", serverUrl: `http://${ip1}:8000` },
    { id: 2, name: "Parking Lot", status: "online", hasDetection: false, location: "Exterior", serverUrl: `http://${ip3}:8000` },
    { id: 3, name: "Cafeteria", status: "online", hasDetection: false, location: "Building B", serverUrl: `http://${ip4}:8000` },
    { id: 4, name: "Gymnasium", status: "connecting", hasDetection: false, location: "Building C", serverUrl: `http://${ip2}:8000` },
    { id: 5, name: "Loading Dock", status: "online", hasDetection: false, location: "Warehouse", serverUrl: `http://${ip3}:8000` },
    { id: 6, name: "Office Floor 2", status: "offline", hasDetection: false, location: "Building A", serverUrl: `http://${ip1}:8000` },
    { id: 7, name: "Emergency Exit", status: "offline", hasDetection: false, location: "Building B", serverUrl: `http://${ip2}:8000` },
    { id: 8, name: "Server Room", status: "online", hasDetection: false, location: "Building A", serverUrl: `http://${ip4}:8000` },
  ]);

  const handleStatusChange = (id: number, status: "online" | "offline" | "connecting") => {
    setCameras((prev) =>
      prev.map((camera) => (camera.id === id ? { ...camera, status } : camera))
    );
  };

  const onlineCameras = cameras.filter((c) => c.status === "online").length;
  const offlineCameras = cameras.filter((c) => c.status === "offline").length;
  const activeAlerts = cameras.filter((c) => c.hasDetection).length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
      {/* Header Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between mb-6"
      >
        <h1 className="text-3xl font-bold">📹 Multi-Camera Dashboard</h1>
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition">
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Search cameras..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Online Cameras</p>
            <p className="text-2xl font-bold text-green-600">{onlineCameras}</p>
          </div>
          <Wifi className="w-8 h-8 text-green-500" />
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Offline Cameras</p>
            <p className="text-2xl font-bold text-red-600">{offlineCameras}</p>
          </div>
          <WifiOff className="w-8 h-8 text-red-500" />
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Active Alerts</p>
            <p className="text-2xl font-bold text-orange-600">{activeAlerts}</p>
          </div>
          <AlertCircle className="w-8 h-8 text-orange-500" />
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cameras.map((camera, index) => (
          <motion.div
            key={camera.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition transform hover:-translate-y-1 border ${
              camera.hasDetection
                ? "border-red-400"
                : camera.status === "online"
                ? "border-green-200"
                : camera.status === "connecting"
                ? "border-yellow-200"
                : "border-red-200"
            }`}
          >
            <CameraFeed camera={camera} onStatusChange={handleStatusChange} />

            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{camera.name}</h3>
                {camera.status === "online" ? (
                  <Wifi className="w-4 h-4 text-green-500" />
                ) : camera.status === "connecting" ? (
                  <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-500" />
                )}
              </div>

              <p className="text-sm text-gray-500 mb-2">{camera.location}</p>

              <div className="flex items-center justify-between">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    camera.status === "online"
                      ? "bg-green-100 text-green-600"
                      : camera.status === "connecting"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {camera.status.charAt(0).toUpperCase() + camera.status.slice(1)}
                </span>

                {camera.hasDetection && (
                  <span className="px-2 py-1 bg-red-100 text-red-600 rounded text-xs font-medium flex items-center space-x-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>Weapon Alert</span>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MultiCamera;