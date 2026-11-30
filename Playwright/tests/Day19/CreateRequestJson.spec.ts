import { test,expect } from "@playwright/test";
import { log } from "console";
import fs from "fs";

const BASE_URL="https://restful-booker.herokuapp.com";

test("JSON File Create Request",async({request})=>{
    const jsonFile="./Playwright/tests/Day19/JsonFile/requestPayload.json"
    const requestPayload=JSON.parse(fs.readFileSync(jsonFile,"utf-8"))

    const response=await request.post(`${BASE_URL}/booking`,{data:requestPayload})

    const responseBody=await response.json();
    console.log(responseBody);
    
    expect(responseBody).toHaveProperty("bookingid")
    expect(responseBody).toHaveProperty("booking")
    expect(responseBody.bookingid).toEqual(expect.any(Number))

    const booking=await responseBody.booking;

    expect(booking).toMatchObject({
    "firstname" : requestPayload.firstname,
    "lastname" : requestPayload.lastname,
    "totalprice" : requestPayload.totalprice,
    "depositpaid" : requestPayload.depositpaid,   
    "additionalneeds" : requestPayload.additionalneeds
    })

    expect(booking.bookingdates).toMatchObject({
        "checkin" :requestPayload.bookingdates.checkin,
        "checkout" : requestPayload.bookingdates.checkout
    })

})
