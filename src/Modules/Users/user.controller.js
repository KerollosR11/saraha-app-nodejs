import {Router} from "express";
import * as userServices from "./user.service.js";
const router = Router();

router.get("/", userServices.home);




export default router