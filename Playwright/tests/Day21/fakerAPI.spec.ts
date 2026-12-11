import { test,expect } from "@playwright/test";
import fs from "fs";

test("File Upload API",async({request})=>{
    // api.escuelajs.co no longer resolves (its Heroku DNS target is gone), so use httpbin,
    // which echoes uploaded multipart files back in the response.
    const BASE_URL="https://httpbin.org/post";
    const filePath="./Playwright/tests/Day21/test1.txt";
    const fileContent=fs.readFileSync(filePath);
    let uploadFile
    const requestPayLoad=await request.post(BASE_URL,{
        multipart:{
            file:{
                name:'test1.txt',
                mimeType:'text/plain',
                buffer:fileContent
            }
        }
    })

    expect(requestPayLoad.ok()).toBeTruthy();
    const response=await requestPayLoad.json()
    console.log(response);
    expect(response.files.file).toBe(fileContent.toString());
})
