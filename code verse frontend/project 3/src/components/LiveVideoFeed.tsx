// import React, { useEffect, useRef, useState } from "react";

// interface AlertData {
//   type?: string;
//   confidence?: number;
// }

// const LiveVideoFeed: React.FC = () => {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const pcRef = useRef<RTCPeerConnection | null>(null);
//   const [connectionState, setConnectionState] = useState<string>("new");
//   const [error, setError] = useState<string | null>(null);
//   const [alert, setAlert] = useState<AlertData | null>(null);

//   useEffect(() => {
//     let mounted = true;

//     const startStream = async () => {
//       try {
//         if (pcRef.current) pcRef.current.close();

//         const pc = new RTCPeerConnection({
//           iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
//         });
//         pcRef.current = pc;

//         pc.addTransceiver("video", { direction: "recvonly" });

//         pc.onconnectionstatechange = () => {
//           console.log("Connection state:", pc.connectionState);
//           setConnectionState(pc.connectionState);
//         };

//         pc.ontrack = (event) => {
//           console.log("Received track:", event.track.kind);
//           if (videoRef.current && mounted) {
//             videoRef.current.srcObject = event.streams[0];
//             videoRef.current.play().catch(console.error);
//           }
//         };

//         const offer = await pc.createOffer({ offerToReceiveVideo: true });
//         await pc.setLocalDescription(offer);

//         console.log("Sending offer to server...");
//         const response = await fetch("http://localhost:8000/offer", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ sdp: offer.sdp, type: offer.type }),
//         });

//         if (!response.ok) throw new Error(`Server responded with ${response.status}`);

//         const answer = await response.json();
//         if (mounted && pcRef.current) {
//           await pc.setRemoteDescription(new RTCSessionDescription(answer));
//           console.log("Set remote description successfully");
//         }
//       } catch (err) {
//         console.error("Error starting stream:", err);
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//       }
//     };

//     startStream();

//     // ✅ WebSocket for weapon detection alerts
//     const ws = new WebSocket("ws://192.168.0.224:8000/alerts");
//     ws.onmessage = (event) => {
//       try {
//         const data: AlertData = JSON.parse(event.data);
//         console.log("🚨 Alert received:", data);

//         // Only set alert if data is valid
//         if (data && data.type && typeof data.confidence === "number") {
//           setAlert(data);
//           setTimeout(() => setAlert(null), 5000);
//         } else {
//           console.warn("Received invalid alert data:", data);
//         }
//       } catch (err) {
//         console.error("Failed to parse WS message:", err);
//       }
//     };

//     return () => {
//       mounted = false;
//       if (pcRef.current) pcRef.current.close();
//       ws.close();
//     };
//   }, []);

//   return (
//     <div className="relative rounded-2xl shadow-lg overflow-hidden">
//       {error && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
//           Error: {error}
//         </div>
//       )}

//       <div className="mb-2 text-sm text-gray-300">
//         Connection State: <span className="font-semibold">{connectionState}</span>
//       </div>

//       {/* 🔴 Overlay for weapon detection */}
//       {alert && alert.type && (
//         <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-600/60 z-10">
//           <div className="text-white font-bold text-xl animate-pulse">
//             🚨 WEAPON DETECTED ({alert.type.toUpperCase()}) –{" "}
//             {alert.confidence !== undefined
//               ? (alert.confidence * 100).toFixed(1) + "%"
//               : "N/A"}
//           </div>
//         </div>
//       )}

//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         className="w-full h-auto bg-black"
//       />
//     </div>
//   );
// };

// export default LiveVideoFeed;

// import React, { useEffect, useRef, useState } from "react";

// interface AlertData {
//   type?: string;
//   confidence?: number;
// }

// const LiveVideoFeed: React.FC = () => {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const pcRef = useRef<RTCPeerConnection | null>(null);
//   const [connectionState, setConnectionState] = useState<string>("new");
//   const [error, setError] = useState<string | null>(null);
//   const [alert, setAlert] = useState<AlertData | null>(null);

