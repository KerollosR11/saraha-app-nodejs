import mongoose, { Schema } from "mongoose";
import { genderEnum, providerEnum, roleEnum } from "../../Utils/enums/user.enum.js";

const userSchema = new Schema(
    {
        firstName: {
            type: String,
            required: [true, "First Name is required"],
            minLength : 2,
            maxLength : 25
        },

        lastName: {
            type: String,
            required: [true, "last Name is required"],
            minLength : 2,
            maxLength : 25
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: function (){
                return this.provider == providerEnum.System;
            }
        },

        DOB: {
            type : Date
        },

        phoneNumber: {
            type: Number
        },

        gender: {
            type: Number,
            enum: Object.values(genderEnum)
        },

        role: {
            type: Number,
            enum: Object.values(roleEnum),
            default: roleEnum.User
        },

        provider: {   // how user made a signup
            type: Number,
            enum: Object.values(providerEnum),
            default: providerEnum.System
        },

        confirmEmail : Date,

        profilePic: String

    },

    {
        timestamps:true,
        toObject: {virtuals: true},
        toJSON: {virtuals: true}
    }
);

userSchema.virtual("username").set( function (value){
    console.log(value);
    const [firstName, lastName] = value ?.split(" ")|| [];
    this.set({firstName, lastName})
}).get( function(){
    return this.firstName + " " + this.lastName;
})



const UserModel = mongoose.model("User", userSchema);

export default UserModel;