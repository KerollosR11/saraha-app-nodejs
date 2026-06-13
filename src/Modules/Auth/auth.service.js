import { log } from "node:console";
import { create, findOne } from "../../DB/database.repository.js";
import UserModel from "../../DB/Models/user.model.js";
import { BadRequestException, ConflictException, NotFoundException } from "../../Utils/Response/error.response.js";
import { successResponse } from "../../Utils/Response/success.response.js";
import { compareHash, generateHash } from "../../Utils/security/hash.security.js";
import { HashEnum } from "../../Utils/enums/security.enum.js";

export const home = (req, res)=>{
    // return res.status(200).json({message: "Welcome from auth router"});
    return successResponse({res, statusCode:200, resMessage:"Welcome from auth router" });
};


export const signup = async (req, res)=>{
    console.log(req.body);
    const {username, email, password} = req.body;
    const user = await findOne({model: UserModel, filter: {email}});
    if(user) throw ConflictException("Error, User already exist");

    let hashPassword = await generateHash({
        plainTxt: password,
        algorithm: HashEnum.Bcrypt
    });

    const newUser = await create({
        model: UserModel, 
        data: {
            username, 
            email, 
            password : hashPassword
        }
    });

    return successResponse({
        res, 
        statusCode:201, 
        resMessage: "User created successfully!!",
        data: {newUser}
    });

};


export const login = async (req, res)=>{
    const { email, password} = req.body;
    const user = await findOne({
        model: UserModel,
        filter : {email}
    });
    if(!user) throw NotFoundException("Error, User not Found!");

    const isMatch = await compareHash({
        plainTxt: password,
        cipherTxt: user.password
    });

    if(!isMatch){
        throw BadRequestException("Invalid credentials");
    }

    return successResponse({
        res,
        statusCode: 200,
        resMessage: "User Logged in succesfully!!",
        data: {user}
    });
} 