//   useEffect(() => {
//     let mounted = true;

//     const startStream = async () => {
//       try {
//         if (pcRef.current) pcRef.current.close();

//         const pc = new RTCPeerConnection({
//           iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
//         });
//         pcRef.current = pc;

//         pc.addTransceiver("video", { direction: "recvonly" });

//         pc.onconnectionstatechange = () => {
//           setConnectionState(pc.connectionState);
//         };

//         pc.ontrack = (event) => {
//           if (videoRef.current && mounted) {
//             videoRef.current.srcObject = event.streams[0];
//             videoRef.current.play().catch(console.error);
//           }
//         };

//         const offer = await pc.createOffer({ offerToReceiveVideo: true });
//         await pc.setLocalDescription(offer);

//         const response = await fetch("http://localhost:8000/offer", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ sdp: offer.sdp, type: offer.type }),
//         });

//         if (!response.ok) throw new Error(`Server responded with ${response.status}`);
//         const answer = await response.json();

//         if (mounted && pcRef.current) {
//           await pc.setRemoteDescription(new RTCSessionDescription(answer));
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//       }
//     };

//     startStream();

//     const ws = new WebSocket("ws://localhost:8000/alerts");
//     ws.onmessage = (event) => {
//       try {
//         const data: AlertData = JSON.parse(event.data);
//         if (data && data.type && typeof data.confidence === "number") {
//           setAlert(data);
//           setTimeout(() => setAlert(null), 5000);
//         }
//       } catch (err) {
//         console.error("Failed to parse WS message:", err);
//       }
//     };

//     return () => {
//       mounted = false;
//       if (pcRef.current) pcRef.current.close();
//       ws.close();
//     };
//   }, []);

//   return (
//     <div className="relative w-full h-full rounded-md shadow-md overflow-hidden bg-black">
//       {/* Connection State */}
//       <div className="absolute top-2 left-2 bg-gray-800/70 text-white text-xs px-2 py-1 rounded z-10">
//         {connectionState.toUpperCase()}
//       </div>

//       {/* Error Display */}
//       {error && (
//         <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center text-white text-sm font-semibold z-20">
//           ERROR: {error}
//         </div>
//       )}

//       {/* Weapon Alert Overlay */}
//       {alert && alert.type && (
//         <div className="absolute inset-0 flex items-center justify-center bg-red-600/50 z-20">
//           <div className="text-white font-bold text-sm md:text-lg lg:text-xl animate-pulse text-center px-2">
//             🚨 {alert.type.toUpperCase()} DETECTED –{" "}
//             {alert.confidence !== undefined
//               ? (alert.confidence * 100).toFixed(1) + "%"
//               : "N/A"}
//           </div>
//         </div>
//       )}

//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         className="w-full h-full object-cover"
//       />
//     </div>
//   );
// };

// export default LiveVideoFeed;

// import React, { useEffect, useRef, useState } from "react";

// interface AlertData {
//   type?: string;
//   confidence?: number;
// }

// interface LiveVideoFeedProps {
//   ip: string;
//   small?: boolean;
//   hasDetection?: boolean;
// }

// const LiveVideoFeed: React.FC<LiveVideoFeedProps> = ({ ip, small }) => {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const pcRef = useRef<RTCPeerConnection | null>(null);
//   const [connectionState, setConnectionState] = useState<string>("new");
//   const [error, setError] = useState<string | null>(null);
//   const [alert, setAlert] = useState<AlertData | null>(null);

//   useEffect(() => {
//     let mounted = true;

//     const startStream = async () => {
//       try {
//         if (pcRef.current) pcRef.current.close();

//         const pc = new RTCPeerConnection({
//           iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
//         });
//         pcRef.current = pc;

//         pc.addTransceiver("video", { direction: "recvonly" });

//         pc.onconnectionstatechange = () => {
//           setConnectionState(pc.connectionState);
//         };

//         pc.ontrack = (event) => {
//           if (videoRef.current && mounted) {
//             videoRef.current.srcObject = event.streams[0];
//             videoRef.current.play().catch(console.error);
//           }
//         };

