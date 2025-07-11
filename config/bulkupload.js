import {carouselImages} from "../store/restaurants";
import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";
// import { date } from "yup";

const restaurantData = carouselImages;
const uploadData = async () => {
    try {
        for (let i = 0; i < restaurantData.length; i++) {
            const restaurant = restaurantData[i]
            const docRef = doc(collection(db, "carousel"), `carousel_${i + 1}`);
            await setDoc(docRef, restaurant);
        }
        console.log("Data uploaded");
    }
    catch (e) {
        console.log("error upoloaded data", e);
    }
}
export default uploadData;
