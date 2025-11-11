import React, { useRef, useEffect, useState } from 'react';

const SingleCameraTest: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const [status, setStatus] = useState<string>('disconnected');
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-9), `${timestamp}: ${message}`]);
    console.log(message);
  };

  useEffect(() => {
    let mounted = true;

    const startStream = async () => {
      if (!mounted) return;
      
      try {
        addLog('Starting WebRTC connection...');
        setStatus('connecting');

        // Clean up existing connection
        if (pcRef.current) {
          pcRef.current.close();
          pcRef.current = null;
        }

        const pc = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
        });
        pcRef.current = pc;

        pc.addTransceiver("video", { direction: "recvonly" });

        pc.onconnectionstatechange = () => {
          addLog(`Connection state: ${pc.connectionState}`);
          setStatus(pc.connectionState);
        };

        pc.oniceconnectionstatechange = () => {
          addLog(`ICE state: ${pc.iceConnectionState}`);
        };

        pc.ontrack = (event) => {
          addLog('Received video track');
          if (videoRef.current && mounted) {
            videoRef.current.srcObject = event.streams[0];
            videoRef.current.play().catch(e => {
              addLog(`Play error: ${e.message}`);
            });
          }
        };

        const offer = await pc.createOffer({
          offerToReceiveVideo: true,
          offerToReceiveAudio: false
        });
        await pc.setLocalDescription(offer);

        addLog('Sending offer to server...');

        const response = await fetch("http://localhost:8000/offer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sdp: offer.sdp,
            type: offer.type
          }),
        });

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const answer = await response.json();
        addLog('Received answer from server');

        if (mounted && pcRef.current) {
          await pc.setRemoteDescription(new RTCSessionDescription(answer));
          addLog('WebRTC setup complete');
        }

      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        addLog(`Error: ${message}`);
        setStatus('failed');
      }
    };

    startStream();

    return () => {
      mounted = false;
      if (pcRef.current) {
        pcRef.current.close();
        pcRef.current = null;
      }
    };
  }, []);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Single Camera Test</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="bg-gray-800 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-2">Camera Feed</h2>
            <div className="aspect-video bg-gray-700 rounded">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover rounded"
                onLoadedMetadata={() => addLog('Video metadata loaded')}
                onPlay={() => addLog('Video started playing')}
                onError={() => addLog('Video error occurred')}
              />
            </div>
            <div className="mt-2 text-center">
              <span className={`px-3 py-1 rounded text-sm font-medium ${
                status === 'connected' ? 'bg-green-500' :
                status === 'connecting' ? 'bg-yellow-500' :
                'bg-red-500'
              }`}>
                {status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-gray-800 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-2">Debug Logs</h2>
            <div className="bg-gray-900 p-3 rounded text-sm font-mono h-64 overflow-y-auto">
              {logs.map((log, index) => (
                <div key={index} className="mb-1">{log}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleCameraTest;