const {Router} = require("express");
const router = Router();
const {getDetected} = require("../controllers/wepaondetectmodel.controller");
const {getAllCameras} = require("../controllers/gethistory");

router.post("/storeinfo" ,getDetected );
router.get("/history" , getAllCameras);
module.exports = router;
//https://lh6zvgwv-3000.inc1.devtunnels.ms/