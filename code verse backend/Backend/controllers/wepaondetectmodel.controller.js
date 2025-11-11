const downloadAndStoreImage = require("../utlis/cloudinarytomulter");
const { describeImage } = require("../utlis/geminitoread");
const CameraModel = require("../models/weapondetected.model");
const { sendMessage } = require("../utlis/sendmessage");

const getDetected = async (req, res) => {
  try {
    const { image, camera, weapon } = req.body;
    const police = "+918180883410";
    const securitystaff = "+919022109216";

 
    const location = "Sector 17, Pune, Maharashtra";

    if (!image) {
      return res.status(400).json({ error: "imageUrl is required" });
    }

    const storedPath = await downloadAndStoreImage(image);
    console.log("Image stored at:", storedPath);

    const description = await describeImage(storedPath);
    console.log("Gemini response:", description);

    const history = await CameraModel.create({
      camera,
      weapon,
      image,
      metadata: description,
    });

   const staffMessage = `⚠️ *Weapon Detected!* ⚠️
    🛡️ Weapon: ${weapon}
    📍 Location: ${camera}
    🕒 Time: ${new Date().toLocaleString()}
     image : ${image} 
     descrption : ${description}`;

    await sendMessage(securitystaff, staffMessage, "sms");
    await sendMessage(securitystaff, staffMessage, "whatsapp");

    
    const policeMessage = `🚨 URGENT ALERT 🚨\nA Weapon has been detected by camera "${camera}".\n📍 
    Location: ${location}\n
    Immediate action is required!\n
    Description:  ${description} `;
    // await sendMessage(police, policeMessage, "sms");
    // await sendMessage(police, policeMessage, "whatsapp");

    res.status(200).json({
      message: "Image processed and alerts sent successfully",
      path: storedPath,
      description,
      camera,
      weapon,
      location,
      history,
    });
  } catch (err) {
    console.error("Error in getDetected:", err);
    res.status(500).json({ error: "Failed to process image" });
  }
};

module.exports = { getDetected };
