import myEmitter from "./eventEmitter.js";
import createProfile from "./createProfile.js";
import sendWelcomeEmail from "./sendWelcomeEmail.js";
import giveSignupBonus from "./giveSignupBonus.js";

const eventListener = ()=>{
    myEmitter.on("error", (err)=>{
        console.log("ERROR. ---> ", err);
    })
    myEmitter.on("userRegistered",(userDetails)=>{
        createProfile(userDetails);
    })

    myEmitter.on("profileCreated",(userDetails)=>{
        sendWelcomeEmail(userDetails);
    })

    myEmitter.on("profileCreated",(userDetails)=>{
        giveSignupBonus(userDetails);
        console.log(`you have recieved x amount`);
    })
}

export default eventListener;