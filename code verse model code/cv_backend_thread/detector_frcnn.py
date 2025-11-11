import torch
import torchvision
import cv2
from torch.serialization import add_safe_globals

add_safe_globals([
    torchvision.models.detection.faster_rcnn.FasterRCNN,
    torchvision.models.detection.backbone_utils,
    torch.nn.Module,
    torch.nn.Parameter
])

device = 'cuda' if torch.cuda.is_available() else 'cpu'

model = torch.load("frcnn-mobilenetv3.pt", map_location=device, weights_only=False)
model.to(device)
model.eval()

cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()
    if not ret:
        break

    img = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    img_tensor = torch.tensor(img).permute(2, 0, 1).float() / 255.0
    img_tensor = img_tensor.to(device)
    output = model([img_tensor])[0]

    for box, score, cls in zip(output['boxes'], output['scores'], output['labels']):
        if score > 0.6:
            x1, y1, x2, y2 = box.int().tolist()
            label = str(cls.item())
            print(label)
            cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
            cv2.putText(frame, f"{label} {score:.2f}", (x1, y1 - 10),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 0), 2)

    cv2.imshow("FRCNN Detection", frame)
    if cv2.waitKey(1) & 0xFF == 27:
        break

cap.release()
cv2.destroyAllWindows()
