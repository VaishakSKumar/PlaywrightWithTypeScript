import { test, expect } from "@playwright/test";
import fs from "fs";


function readJson(filePath: string) {
    const readFile = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(readFile);
}

test("Chain Of Method", async ({ request }) => {
    const BASE_URL = "https://restful-booker.herokuapp.com";
    const postFilePath = "./Playwright/tests/Day20/POST.json";
    const postTokenFilePath = "./Playwright/tests/Day20/POST_Token.json";
    const putFilePath = "./Playwright/tests/Day20/PUT.json";
    const patchFilePath = "./Playwright/tests/Day20/PATCH.json";

    //POST REQUEST
    const requestBody = readJson(postFilePath)
    const response = await request.post(`${BASE_URL}/booking`, {
        data: requestBody
    })
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json()
    console.log("POST Response Body:", responseBody);
    const bookingID = responseBody.bookingid;

    //GET Request
    const responseGet = await request.get(`${BASE_URL}/booking/${bookingID}`)
    expect(responseGet.ok()).toBeTruthy();
    const responseBodyGet = await responseGet.json()
    console.log("GET Response Body:", responseBodyGet);

    //POST Request Token
    const requestBodyPOSTToken = readJson(postTokenFilePath)
    const responsePOSTToken = await request.post(`${BASE_URL}/auth`, {
        data: requestBodyPOSTToken
    })
    expect(responsePOSTToken.ok()).toBeTruthy();
    const responseBodyPOSTToken = await responsePOSTToken.json()
    console.log("POST Token Response Body:", responseBodyPOSTToken);
    const postToken = responseBodyPOSTToken.token;
    console.log("POST Token Body:", postToken);

    //PATCH
    const requestBodyPATCH = readJson(patchFilePath)
    const responsePATCH = await request.patch(`${BASE_URL}/booking/${bookingID}`, {
        headers:{
            "Content-Type": "application/json",
            Accept: "application/json",
            Cookie:`token=${postToken}`
        },
        data: requestBodyPATCH
    })
    expect(responsePATCH.ok()).toBeTruthy();
    const responseBodyPatch = await responsePATCH.json()
    console.log("PATCH Response Body:", responseBodyPatch);

    //PUT
    const requestBodyPUT = readJson(putFilePath)
    const responsePUT = await request.put(`${BASE_URL}/booking/${bookingID}`, {
        headers:{
            "Content-Type": "application/json",
            Accept: "application/json",
            Cookie:`token=${postToken}`
        },
        data: requestBodyPUT
    })
    expect(responsePUT.ok()).toBeTruthy();
    const responseBodyPut = await responsePUT.json()
    console.log("PUT Response Body:", responseBodyPut);
    
    //DELETE
    const responseDelete = await request.put(`${BASE_URL}/booking/${bookingID}`, {
        headers:{
            "Content-Type": "application/json",
            Cookie:`token=${postToken}`
        }
    })
   
    console.log(responseDelete.statusText());
})