import axios from "axios";
import type { RegisterData } from "../register/RegisterCom";

export async function signUp(formData:RegisterData) {
    const {data} = await axios.post('https://route-posts.routemisr.com/users/signup',formData)
    return data; 
} 