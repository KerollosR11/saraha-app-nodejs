import { compare, hash } from "bcrypt";
import { SALT_ROUNDS } from "../../Config/config.service.js";
import { HashEnum } from "../enums/security.enum.js";
import { BadRequestException } from "../Response/error.response.js";

export const generateHash = async({
    plainTxt, 
    saltRounds = Number(SALT_ROUNDS), 
    algorithm = HashEnum.Bcrypt
})=>{
    let hashResults = "";

    switch (algorithm) {
        case HashEnum.Bcrypt:
            hashResults = await hash(plainTxt, saltRounds);
            break;
        
        default:
            throw BadRequestException("Unsupported hashing algorithm");
    }

    return hashResults;
};


export const compareHash = async({
    plainTxt, 
    cipherTxt, 
    algorithm = HashEnum.Bcrypt
})=>{
    let match = false;

    switch (algorithm) {
        case HashEnum.Bcrypt:
            match = await compare(plainTxt, cipherTxt);
            break;
        
        default:
            throw BadRequestException("Unsupported hashing algorithm");
    }

    return match;
}