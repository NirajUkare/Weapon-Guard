import cv2, time, requests
# from cloudinary.uploader import upload as upload_image
from utils.cloudinary import upload_image
from collections import deque
import os

os.makedirs("./images", exist_ok=True)
url_queue = deque()

def upload_frame(frame, weapon_type, confidence, camera_name="Camera 1"):
    try:
        timestamp = int(time.time())
        local_filename = f"./images/{weapon_type}_{timestamp}.jpg"
        cv2.imwrite(local_filename, frame)

        result = upload_image(local_filename, folder="weapons",
                              public_id=f"{weapon_type}_{timestamp}")
        image_url = result.get("secure_url")

        if image_url:
            url_queue.append(image_url)
            img = url_queue.popleft()
            print(img)
            requests.post(
                "https://f0glp7vf-3000.inc1.devtunnels.ms/api/weapondetect/storeinfo",
                json={"weapon": weapon_type,
                      "confidence": confidence,
                      "camera": camera_name,
                      "image": img},
                timeout=3
            )
            print("send to backend")
    except Exception as e:
        print("Upload failed:", e)