//         const offer = await pc.createOffer({ offerToReceiveVideo: true });
//         await pc.setLocalDescription(offer);

//         // ✅ dynamically target correct IP
//         const response = await fetch(`http://${ip}:8000/offer`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ sdp: offer.sdp, type: offer.type }),
//         });

//         if (!response.ok)
//           throw new Error(`Server responded with ${response.status}`);
//         const answer = await response.json();

//         if (mounted && pcRef.current) {
//           await pc.setRemoteDescription(new RTCSessionDescription(answer));
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error occurred");
//       }
//     };

//     startStream();

//     // ✅ dynamically target correct IP for WebSocket alerts
//     const ws = new WebSocket(`ws://${ip}:8000/alerts`);
//     ws.onmessage = (event) => {
//       try {
//         const data: AlertData = JSON.parse(event.data);
//         if (data && data.type && typeof data.confidence === "number") {
//           setAlert(data);
//           setTimeout(() => setAlert(null), 5000);
//         }
//       } catch (err) {
//         console.error("Failed to parse WS message:", err);
//       }
//     };

//     return () => {
//       mounted = false;
//       if (pcRef.current) pcRef.current.close();
//       ws.close();
//     };
//   }, [ip]); // 👈 re-run if IP changes

//   return (
//     <div
//       className={`relative w-full h-full rounded-md shadow-md overflow-hidden bg-black ${
//         small ? "h-32" : "h-80"
//       }`}
//     >
//       <div className="absolute top-2 left-2 bg-gray-800/70 text-white text-xs px-2 py-1 rounded z-10">
//         {connectionState.toUpperCase()}
//       </div>

//       {error && (
//         <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center text-white text-sm font-semibold z-20">
//           ERROR: {error}
//         </div>
//       )}

//       {alert && alert.type && (
//         <div className="absolute inset-0 flex items-center justify-center bg-red-600/50 z-20">
//           <div className="text-white font-bold text-sm md:text-lg lg:text-xl animate-pulse text-center px-2">
//             🚨 {alert.type.toUpperCase()} DETECTED –{" "}
//             {alert.confidence !== undefined
//               ? (alert.confidence * 100).toFixed(1) + "%"
//               : "N/A"}
//           </div>
//         </div>
//       )}

//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         className="w-full h-full object-cover"
//       />
//     </div>
//   );
// };

// export default LiveVideoFeed;

import React, { useEffect, useRef, useState } from "react";

interface AlertData {
  type?: string;
  confidence?: number;
  known_detected?: boolean
  camera?:string
}

