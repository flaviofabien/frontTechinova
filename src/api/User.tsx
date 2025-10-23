import axios from "axios"
import { IP } from "./Ip"

export const getAllUsers  = async (token : string) => {
    const res = await axios.get(IP+"/users" , {
        headers : {
            "Authorization" : `Bearer ${token}` 
        }
    })
    return res.data
}