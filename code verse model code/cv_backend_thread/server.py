import cv2
import numpy as np
import asyncio
import threading
import uvicorn
from fastapi import FastAPI, Request, WebSocket
from fastapi.responses import JSONResponse
from aiortc import RTCPeerConnection, RTCSessionDescription, VideoStreamTrack
from fastapi.middleware.cors import CORSMiddleware
import time
import av
from detector import detect_weapon
from uploader import upload_frame  # new import

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

cap = cv2.VideoCapture(0)
if not cap.isOpened():
    raise RuntimeError("❌ Could not open camera")

cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
cap.set(cv2.CAP_PROP_FPS, 30)

peer_connections = set()
ws_clients = set()

class CameraVideoTrack(VideoStreamTrack):
    async def recv(self):
        pts, time_base = await self.next_timestamp()
        ret, frame = cap.read()
        if not ret:
            frame = 255 * np.ones((480, 640, 3), dtype=np.uint8)
        frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        video_frame = av.VideoFrame.from_ndarray(frame, format="rgb24")
        video_frame.pts = pts
        video_frame.time_base = time_base
        return video_frame

@app.post("/offer")
async def offer(request: Request):
    data = await request.json()
    offer = RTCSessionDescription(sdp=data["sdp"], type=data["type"])
    pc = RTCPeerConnection()
    peer_connections.add(pc)
    pc.addTrack(CameraVideoTrack())

    @pc.on("iceconnectionstatechange")
    async def on_state_change():
        if pc.iceConnectionState in ["failed", "closed"]:
            peer_connections.discard(pc)

    await pc.setRemoteDescription(offer)
    answer = await pc.createAnswer()
    await pc.setLocalDescription(answer)
    return JSONResponse({
        "sdp": pc.localDescription.sdp,
        "type": pc.localDescription.type
    })

@app.websocket("/alerts")
async def alerts(websocket: WebSocket):
    await websocket.accept()
    ws_clients.add(websocket)
    try:
        while True:
            await websocket.receive_text()
    except:
        ws_clients.discard(websocket)

async def send_alert(alert_data: dict):
    for ws in ws_clients.copy():
        try:
            await ws.send_json(alert_data)
        except:
            ws_clients.discard(ws)

# --- Detection Loop ---
def detection_loop(loop):
    last_upload_time = 0
    while True:
        detection = detect_weapon(cap)
        if detection:
            now = time.time()
            # prevent multiple uploads per second
            if now - last_upload_time > 3:
                last_upload_time = now
                # send alert to frontend
                asyncio.run_coroutine_threadsafe(send_alert(detection), loop)
                print("Alert sent to frontend")
                # also capture frame for uploading
                ret, frame = cap.read()
                if ret:
                    threading.Thread(
                        target=upload_frame,
                        args=(frame, detection["type"], detection["confidence"], "Camera 1"),
                        daemon=True
                    ).start()

@app.on_event("startup")
async def startup_event():
    loop = asyncio.get_event_loop()
    threading.Thread(target=detection_loop, args=(loop,), daemon=True).start()

@app.on_event("shutdown")
async def shutdown_event():
    cap.release()
    for pc in peer_connections.copy():
        await pc.close()

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
