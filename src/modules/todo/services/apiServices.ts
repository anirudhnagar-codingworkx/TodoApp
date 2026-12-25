import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async ()=>{
    try{
        const res = await axios.get(API);
        if(res){
            return res.data
        }
    }catch(err){
        console.log(err)
        throw new Error(err?.message || "Failed to get users")
    }
}