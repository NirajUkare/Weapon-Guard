const mongoose = require("mongoose");

const CameraSchema = new mongoose.Schema({
    camera: {
        type: String,
        required: true
    },
    weapon : {
        type : String ,
        
    },
    image: {
        type: String, 
        default: ""
    },
    metadata: {
        type: String,
        default: ""
    } 
}, { timestamps: true });

const CameraModel = mongoose.model("Camera", CameraSchema);

module.exports = CameraModel;
