import { createClient } from "redis";

const URL = process.env.redisURL ||'redis://localhost:6379'

const clientCache = createClient({
    url: URL,
    disableOfflineQueue: true,
    
})
    
    
clientCache.on("error", err => console.log("Connection Failed with redis!!"));



    (async () => {
        try {
            await clientCache.connect();
            console.log("Initial redis connection is done !!");
        }
        catch (error) {
            console.log("Redis is not started, app will run without cache!");
        }
    })();



export async function setData(key: string, val: string, ex?:number) {
    try {
       
           
        const data = ex ? await clientCache.set(key, val, { EX: ex }) : await clientCache.set(key, val);
        console.log("Set to the Cache!")
            return data;
      
    } catch (error) {
        console.log("Set Error")
        return null;
    } 
}

export async function getData(key: string) {
    try {   
            const data = await clientCache.get(key);
            console.log("Get Data from the Cache!")
            return data;
        
    } catch (error) {
        console.log("Get Error")
        return null;
    } 
}

