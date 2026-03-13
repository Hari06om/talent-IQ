import {StreamChat} from "stream-chat "
import { ENV } from "./env.js"

const apiKey = ENV.STREAM_API_KEY;
const apiSecret = ENV.STREAM_API_SECRET;


if(!apiKey || !apiSecret){
    console.error("Stream API key or secret is missing");
    process.exit(1);
}


export const chatClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async(UserData) => {
    try {
        await chatClient.upsertUser(UserData);
        
        console.log("Stream user  upserted Succesfully : ",UserData);
    } catch (error) {
        console.log("Error upserting stream user: ",error);
        
    }
}

export const deleteStreamUser = async (UserId) => {
    try {
        await chatClient.deleteUser(UserId);
        console.log("Stream user Deleted Succesfully : ",UserId);
        
    } catch (error) {
        console.log("Error deleting stream user: ",error);
        
    }
}



