const CameraModel = require("../models/weapondetected.model");
const NodeCache = require("node-cache");


const cameraCache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

const getAllCameras = async (req, res) => {
  try {
    
    const cachedCameras = cameraCache.get("allCameras");
    if (cachedCameras) {
      return res.status(200).json({
        success: true,
        count: cachedCameras.length,
        data: cachedCameras,
        cached: true, 
      });
    }
    const cameras = await CameraModel.find();
    cameraCache.set("allCameras", cameras);

    res.status(200).json({
      success: true,
      count: cameras.length,
      data: cameras,
      cached: false,
    });
  } catch (err) {
    console.error("Error fetching cameras:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch camera records",
      error: err.message,
    });
  }
};

module.exports = { getAllCameras };
