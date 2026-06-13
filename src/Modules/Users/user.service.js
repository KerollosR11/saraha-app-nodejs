import { create, findOne } from "../../DB/database.repository.js";
import UserModel from "../../DB/Models/user.model.js";
import { ConflictException } from "../../Utils/Response/error.response.js";
import { successResponse } from "../../Utils/Response/success.response.js";

export const home = (req, res)=>{
    return res.status(200).json({message: "Welcome from user router"});
};
