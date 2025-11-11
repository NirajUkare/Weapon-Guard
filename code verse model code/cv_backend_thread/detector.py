# from ultralytics import YOLO
# import cv2

# model = YOLO('best.pt')

# def detect_weapon(cap):
#     ret, frame = cap.read()
#     if not ret:
#         return False

#     results = model(frame, imgsz=320, stream=True, verbose=False)
#     for r in results:
#         for box in r.boxes:
#             label = model.names[int(box.cls[0])].lower()
#             conf = float(box.conf[0])
#             if label in ["knife", "gun"] and conf > 0.5:
#                 print(label)
#                 return True
#     return False

from ultralytics import YOLO
import cv2

model = YOLO('best_final.pt')

def detect_weapon(cap):
    ret, frame = cap.read()
    if not ret:
        return None  

    results = model(frame, imgsz=320, stream=True, verbose=False)
    for r in results:
        for box in r.boxes:
            label = model.names[int(box.cls[0])].lower()
            conf = float(box.conf[0])
            if label == "knife" and conf > 0.6:
                print(label)
                return {"type": label, "confidence": conf , "camera" : "parking camera"}
            elif label == "guns"  and conf > 0.7 :
                print(label)
                return {"type" : label , "confidence" : conf , "camera" : "parking camera"}
                
                
    return None

