const express = require('express');
const app = express();
const morgan = require("morgan");
const cors = require("cors");
const axios = require("axios");
require('dotenv').config();
const {connect} = require("./db/db");
connect();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors({
    origin: '*'
}));

app.get("/", (req, res) => {
    console.log('server is running made ~by harshu');
    res.json("server is running fine");
});

 const weapondetectedroute = require("./routes/weapondetectmodel.route");
 app.use("/api/weapondetect" , weapondetectedroute);

const port = 3000 ;
app.listen(port, () => {
    console.log("server is running  on port 3000 made ~by harshu.........");
});
