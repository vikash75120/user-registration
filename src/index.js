import eventListener from "./eventListener.js";
import userRegistration from "./userRegistration.js"

console.log("project running...")

const userDetails = {
    name: "kunal",
    email: "k@gmail.com",
    phone: "1111111111"
}

eventListener();
userRegistration(userDetails);