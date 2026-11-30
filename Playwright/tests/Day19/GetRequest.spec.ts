import { test,expect } from "@playwright/test";

const BASE_URL="https://restful-booker.herokuapp.com";

test("GET Request With Path & Query Parameter",async({request})=>{
    const bookingID=1
    const responseGET=await request.get(`${BASE_URL}/booking/${bookingID}`)
    expect(responseGET.statusText()).toBe("OK")
    const responseBody=await responseGET.json()
    console.log(responseBody);
    expect(responseBody).toHaveProperty("firstname")
   
    const firstname="Jim";
    const lastname="Brown";

    const responseGET2=await request.get(`${BASE_URL}/booking`,{
        params:{
            firstname,
            lastname
        }
    })

    const responseBody2=await responseGET2.json()
    console.log(responseBody2);
    for (const item of responseBody2) {
        expect(item).toHaveProperty("bookingid")
        expect(typeof item.bookingid).toBe("number")
        expect(item.bookingid).toBeGreaterThan(0)
    }
})