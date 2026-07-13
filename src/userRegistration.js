import myEmitter from "./eventEmitter.js";

const userRegistration = (userDetails)=>{
    
    if(userDetails &&
        Object.keys(userDetails).length > 0
    ){
        console.log("USER resistered");
        myEmitter.emit("userRegistered", userDetails);
    }else{
        myEmitter.emit("error", "Please provide user details");
    }
}


export default userRegistration;