interface LiveVideoFeedProps {
  ip: string;
  small?: boolean;
  hasDetection?: boolean;
}
//
const LiveVideoFeed: React.FC<LiveVideoFeedProps> = ({ ip, small }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const [connectionState, setConnectionState] = useState<string>("new");
  const [error, setError] = useState<string | null>(null);
  const [alert, setAlert] = useState<AlertData | null>(null);
  const [speaking, setSpeaking] = useState<boolean>(false);


function speak(text: string) {
  // Cancel any ongoing speech before starting a new one
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);

  // ✅ valid ranges
  utterance.volume = 1; // 0.0 – 1.0
  utterance.rate = 1;   // 0.1 – 10
  utterance.pitch = 1;  // 0 – 2
  utterance.lang = "en-US"; // "en-UN" isn’t valid

  utterance.onstart = () => setSpeaking(true);
  utterance.onend = () => setSpeaking(false);
  utterance.onerror = (e) => {
    console.error("Speech synthesis error:", e);
    setSpeaking(false);
  };

  window.speechSynthesis.speak(utterance);
}

  useEffect(()=> {
    if(alert && alert.known_detected){
      setSpeaking(true)
      speak("Criminal Detected at parking lot");
      setSpeaking(false)
    }
    else if(alert && alert.type){
      setSpeaking(true)
      speak(`Weapon Detected at ${alert.camera}`);
      setSpeaking(false);
    }
    
  },[alert])

  useEffect(() => {
    let mounted = true;

    const startStream = async () => {
      try {
        if (pcRef.current) pcRef.current.close();

        const pc = new RTCPeerConnection({
          iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
        });
        pcRef.current = pc;

        pc.addTransceiver("video", { direction: "recvonly" });

        pc.onconnectionstatechange = () => {
          setConnectionState(pc.connectionState);
        };

        pc.ontrack = (event) => {
          if (videoRef.current && mounted) {
            videoRef.current.srcObject = event.streams[0];
            videoRef.current.play().catch(console.error);
          }
        };

        const offer = await pc.createOffer({ offerToReceiveVideo: true });
        await pc.setLocalDescription(offer);

        const response = await fetch(`http://${ip}:8000/offer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sdp: offer.sdp, type: offer.type }),
        });

        if (!response.ok) throw new Error(`Server responded with ${response.status}`);
        const answer = await response.json();

        if (mounted && pcRef.current) {
          await pc.setRemoteDescription(new RTCSessionDescription(answer));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error occurred");
      }
    };

    startStream();

    const ws = new WebSocket(`ws://${ip}:8000/alerts`);
    ws.onmessage = (event) => {
      try {
        const data: AlertData = JSON.parse(event.data);

        if (data.known_detected) {
          // Thief alerts stay until server clears or next alert
          setAlert(data);
        } else {
          setAlert(null);
        } if (data.type && typeof data.confidence === "number") {
          // Weapon/detection alerts auto-clear after 5s
          setAlert(data);
          setTimeout(() => setAlert(null), 5000);
        }

        console.log("Alert Data:", data);
      } catch (err) {
        console.error("Failed to parse WS message:", err);
      }
    };


    return () => {
      mounted = false;
      if (pcRef.current) pcRef.current.close();
      ws.close();
    };
  }, [ip]);

  return (
    <div
      className={`relative w-full rounded-md shadow-md overflow-hidden bg-black ${small ? "aspect-video" : "aspect-video"
        }`}
    >
      <div className="absolute top-2 left-2 bg-gray-800/70 text-white text-xs px-2 py-1 rounded z-10">
        {connectionState.toUpperCase()}
      </div>

      {error && (
        <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center text-white text-sm font-semibold z-20">
          ERROR: {error}
        </div>
      )}

      {alert && alert.type && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-600/50 z-20">
          <div className="text-white font-bold text-sm md:text-lg lg:text-xl animate-pulse text-center px-2">
            🚨 {alert.type.toUpperCase()} DETECTED –{" "}
            {alert.confidence !== undefined
              ? (alert.confidence * 100).toFixed(1) + "%"
              : "N/A"}
          </div>
        </div>
      )}

      {alert && alert.known_detected && (
        <div className="absolute inset-0 flex items-center justify-center bg-orange-600/50 z-20">
          <div className="text-white font-bold text-sm md:text-lg lg:text-xl animate-pulse text-center px-2">
            🚨 CRIMINAL DETECTED
          </div>
        </div>
      )}



      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default LiveVideoFeed;

// import React, { useEffect, useRef, useState } from "react";

// type AlertData = {
//   type?: string;
//   confidence?: number;
//   known_detected?: boolean;
//   camera?: string;
// };

// interface Props {
//   stream: MediaStream | null;
//   ip: string;
//   small?: boolean;
//   alert?: AlertData | null;
// }

// /**
//  * LiveVideoFeed now only renders a provided MediaStream (no signalling).
//  * This means swapping streams is instant and does NOT re-create RTCPeerConnections.
//  * - If stream is null, it shows a placeholder / connecting state.
//  */

// "use client"



// // interface AlertData {
// //   type?: string
// //   confidence?: number
// //   known_detected?: boolean
// //   camera?: string
// // }

// interface LiveVideoFeedProps {
//   ip: string
//   small?: boolean
//   onAlert?: (alert: AlertData) => void
// }

// const LiveVideoFeed: React.FC<LiveVideoFeedProps> = ({ ip, small, onAlert }) => {
//   const videoRef = useRef<HTMLVideoElement>(null)
//   const pcRef = useRef<RTCPeerConnection | null>(null)
//   const [connectionState, setConnectionState] = useState<string>("new")
//   const [error, setError] = useState<string | null>(null)
//   const [alert, setAlert] = useState<AlertData | null>(null)

//   // Speech
//   const speak = (text: string) => {
//     if (!text) return
//     const utter = new SpeechSynthesisUtterance(text)
//     utter.volume = 1
//     utter.rate = 1
//     utter.pitch = 1
//     utter.lang = "en-US"
//     window.speechSynthesis.speak(utter)
//   }

//   // Trigger parent callback for alerts
//   useEffect(() => {
//     if (alert && onAlert) onAlert(alert)

//     if (alert?.known_detected) speak("Most Wanted Criminal Detected")
//     else if (alert?.type && alert.camera) speak(`Weapon detected at ${alert.camera}`)
//   }, [alert])

//   useEffect(() => {
//     let mounted = true
//     const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] })
//     pcRef.current = pc

//     pc.onconnectionstatechange = () => {
//       setConnectionState(pc.connectionState)
//     }

//     pc.ontrack = (event) => {
//       if (mounted && videoRef.current) {
//         videoRef.current.srcObject = event.streams[0]
//         videoRef.current.play().catch(console.error)
//       }
//     }

//     pc.addTransceiver("video", { direction: "recvonly" })

//     const startWebRTC = async () => {
//       try {
//         const offer = await pc.createOffer({ offerToReceiveVideo: true })
//         await pc.setLocalDescription(offer)

//         const response = await fetch(`http://${ip}:8000/offer`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ sdp: offer.sdp, type: offer.type }),
//         })
//         if (!response.ok) throw new Error(`Server error: ${response.status}`)

//         const answer = await response.json()
//         if (mounted && pcRef.current) {
//           await pc.setRemoteDescription(new RTCSessionDescription(answer))
//         }
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Unknown error")
//       }
//     }

//     startWebRTC()

//     const ws = new WebSocket(`ws://${ip}:8000/alerts`)
//     ws.onmessage = (event) => {
//       try {
//         const data: AlertData = JSON.parse(event.data)
//         if (data.known_detected || (data.type && typeof data.confidence === "number")) {
//           setAlert(data)
//           if (!data.known_detected) setTimeout(() => setAlert(null), 5000)
//         }
//       } catch (err) {
//         console.error("WS parse error:", err)
//       }
//     }

//     return () => {
//       mounted = false
//       if (pcRef.current) {
//         pcRef.current.getSenders().forEach((s) => s.track?.stop())
//         pcRef.current.close()
//         pcRef.current = null
//       }
//       ws.close()
//     }
//   }, [ip])

//   return (
//     <div
//       className={`relative w-full rounded-md shadow-md overflow-hidden bg-black ${
//         small ? "h-32" : "aspect-video"
//       }`}
//     >
//       <div className="absolute top-2 left-2 bg-gray-800/70 text-white text-xs px-2 py-1 rounded z-10">
//         {connectionState.toUpperCase()}
//       </div>

//       {error && (
//         <div className="absolute inset-0 flex items-center justify-center bg-red-600/80 text-white z-20 font-semibold text-sm">
//           ERROR: {error}
//         </div>
//       )}

//       {alert?.type && !alert.known_detected && (
//         <div className="absolute inset-0 flex items-center justify-center bg-red-600/50 z-20 text-white font-bold animate-pulse text-center px-2">
//           🚨 {alert.type.toUpperCase()} DETECTED – {alert.confidence ? (alert.confidence * 100).toFixed(1) + "%" : "N/A"}
//         </div>
//       )}

//       {alert?.known_detected && (
//         <div className="absolute inset-0 flex items-center justify-center bg-orange-600/50 z-20 text-white font-bold animate-pulse text-center px-2">
//           🚨 THIEF DETECTED
//         </div>
//       )}

//       <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
//     </div>
//   )
// }

// export default LiveVideoFeed
