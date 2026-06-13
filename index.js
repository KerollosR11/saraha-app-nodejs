import express from "express";
import bootstrap from "./src/app.controller.js";
import { PORT } from "./src/Config/config.service.js";


const app = express();
bootstrap(app, express);
const port = PORT || 3000;

app.listen(port, ()=>{
    console.log(`Server is Running on port ${port}`); 
});