const axios = require("axios");
const fs = require("fs");
const path = require("path");
const multerStorage = require("multer").diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

async function downloadAndStoreImage(cloudinaryUrl) {
    const tempPath = `uploads/temp_${Date.now()}.jpg`;
    const response = await axios({
        url: cloudinaryUrl,
        method: "GET",
        responseType: "stream"
    });

    await new Promise((resolve, reject) => {
        const writer = fs.createWriteStream(tempPath);
        response.data.pipe(writer);
        writer.on("finish", resolve);
        writer.on("error", reject);
    });

    const finalPath = `uploads/final_${Date.now()}.jpg`;
    fs.renameSync(tempPath, finalPath);

    return finalPath; 
}

module.exports = downloadAndStoreImage;
