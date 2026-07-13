import myEmitter from "./eventEmitter.js";

const createProfile = (userDetails) => {
  console.log(`createProfile: profile setup for ${userDetails?.name || "user"}`);
  if(userDetails.name){
    console.log(`profile created for user ${userDetails.name}`);
    myEmitter.emit("profileCreated", userDetails);
  }else{
    myEmitter.emit("error", "name is required");
  }
};

export default createProfile;
